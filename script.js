const form = document.getElementById("orderForm");
const statusBox = document.getElementById("status");
const submitBtn = document.getElementById("submitBtn");
document.getElementById("year").textContent = new Date().getFullYear();

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const endpoint = window.APP_CONFIG?.GOOGLE_SCRIPT_URL;
  if (!endpoint || endpoint.includes("TEMPEL_URL")) {
    showStatus("Website belum terhubung ke Google Sheets. Admin perlu mengatur URL Apps Script pada file config.js.", "error");
    return;
  }
  submitBtn.disabled = true;
  submitBtn.querySelector("span").textContent = "Mengirim...";
  const data = Object.fromEntries(new FormData(form).entries());
  data.created_at = new Date().toISOString();
  data.status = "Menunggu konfirmasi";
  try {
    // no-cors is required for a simple cross-origin Apps Script form POST.
    await fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: {"Content-Type": "text/plain;charset=utf-8"},
      body: JSON.stringify(data)
    });
    form.reset();
    showStatus("Pesanan berhasil dikirim. Terima kasih! Tim kami akan menghubungi Anda untuk konfirmasi.", "success");
  } catch (error) {
    showStatus("Pesanan belum dapat dikirim. Periksa koneksi internet atau hubungi admin.", "error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.querySelector("span").textContent = "Kirim pesanan";
  }
});
function showStatus(message, type) {
  statusBox.textContent = message;
  statusBox.className = "status show " + type;
  statusBox.scrollIntoView({behavior:"smooth", block:"nearest"});
}