# Website Form Order Undangan Digital

Website statis untuk GitHub Pages dengan penyimpanan order ke Google Sheets melalui Google Apps Script.

## A. Siapkan database Google Sheets
1. Buat spreadsheet baru di Google Sheets.
2. Buka **Extensions / Ekstensi → Apps Script**.
3. Ganti isi `Code.gs` dengan isi file `gas/Code.gs` di project ini.
4. Simpan project.

## B. Deploy Apps Script
1. Klik **Deploy → New deployment**.
2. Pilih tipe **Web app**.
3. Execute as: **Me**.
4. Who has access: **Anyone**.
5. Klik Deploy dan berikan izin yang diminta Google.
6. Salin URL Web App yang berakhiran `/exec`.
7. Buka `config.js` dan tempel URL tersebut sebagai nilai `GOOGLE_SCRIPT_URL`.

> Catatan: opsi akses Anyone membuat endpoint dapat menerima kiriman publik. Jangan menyimpan data sensitif. Untuk penggunaan produksi, tambahkan validasi, proteksi spam/rate limit, dan kebijakan privasi.

## C. Upload dan deploy ke GitHub Pages
1. Buat repository baru di GitHub (contoh: `geminiundanganweb`).
2. Upload `index.html`, `style.css`, `script.js`, `config.js` ke root repository.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main`, folder `/ (root)`, lalu Save.
6. Tunggu proses selesai. URL website akan tampil di halaman Pages.

## D. Uji
1. Buka URL GitHub Pages.
2. Isi form dengan data percobaan.
3. Kirim pesanan.
4. Pastikan baris baru muncul pada tab `Order Masuk` di spreadsheet.

## Kolom database
Waktu Order, Nama Pemesan, WhatsApp, Email, Jenis Acara, Tanggal Acara, Nama Pasangan/Acara, Lokasi, Paket, Tema, Catatan, Status.

## Kustomisasi
- Brand sudah disetel menjadi `geminiundanganweb.com`. Paket sudah disetel menjadi Paket hemat (Rp25.000) dan Paket lengkap (Rp75.000).
- Ubah daftar paket/jenis acara langsung pada elemen `<select>` di `index.html`.
- Ubah warna dan tipografi pada `style.css`.
