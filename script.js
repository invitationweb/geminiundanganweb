
const form = document.getElementById("orderForm");
const questionsBox = document.getElementById("dynamicQuestions");
const statusBox = document.getElementById("status");
const submitBtn = document.getElementById("submitBtn");

document.getElementById("year").textContent =
  new Date().getFullYear();

let loadedQuestions = [];

// Mengambil daftar pertanyaan dari Google Sheets
function loadQuestions() {
  const endpoint = window.APP_CONFIG?.GOOGLE_SCRIPT_URL;

  if (!endpoint) {
    questionsBox.textContent = "Alamat Google Sheets belum diatur.";
    return;
  }

  const callbackName = "receiveQuestions";

  window[callbackName] = function (result) {
    delete window[callbackName];

    if (!result || !result.success) {
      questionsBox.textContent = "Pertanyaan gagal dimuat.";
      return;
    }

    loadedQuestions = result.questions || [];
    questionsBox.innerHTML = "";

    loadedQuestions.forEach((question) => {
      const field = document.createElement("div");
      field.className = "field";

      const label = document.createElement("label");
      label.textContent = question.label;
      label.htmlFor = question.id;

      if (question.required) {
        label.textContent += " *";
      }

      let input;

      if (question.type === "textarea") {
        input = document.createElement("textarea");
        input.rows = 3;
      } else if (question.type === "select") {
        input = document.createElement("select");

        const firstOption = document.createElement("option");
        firstOption.value = "";
        firstOption.textContent = "Pilih " + question.label;
        input.appendChild(firstOption);

        (question.options || []).forEach((option) => {
          const item = document.createElement("option");
          item.value = option;
          item.textContent = option;
          input.appendChild(item);
        });
      } else {
        input = document.createElement("input");
        input.type = question.type || "text";
      }

      input.id = question.id;
      input.name = question.id;
      input.required = question.required;

      field.appendChild(label);
      field.appendChild(input);
      questionsBox.appendChild(field);
    });
  };

  const script = document.createElement("script");
  script.src = endpoint + "?callback=" + callbackName;

  script.onerror = function () {
    questionsBox.textContent =
      "Gagal terhubung ke Google Sheets. Coba muat ulang halaman.";
    delete window[callbackName];
  };

  document.body.appendChild(script);
}

loadQuestions();

// Membuat ringkasan pesanan untuk WhatsApp
function createWhatsAppMessage(data) {
  let message = "Halo Gemini Undangan Web, saya ingin mengonfirmasi pesanan.\n\n";
  message += "RINGKASAN PESANAN\n";

  loadedQuestions.forEach((question) => {
    const value = data[question.id];

    if (value) {
      message += question.label + ": " + value + "\n";
    }
  });

  message += "\nMohon dibantu untuk proses pesanan saya. Terima kasih.";

  return message;
}

// Menampilkan tombol WhatsApp
function showWhatsAppButton(data) {
  const phone = window.APP_CONFIG?.ADMIN_WHATSAPP;

  if (!phone) return;

  const message = createWhatsAppMessage(data);
  const link = document.createElement("a");

  link.href =
    "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);

  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = "whatsapp-button";
  link.textContent = "Konfirmasi via WhatsApp";

  statusBox.appendChild(document.createElement("br"));
  statusBox.appendChild(link);
}

// Mengirim pesanan
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const endpoint = window.APP_CONFIG?.GOOGLE_SCRIPT_URL;

  if (!endpoint) {
    showStatus("Alamat Google Sheets belum diatur.", "error");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.querySelector("span").textContent = "Mengirim...";

  const data = Object.fromEntries(
    new FormData(form).entries()
  );

  data.created_at = new Date().toISOString();
  data.status = "Menunggu konfirmasi";

  try {
    await fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(data)
    });

    showStatus(
      "Permintaan pengiriman sudah dilakukan. Silakan tekan tombol WhatsApp untuk mengonfirmasi pesanan kepada admin.",
      "success"
    );

    showWhatsAppButton(data);
    form.reset();

  } catch (error) {
    showStatus(
      "Pengiriman gagal. Periksa koneksi internet lalu coba lagi.",
      "error"
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.querySelector("span").textContent = "Kirim pesanan";
  }
});

function showStatus(message, type) {
  statusBox.textContent = message;
  statusBox.className = "status show " + type;
  statusBox.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}
