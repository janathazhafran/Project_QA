# Daftar Lengkap 20 *Screenshot* Bukti Laporan

Seluruh *screenshot* yang sudah tersedia telah dikumpulkan di folder **`bukti_screenshot/`** agar mudah ditempel langsung ke kotak *placeholder* pada **`laporan/Laporan_QA_Fervent_Apparel_Cypress_Jira.docx`**.

- **Sudah Siap Tempel (`SIAP`):** **11 gambar** (+ **5 gambar ekstra** di `bukti_screenshot/ekstra/`).
- **Perlu Diambil Tim (`MANUAL / JIRA`):** **9 gambar** (4 dari papan Jira setelah impor CSV, 2 dari terminal, 1 dari bagian F4 laporan HTML, dan 2 dari DevTools Chrome).

| No. Gambar | Status | Nama File di `bukti_screenshot/` atau Cara Mengambil | PIC |
|---|---|---|---|
| `Gambar 3.1` | `PERLU DIAMBIL` | Jalankan `npm run test:run:chrome` di terminal lalu *screenshot* baris `[warmup]` + tabel `(Run Finished)` (`4 passing, 8 failing`). | Janatha |
| `Gambar 3.2` | **`SIAP`** | `Gambar_3.02_HTML_Report_Initial_Run.png` *(diambil otomatis dari `cypress/reports/initial/index.html`)* | Hidayat |
| `Gambar 3.3` | **`SIAP`** | `Gambar_3.03_HTML_Report_Retest.png` *(diambil otomatis dari `cypress/reports/retest/index.html`)* | Muhammad Akbar |
| `Gambar 3.4` | `PERLU DIAMBIL` | Buka `cypress-automation/cypress/reports/retest/index.html` di Chrome, gulir ke bagian **F4 — Autentikasi & Proteksi Akses**, lalu *screenshot* tanda centang hijau `TC-AUTH-01` & `TC-AUTH-02`. | Tino |
| `Gambar 3.5` | **`SIAP` (parsial)** | `Gambar_3.05_TC-HOME-04_Drawer_Mobile.png` *(drawer mobile terbuka)*. Opsional: tambahkan potongan dialog `alert('Terima kasih telah berlangganan!')` saat klik `DAFTAR` di footer. | Janatha |
| `Gambar 3.6` | **`SIAP`** | `Gambar_3.06_TC-COL-04_Collections_Mobile_Typo_Ekslusif.png` *(mobile `390×844` + heading `"Ekslusif"`)* | Hidayat |
| `Gambar 3.7` | **`SIAP`** | `Gambar_3.07_TC-CART-04_Voucher_SALAH123_Diterima.png` *(voucher `SALAH123` diterima diam-diam `-Rp0`)* | Muhammad Akbar |
| `Gambar 3.8` | **`SIAP` (parsial)** | `Gambar_3.08_TC-AUTH-04_Register_Mobile.png` *(`/register` mobile `390×844`)*. Opsional: tambahkan *screenshot* tooltip validasi HTML5 email `"salah"`. | Tino |
| `Gambar 3.9` | `PERLU DIAMBIL` | Setelah impor CSV Jira `KAN`, *screenshot* **Board** Kanban (`To Do`, `In Progress`, `In Review / Retest`, `Done`). | Janatha |
| `Gambar 3.10` | `PERLU DIAMBIL` | Setelah impor CSV Jira `KAN`, *screenshot* **List** seluruh 31 tiket menampilkan kolom `Assignee` & `Labels`. | Hidayat |
| `Gambar 3.11` | `PERLU DIAMBIL` | Setelah impor CSV Jira `KAN`, buka detail tiket **`BUG-01`** lalu *screenshot* deskripsi, `Priority: Highest`, dan `Assignee`. | Muhammad Akbar |
| `Gambar 3.12` | `PERLU DIAMBIL` | Di Jira `KAN`, aktifkan tampilan filter 4 anggota / *Activity Log* lalu *screenshot* kontribusi keempat anggota. | Tino |
| `Gambar 3.13` | **`SIAP`** | `Gambar_3.13_BUG-01_HTTP500_Kategori_TC-HOME-03.png` *(bukti `HTTP 500 Server Error` 4 rute kategori)* | Janatha |
| `Gambar 3.14` | **`SIAP`** | `Gambar_3.14_BUG-02_Alpine_JS_Error_Login_TC-AUTH-03.png` *(galat `Script error.` + tooltip email tidak valid)* | Tino |
| `Gambar 3.15` | **`SIAP`** | `Gambar_3.15_BUG-03_Keranjang_Kosong_TC-CART-03.png` *(4 pelanggaran `/cart` kosong)* | Muhammad Akbar |
| `Gambar 3.16` | **`SIAP`** | `Gambar_3.16_BUG-04_Empty_State_Dan_CTA_Hash_TC-COL-03.png` *(tanpa *empty state* & CTA `#`)* | Janatha |
| `Gambar 3.17` | `PERLU DIAMBIL` | Buka `/` & `/login` dengan **DevTools → Elements**, *screenshot* dua kartu produk dengan `href` `/products/...` yang sama dan `<button title="Masuk dengan Facebook">` tanpa handler. | Hidayat |
| `Gambar 3.18` | `PERLU DIAMBIL` | Buka `/cart` atau `/register` dengan **DevTools → Issues / Elements**, *screenshot* peringatan `A form field element should have an id or name attribute` dan tombol *toggle* kata sandi tanpa `aria-label`. | Muhammad Akbar |
| `Gambar L.1` | **`SIAP`** | `Gambar_L.1_HTML_Report_Retest_FullPage.png` *(tangkapan panjang HTML report *Retest*)* | Hidayat |
| `Gambar L.2` | `PERLU DIAMBIL` | Jalankan `npm run test:retest:chrome` di terminal lalu *screenshot* penuh dari baris `[warmup]` hingga tabel `(Run Finished)`. | Tino |

### Gambar Ekstra Pendukung (`bukti_screenshot/ekstra/`)
- `BUG-01_HTTP500_Search_Blazer_TC-HOME-02.png`
- `BUG-01_HTTP500_Collections_Product_TC-COL-02.png`
- `Beranda_Mobile_390x844.png`
- `Beranda_Desktop_1440x900.png`
- `Cart_Mobile_390x844.png`
