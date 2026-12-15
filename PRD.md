# Product Requirements Document (PRD) — Proyek Akhir Quality Assurance

**Status Dokumen:** Draf untuk Peninjauan (`MENUNGGU APPROVE`)
**Tanggal Penyusunan:** 15 Desember 2026
**Versi Dokumen:** 1.0

> [!IMPORTANT]
> Dokumen ini menjadi acuan induk sebelum pembuatan kode *automation testing*, berkas impor CSV Jira, dan dokumen laporan Word (`.docx`). Tidak ada kode maupun laporan akhir yang dibuat sebelum dokumen ini disetujui (`APPROVE`) oleh tim.

---

## 1. Identitas Proyek & Tim

| Atribut | Detail |
|---|---|
| **Judul Resmi Laporan** | Automation Testing Aplikasi E-Commerce Fervent Apparel Menggunakan Cypress dan Implementasi Jira untuk Manajemen Proyek Software Testing |
| **Mata Kuliah** | Quality Assurance |
| **Aplikasi Uji (SUT)** | `https://fervent-apparel.onrender.com` (*e-commerce* busana kontemporer) |
| **Versi Aplikasi / *Build*** | Tidak tercantum di antarmuka (*footer*: `© 2025 FERVENT APPAREL`). Penanda versi menggunakan tanggal akses audit (`15 Desember 2026`), aset *build* Vite (`/build/assets/app-DV7hE-UV.css`, `/build/assets/app-BRb90cA6.js`), serta *header* `PHP/8.4.28` dan `nginx/1.22.1`. |
| ***Tool Automation Testing*** | Cypress (JavaScript) + `cypress-mochawesome-reporter` *(versi pasti dicatat setelah instalasi `npm` pada Tahap 1)* |
| **Lingkungan Inspeksi Lokal** | macOS `26.3` (`arm64`), Node.js `v26.13.1`, npm `11.20.0` *(dukungan lintas OS Windows/macOS/Linux dijelaskan pada `README.md`)* |
| **Proyek Jira** | `https://ferventtesting.atlassian.net/jira/software/projects/KAN/list` |
| **Repositori GitHub** | `https://github.com/janathazhafran/Project_QA` |
| **Nama & Kunci Jira** | Saat ini `My Team` *(rencana ganti menjadi `QA Fervent Apparel`)* — Project Key: `KAN` (Kanban, Jira Cloud) |
| **Kelas** | `[ISI KELAS]` |
| **Dosen Pengampu** | `[ISI NAMA DOSEN / OPSIONAL]` |

### Daftar Anggota Kelompok (4 Orang)

| No | Nama Lengkap | NPM | Email Akun Jira (`Assignee`) | Label PIC Jira |
|---:|---|---|---|---|
| 1 | Janatha Zhafran Indra Purnama | `24670114` | `janathazhafran@gmail.com` | `pic-janatha` |
| 2 | Hidayat Shidiq Rahmadhani | `24670116` | `hidayatsidqr@gmail.com` | `pic-hidayat` |
| 3 | Muhammad Akbar Ramadhan | `24670121` | `akunyangbisadipake1@gmail.com` | `pic-akbar` |
| 4 | Tino Widiansyah | `24670132` | `tinow582@gmail.com` | `pic-tino` |

---

## 2. Kepatuhan terhadap Panduan Tugas Resmi

| Ketentuan Panduan QA | Target Proyek Ini | Status Rencana |
|---|---|---|
| Kelompok 3–4 orang | 4 anggota lengkap dengan NPM & email Jira | Terpenuhi |
| Aplikasi uji non-destruktif & *repeatable* | `https://fervent-apparel.onrender.com`, tanpa registrasi akun nyata, tanpa OTP, tanpa transaksi, tanpa manipulasi data produksi | Terpenuhi |
| Pencatatan versi aplikasi, lingkungan, & data uji | Dicatat sejak audit awal, dikonfirmasi ulang pada Tahap 1 | Terpenuhi |
| Kontribusi merata di 4 aspek wajib | Setiap anggota memegang 1 fitur (4 *test case*), 1 *spec file* Cypress, 1 pengujian manual, tiket Jira, dan bagian laporan tersendiri | Terpenuhi |
| Minimal 3 fitur & minimal 10 *test case* (positif & negatif) | **4 fitur utama** dan **16 *test case*** (**6 positif, 10 negatif**) | Melampaui minimal |
| Minimal 5 *test case* diotomatisasi; alasan jelas bagi yang manual | **12 *test case* otomatis (Cypress JS)** dan **4 *test case* manual** dengan alasan teknis spesifik pada masing-masing *test case* | Melampaui minimal |
| Keluaran: laporan PDF (dari `.docx`), *script* + petunjuk, tautan Jira | `.docx` siap sunting, proyek `cypress-automation/` + `README.md` Bahasa Indonesia, paket `jira/` + tautan aktif `KAN` | Terpenuhi |
| Pemisahan *Initial Run* vs *Retest* & definisi status konsisten | Menggunakan status `Pass`, `Fail`, `Blocked`, `Not Run` secara konsisten serta tabel terpisah untuk *Initial Run* dan *Retest* | Terpenuhi |
| Bahasa laporan baku (EYD V) & bebas klaim fiktif | Seluruh teks laporan berbahasa Indonesia formal dengan istilah QA miring (*italic*) dan daftar pustaka APA 7 yang dapat diverifikasi | Terpenuhi |

---

## 3. Strategi & Rencana Pengujian (*Test Plan*)

### 3.1 Temuan Audit Awal sebagai Dasar Perencanaan
Audit *read-only* pada `15 Desember 2026` (`16:56–17:05 WIB`) menemukan fakta konkret berikut:
1. ***Cold start* Render free-tier:** Permintaan pertama `GET /` mengembalikan **HTTP 503** selama **±32 detik** hingga halaman aktif (`HTTP 200`).
2. **Kegagalan rute katalog & produk (`HTTP 500`):** 15 URL yang diuji (`/collections`, `/collections/women`, `/men`, `/collections/outerwear`, `/collections/tops`, `/collections/dresses`, `/collections?q=Blazer`, `/new-release`, `/sale`, dan 6 rute `/products/{slug}`) mengembalikan halaman `500 Server Error`.
3. **Galat *runtime* JavaScript pada `/login`:** Terdeteksi 4 *Alpine Expression Error* dan 4 `Uncaught ReferenceError` (`emailError`, `passwordError`, dan `errorMessage` tidak terdefinisi).
4. **Anomali fungsional & antarmuka lainnya:**
   - Pada `/cart` kosong, input *voucher* sudah terisi otomatis `"FERVENTVIP"`, estimasi ongkir tertulis statis `Semarang: Gratis Ongkir (GRATISONGKIR)`, dan tautan `LANJUT KE PEMBAYARAN` tetap aktif.
   - Seluruh 5 tautan `LAYANAN` di *footer*, tautan kebijakan pada formulir autentikasi, serta seluruh CTA utama pada `/collections-page` mengarah ke `#`.
   - Formulir *newsletter* di *footer* tidak memiliki `action`/`method` dan hanya memicu `alert('Terima kasih telah berlangganan!')` di sisi klien.
   - Beberapa nama produk berbeda pada *Brand Highlights* beranda berbagi *slug* URL yang sama.
   - Typo heading `"Ekslusif"` pada `/collections-page`, tombol login sosial `Facebook` tanpa aksi di `/login`, serta beberapa *input*/*checkbox* tanpa atribut `id`/`name`.
5. **Proteksi akses berfungsi:** `/favorites`, `/profile`, `/checkout`, dan `/admin` mengarahkan pengguna belum *login* ke `/login` (`HTTP 302` → `200`). Tidak ada CAPTCHA maupun akun demo publik pada antarmuka.

### 3.2 Ruang Lingkup (*In-Scope* & *Out-of-Scope*)

| Masuk Ruang Lingkup (*In-Scope*) | Di Luar Ruang Lingkup (*Out-of-Scope*) |
|---|---|
| F1: Beranda (`/`), navigasi *navbar*/*footer*, & pencarian global | Alur *login* berhasil dengan akun pelanggan/admin (tidak tersedia akun demo resmi) |
| F2: Koleksi editorial (`/collections-page`), filter *tab*, & validasi akses katalog/detail produk | Registrasi akun positif (`POST /register`) dan pengiriman OTP nyata (`POST /forgot-password/otp`) |
| F3: Keranjang belanja (`/cart`) kondisi kosong, mode *Combine Fashion*, kode *voucher*, & validasi *checkout* | Transaksi *checkout* penuh dan *payment gateway* produksi |
| F4: Formulir autentikasi (`/login`, `/register`, `/forgot-password`), stabilitas *runtime* JS `/login`, validasi negatif `/login`, & proteksi rute privat | *Load testing*, *stress testing*, *penetration testing*, dan *brute-force* kata sandi |
| Evaluasi manual responsivitas, ejaan, *stub* *alert*, tautan `#`, dan aksesibilitas dasar | Pengujian alur OAuth pihak ketiga (`/auth/google`) |

### 3.3 Strategi *Non-Destructive Testing* & Penanganan *Cold Start*
- **Non-destruktif:** Tidak membuat akun baru, tidak mengirim email/OTP, tidak menambah transaksi/pesanan, dan membatasi uji *submit* negatif `/login` maksimal 1 permintaan per skenario per eksekusi (tanpa *loop* percobaan berulang).
- **Antisipasi *cold start* Render:** Disediakan skrip Node.js `scripts/warmup.js` dan *custom command* Cypress `cy.warmupApp()` yang melakukan *polling* `GET /` hingga `HTTP 200` (batas maksimum 120 detik) sebelum rangkaian uji dijalankan, sehingga *timeout* *cold start* Render tidak menimbulkan kegagalan semu (*false failure*).
- **Deteksi *HTTP 500* yang diagnostik:** Pengujian ketersediaan rute (`/collections`, `/collections?q=Blazer`, `/products/{slug}`, dll.) menggunakan `cy.request({ url, failOnStatusCode: false })` diikuti *assertion* `expect(response.status).to.be.lessThan(500)` agar laporan Cypress dan Mochawesome mencatat kode status aktual dengan jelas.
- **Isolasi galat *runtime* `/login`:**
  - Pada `TC-AUTH-01` (verifikasi elemen UI positif & *toggle* kata sandi), pengecualian *Alpine.js* yang sudah diketahui dicatat tanpa membatalkan pengujian komponen visual.
  - Pada `TC-AUTH-03` (verifikasi stabilitas *runtime* JS `/login` dan penolakan *login* negatif), `uncaught:exception` **tidak ditekan** agar galat nyata (`emailError`, `passwordError`, `errorMessage is not defined`) tertangkap secara objektif sebagai status `Fail`.

### 3.4 Definisi Status & Siklus *Initial Run* vs *Retest*
- **`Pass`:** Seluruh pemeriksaan (*assertion*/langkah manual) terpenuhi sesuai *expected result* yang ditetapkan sebelum eksekusi.
- **`Fail`:** Hasil aktual berbeda dari *expected result*.
- **`Blocked`:** Pengujian tidak dapat dijalankan akibat kendala teknis eksternal atau dependensi (*misalnya* layanan tidak dapat dijangkau setelah batas *warm-up*).
- **`Not Run`:** Skenario belum dijalankan pada siklus tersebut.
- **Siklus eksekusi:**
  1. ***Initial Run*:** Eksekusi lengkap pertama terhadap 12 *test case* Cypress dan 4 *test case* manual dengan pencatatan tanggal, jam, lingkungan, dan hasil apa adanya.
  2. ***Retest*:** Eksekusi ulang terpisah waktu terhadap *test case* berstatus `Fail`/`Blocked` (maupun verifikasi ulang stabilitas pasca-perubahan aplikasi apabila pemilik situs memperbaiki *bug*). Jika aplikasi belum diubah oleh pengembang, *Retest* tetap melaporkan hasil aktual secara jujur tanpa memalsukan perbaikan.

---

## 4. Pembagian Peran Koordinasi & Matriks Tugas 4 Anggota

Model pembagian tugas menggabungkan **peran koordinasi kepemimpinan** (agar alur kerja jelas) dan **kepemilikan fungsional yang setara** (setiap anggota wajib berkontribusi nyata pada keempat aspek penilaian: perancangan *test case*, pelaksanaan/analisis, dokumentasi Jira, dan penulisan laporan).

| Anggota (NPM) | Peran Koordinasi | Fitur & ID *Test Case* (4 TC/Orang) | Beban Kode Automation | Pengelolaan Jira (`KAN`) | Bagian Laporan `.docx` & *Review* |
|---|---|---|---|---|---|
| **Janatha Zhafran Indra Purnama** (`24670114`) | **PM / QA Lead** *(jadwal *Initial Run*/*Retest*, kontrol ruang lingkup *non-destructive*, konsolidasi akhir)* | **F1:** Beranda, Navigasi & Pencarian Global (`TC-HOME-01` s.d. `TC-HOME-04`) | `01-home-navigation.cy.js`, `cypress.config.js`, `scripts/warmup.js` | `EPIC-1`, `EPIC-5`, *task* koordinasi PM, 4 *test case* F1, verifikasi `BUG-01` & `BUG-04` | Bab 1, Bab 2 (Latar Belakang, Tujuan & Batasan), Bab 3.1, Bab 4 (Kesimpulan & Saran) |
| **Hidayat Shidiq Rahmadhani** (`24670116`) | **Automation Engineer Lead** *(standar arsitektur Cypress, reporter HTML, `README.md`, skenario demo)* | **F2:** Koleksi Editorial & Detail Produk (`TC-COL-01` s.d. `TC-COL-04`) | `02-collections-lookbook.cy.js`, `package.json`, `cypress/support/commands.js`, `README.md` | `EPIC-2`, *task* setup Cypress, 4 *test case* F2, verifikasi `BUG-05` & `BUG-06` | Bab 2 (Pemilihan *Tool*, Kelebihan & Kekurangan *Automation*), Bab 3.3, Bab 4 (Evaluasi Cypress) |
| **Muhammad Akbar Ramadhan** (`24670121`) | **Manual & Bug Analyst Lead** *(standar *bug report*, *severity/priority*, pemisahan *Initial Run* vs *Retest*, *recheck* tabel 11 kolom)* | **F3:** Keranjang Belanja & Validasi *Voucher*/*Checkout* (`TC-CART-01` s.d. `TC-CART-04`) | `03-cart-checkout.cy.js`, `cypress/fixtures/testData.json` | `EPIC-3`, *task* verifikasi *bug* & matriks uji, 4 *test case* F3, verifikasi `BUG-03` | Bab 3.2 (Validasi 11 kolom), Bab 3.4 (Ringkasan & *Initial Run* vs *Retest*), Bab 3.6, Bab 3.7 |
| **Tino Widiansyah** (`24670132`) | **Jira & Documentation Coordinator** *(impor CSV, *workflow* Kanban, kerapian EYD V, Daftar Pustaka APA 7, Lampiran)* | **F4:** Autentikasi & Proteksi Akses (`TC-AUTH-01` s.d. `TC-AUTH-04`) | `04-auth-access.cy.js`, `cypress/support/e2e.js` | `EPIC-4`, *task* tata kelola/impor Jira, 4 *test case* F4, verifikasi `BUG-02` | Bab 3.5, Bab 4 (Kendala & Evaluasi Jira), Bab 5 (Daftar Pustaka APA 7, Lampiran 1 & 2) |

### Distribusi Kuantitatif Beban Kerja per Anggota
- ***Test case* dirancang & dijalankan:** 4 per anggota (**3 otomatis + 1 manual**).
- ***Spec file* Cypress:** 1 berkas utama per anggota (+ 1 berkas pendukung bersama).
- **Tiket Jira dipegang:** ±7–8 tiket per anggota.
- ***Screenshot* bukti yang diambil:** Dialokasikan merata pada Tabel Rekap Total *Screenshot* di laporan `.docx`.
- **Pemeriksaan silang (*peer review*):** Janatha ↔ Hidayat, Muhammad Akbar ↔ Tino (memverifikasi ketepatan *assertion* dan kejelasan narasi laporan sebelum finalisasi).

---

## 5. Daftar Lengkap *Test Case* (4 Fitur, 16 *Test Case*: 12 Otomatis + 4 Manual)

Seluruh *Expected Result* ditetapkan **sebelum eksekusi Tahap 1** dan tidak boleh diubah pasca-eksekusi.

### Fitur 1 — Beranda (`/`), Navigasi Global & Pencarian Produk (*PIC: Janatha*)
*Berkas otomatisasi:* `cypress/e2e/01-home-navigation.cy.js`

| ID | Jenis | Metode | Tujuan & Skenario Uji | Data Uji | *Expected Result* (Pra-Eksekusi) |
|---|---|---|---|---|---|
| `TC-HOME-01` | Positif | Otomatis | Memverifikasi beranda (`/`) dimuat sempurna: `<title>`, 3 *slide* *hero carousel*, 5 tautan utama *navbar*, bagian *Brand Highlights*, *New Release*, *All Collection*, dan integritas gambar. | URL `/` | Halaman mengembalikan `HTTP 200`, judul memuat `FERVENT APPAREL — Home`, seluruh elemen utama tampil, dan setiap gambar yang dimuat memiliki `naturalWidth > 0`. |
| `TC-HOME-02` | Negatif | Otomatis | Memverifikasi pencarian global melalui tombol `Cari Produk` → input kata kunci → `CARI` (`GET /collections?q=Blazer`) tidak memicu *server error*. | Kata kunci `"Blazer"` | Respons rute hasil pencarian memiliki status `HTTP < 500` dan menampilkan daftar produk atau status pencarian valid (bukan halaman `500 Server Error`). |
| `TC-HOME-03` | Negatif | Otomatis | Memverifikasi tautan kategori utama pada *navbar* (`WOMEN`, `MEN`, `NEW RELEASE`, `SALE`) dapat diakses tanpa `HTTP 500`/`404`. | `/collections/women`, `/men`, `/new-release`, `/sale` | Seluruh 4 rute kategori utama merespons `HTTP 200` (atau pengalihan valid non-error) dan tidak menampilkan `Server Error`. |
| `TC-HOME-04` | Negatif | Manual | Mengevaluasi responsivitas beranda (*mobile* `390×844` dan *desktop* `1440×756`), *drawer* menu *mobile*, perilaku formulir *newsletter* *footer*, dan 5 tautan `LAYANAN`. | Email `"uji.qa@example.com"` (uji klien *alert* saja) | Tata letak rapi tanpa *overflow* horizontal, *drawer mobile* membuka seluruh tautan, formulir *newsletter* memiliki tujuan *backend* (bukan *stub* `alert()`), dan tautan `LAYANAN` mengarah ke halaman informasi valid (bukan `#`). |

*Alasan manual `TC-HOME-04`:* Keterbacaan visual lintas ukuran layar (proporsi teks, jarak komponen, kerapian *drawer*) dan penilaian pengalaman pengguna pada *stub* *alert()* serta tautan `#` memerlukan evaluasi visual manusia.

### Fitur 2 — Koleksi Editorial (`/collections-page`) & Detail Produk (*PIC: Hidayat*)
*Berkas otomatisasi:* `cypress/e2e/02-collections-lookbook.cy.js`

| ID | Jenis | Metode | Tujuan & Skenario Uji | Data Uji | *Expected Result* (Pra-Eksekusi) |
|---|---|---|---|---|---|
| `TC-COL-01` | Positif | Otomatis | Memverifikasi pemuatan `/collections-page`, *breadcrumb*, kartu statistik, pergantian *tab filter* (`SIGNATURE`, `CAPSULE`, `EDITORIAL`, `LIMITED EDITION`, `SEMUA`), dan kontrol *prev/next* *carousel*. | URL `/collections-page` | Halaman berstatus `HTTP 200`, elemen utama tampil, setiap klik *tab* memperbarui status aktif *tab* dan kartu tanpa galat `uncaught exception`. |
| `TC-COL-02` | Negatif | Otomatis | Memverifikasi akses rute katalog utama (`/collections`) dan halaman detail produk yang ditautkan dari *Brand Highlights* beranda tidak menghasilkan `HTTP 500`. | `/collections`, `/products/structured-azure-wrap-blazer-1` | Kedua rute merespons `HTTP < 500` dan menampilkan katalog/detail produk yang lengkap. |
| `TC-COL-03` | Negatif | Otomatis | Memverifikasi pencarian koleksi tanpa hasil pada `/collections-page` serta validitas atribut `href` pada CTA utama (`JELAJAHI CAPSULE`, `LIHAT SEMUA KOLEKSI`). | Kata kunci `"XYZ_NONEXISTENT_999"` | Pencarian menampilkan pesan/keadaan hasil kosong yang jelas tanpa *error* JS, dan seluruh CTA utama memiliki tujuan URL valid (bukan `#`). |
| `TC-COL-04` | Negatif | Manual | Mengaudit kualitas konten, ejaan Bahasa Indonesia, repetisi aset gambar, duplikasi *slug* produk di *Brand Highlights* beranda, serta atribut aksesibilitas `id`/`name` pada kolom pencarian koleksi. | Inspeksi visual & DevTools | Tidak terdapat kesalahan ejaan (seperti `"Ekslusif"`), setiap produk berbeda memiliki *slug* unik, gambar mencerminkan variasi produk, dan kolom *input* memiliki atribut `id`/`name`. |

*Alasan manual `TC-COL-04`:* Deteksi kesalahan ejaan bahasa, penilaian kesesuaian semantik antara nama produk dan *slug* URL, serta evaluasi visual repetisi gambar tidak dapat dinilai secara akurat hanya oleh *functional assertion* otomatis.

### Fitur 3 — Keranjang Belanja (`/cart`) & Validasi *Voucher*/*Checkout* (*PIC: Muhammad Akbar*)
*Berkas otomatisasi:* `cypress/e2e/03-cart-checkout.cy.js`

| ID | Jenis | Metode | Tujuan & Skenario Uji | Data Uji | *Expected Result* (Pra-Eksekusi) |
|---|---|---|---|---|---|
| `TC-CART-01` | Positif | Otomatis | Memverifikasi *empty state* `/cart`: judul halaman, pesan `"Keranjang Anda Kosong"`, indikator mode awal `MODE KERANJANG NORMAL`, tombol `JELAJAHI KOLEKSI`, dan ringkasan awal `Rp0`. | URL `/cart` (sesi *guest* kosong) | Halaman berstatus `HTTP 200`, pesan keranjang kosong dan tombol kembali ke katalog tampil, subtotal dan total bernilai `Rp0`. |
| `TC-CART-02` | Positif | Otomatis | Memverifikasi interaksi *toggle* promo *Combine Fashion* (`MAU COBA COMBINE`) dan tombol hapus *voucher* (`×`) pada `/cart` memperbarui tampilan *state* klien tanpa galat JavaScript. | Klik tombol *toggle* & hapus *voucher* | Tampilan mode keranjang/panel *voucher* merespons interaksi secara konsisten dan kolom *voucher* menjadi kosong saat tombol `×` ditekan tanpa *error* JS. |
| `TC-CART-03` | Negatif | Otomatis | Memverifikasi pencegahan kondisi keliru pada keranjang kosong (0 item): tidak boleh ada *voucher* *prefill* otomatis, ongkir *hardcoded*, maupun aktivasi tombol *checkout*. | Kondisi keranjang kosong (0 item) | Input *voucher* kosong secara *default* (bukan `"FERVENTVIP"`), estimasi ongkir tidak menampilkan kota/gratis ongkir *hardcoded* (`Semarang`/`GRATISONGKIR`), dan tombol `LANJUT KE PEMBAYARAN` nonaktif atau menahan proses *checkout*. |
| `TC-CART-04` | Negatif | Manual | Mengevaluasi perilaku input kode *voucher* tidak valid, kejelasan pesan umpan balik, konsistensi penulisan format Rupiah (`Rp0` vs `Rp 0`), tata letak *mobile* `/cart`, dan atribut aksesibilitas `id`/`name` input *voucher*. | Kode *voucher* `"SALAH123"` | Aplikasi menampilkan pesan penolakan *voucher* yang jelas, format mata uang konsisten, tata letak *mobile* rapi, dan kolom *voucher* memiliki atribut `id`/`name` serta label terkait. |

*Alasan manual `TC-CART-04`:* Kejelasan bahasa pesan umpan balik, konsistensi format penulisan mata uang lintas bagian halaman, dan keterbacaan panel ringkasan pada layar kecil lebih tepat dievaluasi melalui pengamatan manusia berbasis *screenshot*.

### Fitur 4 — Autentikasi & Proteksi Akses (*PIC: Tino*)
*Berkas otomatisasi:* `cypress/e2e/04-auth-access.cy.js`

| ID | Jenis | Metode | Tujuan & Skenario Uji | Data Uji | *Expected Result* (Pra-Eksekusi) |
|---|---|---|---|---|---|
| `TC-AUTH-01` | Positif | Otomatis | Memverifikasi pemuatan `/login`, `/register`, dan `/forgot-password`, keberadaan *hidden token* CSRF (`_token`), fungsi *toggle* tampil/sembunyikan kata sandi di `/login`, dan tautan navigasi silang antar halaman autentikasi. | URL `/login`, `/register`, `/forgot-password` | Ketiga halaman berstatus `HTTP 200`, `_token` tidak kosong, *toggle* mengubah atribut input `password` ↔ `text`, dan seluruh tautan silang berpindah ke rute yang sesuai. |
| `TC-AUTH-02` | Positif | Otomatis | Memverifikasi proteksi akses sisi *server* pada rute privat bagi pengguna belum *login* (*guest*). | `/favorites`, `/profile`, `/checkout`, `/admin` | Seluruh rute privat mengalihkan pengguna *guest* (`HTTP 302`) menuju `/login` (`HTTP 200`) tanpa membocorkan konten privat. |
| `TC-AUTH-03` | Negatif | Otomatis | Memverifikasi `/login` bebas dari galat JavaScript *runtime* serta menolak pengiriman formulir kosong dan format email tidak valid (maksimal 1 *submit* negatif per kondisi, *non-destructive*). | `email: ""`, `password: ""`; dan `email: "bukan-email"`, `password: "abc"` | Tidak terjadi `Alpine Expression Error` maupun `Uncaught ReferenceError` pada `/login`, dan kedua upaya *submit* negatif ditolak serta tetap berada di `/login` dengan pesan validasi yang jelas. |
| `TC-AUTH-04` | Negatif | Manual | Memverifikasi validasi sisi klien/HTML5 formulir `/register` (tanpa menekan *submit* akhir ke *server*) dan `/forgot-password` (tanpa mengirim OTP), uji aksi tombol login sosial `Facebook`, tautan `Syarat & Ketentuan`/`Kebijakan Privasi`, serta label aksesibilitas *toggle* kata sandi. | Input sementara lokal (dibatalkan sebelum *submit* produksi) | Validasi atribut *required*/format email tampil jelas, tombol `Facebook` memiliki mekanisme aksi yang berfungsi (atau dihilangkan jika belum siap), tautan kebijakan menuju halaman valid (bukan `#`), dan *toggle* kata sandi memiliki `aria-label`. |

*Alasan manual `TC-AUTH-04`:* Menjaga kepatuhan *non-destructive testing* agar tidak menciptakan akun palsu maupun mengirim OTP nyata di produksi, sekaligus memeriksa tampilan validasi bawaan *browser* dan kelengkapan label aksesibilitas secara visual.

---

## 6. Arsitektur Proyek *Automation* Cypress & Berkas Pendukung

```text
project_quality_assurance/
├── PRD.md                                  # Dokumen perencanaan induk ini
├── cypress-automation/                     # Repositori proyek Cypress (JavaScript)
│   ├── .gitignore                          # Mengabaikan node_modules/ & berkas sementara
│   ├── package.json                        # Skrip npm (warmup, test:run, test:open, test:spec, test:retest)
│   ├── cypress.config.js                   # baseUrl, timeout cold-start, mochawesome reporter
│   ├── README.md                           # Petunjuk instalasi, konfigurasi, perintah, & skenario demo (Bahasa Indonesia)
│   ├── scripts/
│   │   └── warmup.js                       # Polling HTTP 200 untuk menangani cold start Render
│   └── cypress/
│       ├── e2e/
│       │   ├── 01-home-navigation.cy.js    # PIC: Janatha (TC-HOME-01 s.d. 03)
│       │   ├── 02-collections-lookbook.cy.js # PIC: Hidayat (TC-COL-01 s.d. 03)
│       │   ├── 03-cart-checkout.cy.js      # PIC: Muhammad Akbar (TC-CART-01 s.d. 03)
│       │   └── 04-auth-access.cy.js        # PIC: Tino (TC-AUTH-01 s.d. 03)
│       ├── fixtures/
│       │   └── testData.json               # Data uji terpusat (kata kunci, rute, kode voucher, data negatif)
│       ├── support/
│       │   ├── commands.js                 # Custom command: warmupApp, assertNoServerError, dll.
│       │   └── e2e.js                      # Hook global & pencatatan console/exception
│       ├── reports/                        # Laporan HTML & JSON Mochawesome hasil eksekusi
│       ├── screenshots/                    # Tangkapan layar otomatis kegagalan uji
│       └── videos/                         # Rekaman video eksekusi Cypress
├── jira/
│   ├── jira-import-fervent-apparel.csv     # CSV siap impor ke proyek Kanban Jira (KAN)
│   └── PANDUAN_IMPORT_JIRA.md              # Panduan langkah impor, mapping kolom, & workflow
└── laporan/
    └── Laporan_QA_Fervent_Apparel_Cypress_Jira.docx  # Laporan akhir siap sunting (.docx)
```

### Skrip `npm` yang Direncanakan
- `npm run warmup` — Memastikan `https://fervent-apparel.onrender.com` sudah aktif (`HTTP 200`).
- `npm run test:open` — Membuka Cypress *Test Runner* interaktif (cocok untuk demo presentasi).
- `npm run test:run` — Menjalankan *warm-up* diikuti seluruh 4 *spec file* secara *headless* dan membuat laporan HTML Mochawesome.
- `npm run test:home` / `test:collections` / `test:cart` / `test:auth` — Menjalankan 1 *spec file* per anggota (memudahkan pembuktian kontribusi dan demo).
- `npm run test:retest` — Menjalankan siklus *Retest* ke direktori laporan terpisah agar hasil *Initial Run* tidak tertimpa.

---

## 7. Rencana Struktur Tiket Jira (`KAN` — Kanban Jira Cloud)

### 7.1 Catatan Teknis Penting Impor CSV Jira Cloud
1. **Penomoran *Issue Key*:** Menghapus tiket templat `KAN-1`, `KAN-2`, dan `KAN-3` **tidak mereset** penghitung nomor kunci. Jira Cloud akan memberi nomor tiket impor baru mulai dari **`KAN-4`** secara berurutan.
2. **Tipe *Issue* `Test Case`:** Proyek Kanban Jira Cloud bawaan umumnya menyediakan `Epic`, `Task`, `Story`, `Bug`, dan `Subtask` (tipe `Test Case` tidak aktif secara *default*). Agar impor berhasil tanpa galat, seluruh 16 tiket *test case* akan memakai tipe **`Task`** dengan label **`test-case`** (serta panduan opsional bila tim ingin menambahkan *custom issue type* `Test Case`).
3. **Pemetaan *Assignee*:** Kolom `Assignee` pada CSV menggunakan alamat email resmi keempat anggota sesuai daftar pada Bagian 1. Pada tahap impor, jika pengaturan privasi Atlassian Cloud mencegah pemetaan email otomatis, anggota dapat menetapkan ulang `Assignee` berdasarkan label PIC (`pic-janatha`, `pic-hidayat`, `pic-akbar`, `pic-tino`).
4. ***Workflow* Board Kanban:** Disarankan kolom `To Do` → `In Progress` → `In Review / Retest` → `Done` agar riwayat *review* dan *Retest* tampak jelas pada tangkapan layar *Board*.

### 7.2 Komposisi Tiket Terencana (Total 31 Tiket)

| Kategori | Issue Type CSV | Jumlah | Rincian & Label | Distribusi PIC |
|---|---|---:|---|---|
| **Epic** | `Epic` | 5 | `EPIC-1` (F1 Beranda & Navigasi), `EPIC-2` (F2 Koleksi & Produk), `EPIC-3` (F3 Keranjang & *Voucher*), `EPIC-4` (F4 Autentikasi & Proteksi), `EPIC-5` (Manajemen Proyek & Laporan) | Janatha (2), Hidayat (1), Muhammad Akbar (1), Tino (1) |
| **Task Koordinasi** | `Task` | 4 | Setup *Test Plan*/*non-destructive*, setup arsitektur Cypress & `README.md`, standarisasi *bug report* & tabel *Initial Run*/*Retest*, tata kelola Jira & finalisasi `.docx`/APA 7 | 1 per anggota |
| ***Test Case*** | `Task` *(label `test-case`)* | 16 | `TC-HOME-01..04`, `TC-COL-01..04`, `TC-CART-01..04`, `TC-AUTH-01..04` *(dilengkapi label `automated`/`manual`, `positif`/`negatif`, fitur, dan `pic-*`)* | 4 per anggota |
| **Kandidat *Bug*** *(diverifikasi ulang saat Initial Run)* | `Bug` | 6 | `BUG-01`: HTTP 500 pada 15 rute katalog/produk (*Highest/Critical*)<br>`BUG-02`: 4 galat *Alpine.js*/*ReferenceError* di `/login` (*High*)<br>`BUG-03`: *Voucher prefill* `"FERVENTVIP"`, ongkir *hardcoded*, tombol *checkout* aktif saat `/cart` kosong (*Medium*)<br>`BUG-04`: Tautan `#` (*footer*/CTA/`Syarat & Ketentuan`) & *stub* *newsletter* `alert()` (*Medium*)<br>`BUG-05`: Duplikasi *slug* produk & tombol login `Facebook` tanpa aksi (*Medium*)<br>`BUG-06`: Typo `"Ekslusif"` & ketiadaan `id`/`name` sejumlah *input*/*checkbox* (*Low*) | Janatha (`BUG-01`, `BUG-04`), Hidayat (`BUG-05`, `BUG-06`), Muhammad Akbar (`BUG-03`), Tino (`BUG-02`) |

> [!NOTE]
> Daftar final tiket `Bug` pada CSV Tahap 1 hanya memuat *bug* yang **terbukti nyata** dari eksekusi *Initial Run* (Cypress dan verifikasi manual). Apabila terdapat temuan baru atau perilaku yang berubah saat eksekusi, CSV akan disinkronkan sebelum diserahkan.

---

## 8. *Blueprint* Laporan Word (`.docx`) & Rencana Referensi

### 8.1 Sistematika & Aturan Bahasa
Seluruh isi `.docx` wajib ditulis dalam **Bahasa Indonesia baku sesuai EYD V**, sudut pandang formal/objektif, istilah teknis QA ditulis *italic*, dan bebas dari *filler*. Format akhir tetap `.docx` agar tim dapat mengisi `Kelas`/`Dosen`, menempel *screenshot*, memeriksa tautan Jira, lalu mengekspor sendiri ke `.pdf`.

1. **Halaman Sampul & Identitas Kelompok** (judul pola resmi, 4 nama lengkap + NPM, Kelas, tautan aplikasi uji & Jira).
2. **Pendahuluan** (latar belakang Fervent Apparel, tujuan & batasan, pemilihan Cypress & Jira, kelebihan & kekurangan *automation testing*).
3. **Isi dan Pelaksanaan Pengujian** (berurutan 3.1 s.d. 3.7):
   - 3.1 Gambaran aplikasi & lingkungan uji
   - 3.2 Rancangan *test case* (tabel 11 kolom wajib)
   - 3.3 Cara pengujian (instalasi *reproducible*, konfigurasi, perintah eksekusi/*retest*, cuplikan kode & penjelasan *assertion*)
   - 3.4 Hasil pengujian & *screenshot* (tabel ringkasan `Pass`/`Fail`/`Blocked`/`Not Run`, **pemisahan *Initial Run* dan *Retest***, kotak *placeholder* berbingkai beserta metadata, serta **Tabel Rekap Total *Screenshot*** dan PIC masing-masing)
   - 3.5 Pengelolaan di Jira (*workflow*, struktur tiket, tautan `KAN`, *placeholder* Board/List/Detail Issue/Activity)
   - 3.6 *Bug* yang ditemukan (lengkap *severity*, *priority*, langkah reproduksi, aktual vs diharapkan, referensi *screenshot*)
   - 3.7 Analisis hasil (*pass rate*, perbandingan *Initial Run* vs *Retest*, efek *cold start* Render, implikasi kualitas)
4. **Penutup** (kesimpulan, kendala nyata & penanganan, evaluasi Cypress & Jira berbasis pengalaman, saran + pernyataan tegas bahwa *test case* lulus belum membuktikan aplikasi bebas *bug*).
5. **Daftar Pustaka dan Lampiran** (APA 7th Edition dengan sitasi dalam teks yang cocok; **Lampiran 1:** Tabel Matriks Pembagian Kontribusi 4 Anggota; **Lampiran 2:** *Screenshot* Panjang & Ringkasan Tautan Proyek).

### 8.2 Rencana *Placeholder Screenshot* (Estimasi 20 Gambar)
Jumlah akhir akan disesuaikan dengan hasil eksekusi aktual Tahap 1, dengan pembagian pengambilan gambar yang merata (masing-masing **5 gambar per anggota**):
- **Bab 3.4 (Hasil Eksekusi & Bukti *Initial Run* / *Retest*):** ~8 gambar (tampilan *runner*/terminal Cypress, laporan HTML Mochawesome *Initial Run*, laporan HTML *Retest*, bukti manual `TC-HOME-04`, `TC-COL-04`, `TC-CART-04`, `TC-AUTH-04`, tampilan *cold start* Render bila tertangkap).
- **Bab 3.5 (Jira):** 4 gambar (Board Kanban `KAN`, List/Backlog seluruh tiket, Detail Issue `Bug` + tautan *assignee*, Activity/Filter kontribusi 4 anggota).
- **Bab 3.6 (Bukti *Bug*):** 6 gambar (`BUG-01` HTTP 500, `BUG-02` galat *console* `/login`, `BUG-03` `/cart` kosong *voucher prefill*, `BUG-04` *alert stub*/*footer* `#`, `BUG-05` duplikasi *slug*/tombol Facebook, `BUG-06` typo `"Ekslusif"`).
- **Lampiran 2 (*Screenshot* Panjang):** 2 gambar (tangkapan layar penuh HTML report Mochawesome & *log* terminal lengkap eksekusi `npm run test:run`).

### 8.3 Rencana Sumber Daftar Pustaka (APA 7 — Diverifikasi Sebelum Masuk Laporan)
Hanya sumber resmi dan aktif yang diverifikasi URL-nya pada Tahap 2 yang akan dicantumkan, dengan sitasi dalam teks yang cocok:
1. Dokumentasi resmi Cypress (`https://docs.cypress.io/`) — instalasi, konfigurasi, *assertions*, *best practices*.
2. Dokumentasi resmi Atlassian Jira Cloud (`https://support.atlassian.com/jira-software-cloud/`) — Kanban *workflow*, impor CSV.
3. ISTQB — *Certified Tester Foundation Level (CTFL) Syllabus* / *Standard Glossary of Terms Used in Software Testing* (`https://www.istqb.org/`).
4. Dokumentasi resmi Render (`https://render.com/docs/free`) — perilaku *spin down* / *cold start* pada layanan *free-tier*.
5. MDN Web Docs (`https://developer.mozilla.org/`) — spesifikasi kode status HTTP (`302`, `404`, `500`, `503`).

---

## 9. Gerbang Persetujuan (`APPROVE`) & Langkah Selanjutnya

Silakan tinjau seluruh isi `PRD.md` ini. Bila sudah sesuai, balas **`APPROVE`** (atau sebutkan bagian yang ingin diubah). Setelah disetujui, eksekusi akan berjalan bertahap:
1. **Tahap 1:** Membangun `cypress-automation/` (kode Cypress JS, `warmup.js`, `testData.json`, `README.md` Bahasa Indonesia + skenario demo), menjalankan *Initial Run* & *Retest* nyata terhadap `https://fervent-apparel.onrender.com`, serta menghasilkan `jira/jira-import-fervent-apparel.csv` dan `jira/PANDUAN_IMPORT_JIRA.md` yang sinkron dengan hasil aktual.
2. **Tahap 2:** Menyusun `laporan/Laporan_QA_Fervent_Apparel_Cypress_Jira.docx` lengkap sesuai seluruh aturan bahasa, tabel 11 kolom, *Initial Run* vs *Retest*, *placeholder* gambar + rekap total, Lampiran 1 & 2, dan Daftar Pustaka APA 7 terverifikasi.
3. **Tahap 3:** Memberikan daftar periksa pengisian akhir (mengisi Kelas/Dosen, impor CSV ke Jira, menempel *screenshot*, ekspor `.docx` ke `.pdf`, dan panduan demo presentasi).
