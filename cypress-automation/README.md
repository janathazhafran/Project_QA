# Proyek Automation Testing — Fervent Apparel (Cypress JavaScript)

Dokumentasi teknis untuk proyek *automation testing* pada Mata Kuliah **Quality Assurance** terhadap aplikasi web *e-commerce* **`https://fervent-apparel.onrender.com`**. Pengujian dirancang bersifat aman (*non-destructive*) dan dapat diulang (*repeatable*), tanpa melakukan registrasi akun nyata, pengiriman OTP, maupun transaksi *checkout*.

## 1. Identitas Tim Penguji

| No | Nama Lengkap | NPM | Peran Koordinasi | Berkas *Spec* Utama |
|---:|---|---|---|---|
| 1 | Janatha Zhafran Indra Purnama | `24670114` | PM / QA Lead | `cypress/e2e/01-home-navigation.cy.js` |
| 2 | Hidayat Shidiq Rahmadhani | `24670116` | Automation Engineer Lead | `cypress/e2e/02-collections-lookbook.cy.js` |
| 3 | Muhammad Akbar Ramadhan | `24670121` | Manual & Bug Analyst Lead | `cypress/e2e/03-cart-checkout.cy.js` |
| 4 | Tino Widiansyah | `24670132` | Jira & Documentation Coordinator | `cypress/e2e/04-auth-access.cy.js` |

- **Proyek Jira:** `https://ferventtesting.atlassian.net/jira/software/projects/KAN/list` (Project Key: `KAN`)
- **Repositori GitHub:** `https://github.com/janathazhafran/Project_QA`

## 2. Lingkungan & Versi *Tool* Terverifikasi

Data berikut dicatat dari eksekusi aktual pada `15 Desember 2026`:

- **Sistem Operasi:** macOS `26.3` (`arm64`) *(skrip juga kompatibel pada Windows dan Linux)*
- **Node.js:** `v26.13.1`
- **npm:** `11.20.0`
- **Cypress:** `16.5.1`
- **Reporter HTML:** `cypress-mochawesome-reporter` `5.0.0`
- ***Browser* Uji:** Google Chrome `160.0.8195.19` (*headless*)
- **Target SUT:** `https://fervent-apparel.onrender.com` (*build* Vite: `app-DV7hE-UV.css`, `app-BRb90cA6.js`; *header* server: `PHP/8.4.28`, `nginx/1.22.1`)

## 3. Struktur Folder Proyek

```text
cypress-automation/
├── .gitignore
├── package.json                          # Definisi dependensi & perintah npm
├── cypress.config.js                     # Konfigurasi baseUrl, timeout, & reporter HTML
├── README.md                             # Panduan instalasi, eksekusi, & demo presentasi
├── scripts/
│   ├── warmup.js                         # Polling HTTP 200 untuk menangani cold start Render
│   └── run-cypress.js                    # Pembungkus lintas-OS & pemisah laporan initial/retest
└── cypress/
    ├── e2e/
    │   ├── 01-home-navigation.cy.js      # F1: TC-HOME-01 s.d. TC-HOME-03 (Janatha)
    │   ├── 02-collections-lookbook.cy.js # F2: TC-COL-01 s.d. TC-COL-03 (Hidayat)
    │   ├── 03-cart-checkout.cy.js        # F3: TC-CART-01 s.d. TC-CART-03 (Muhammad Akbar)
    │   └── 04-auth-access.cy.js          # F4: TC-AUTH-01 s.d. TC-AUTH-03 (Tino)
    ├── fixtures/
    │   └── testData.json                 # Data uji terpusat (non-destruktif)
    ├── support/
    │   ├── commands.js                   # Custom commands (warmupApp, checkRoutesNoServerError, dll.)
    │   └── e2e.js                        # Registrasi commands & Mochawesome reporter
    ├── reports/
    │   ├── last-warmup.json              # Log percobaan & durasi warm-up terakhir
    │   ├── initial/index.html            # Laporan HTML siklus Initial Run (+ index.json & videos/)
    │   └── retest/index.html             # Laporan HTML siklus Retest (+ index.json & videos/)
    ├── screenshots/
    │   ├── initial/                      # Tangkapan layar otomatis kegagalan Initial Run
    │   └── retest/                       # Tangkapan layar otomatis kegagalan Retest
    └── videos/
        ├── initial/                      # Rekaman video eksekusi Initial Run
        └── retest/                       # Rekaman video eksekusi Retest
```

## 4. Petunjuk Instalasi

1. Pastikan **Node.js** dan **npm** telah terpasang (verifikasi dengan `node -v` dan `npm -v`).
2. Masuk ke direktori proyek *automation*:
   ```bash
   cd cypress-automation
   ```
3. Pasang seluruh dependensi:
   ```bash
   npm install
   ```
4. *(Khusus npm v11 atau jika biner Cypress belum terpasang karena pembatasan skrip pascainstalasi)* Jalankan verifikasi dan pemasangan biner:
   ```bash
   npx cypress install
   npx cypress verify
   ```

> **Catatan Kendala Terminal IDE Berbasis Electron:** Jika muncul pesan galat `bad option: --no-sandbox` atau `bad option: --smoke-test`, penyebabnya adalah variabel lingkungan `ELECTRON_RUN_AS_NODE=1` yang diwariskan oleh terminal IDE. Skrip `scripts/run-cypress.js` pada proyek ini otomatis menghapus variabel tersebut dari proses anak sehingga perintah `npm run test:*` berjalan normal. Untuk menjalankan `npx cypress verify` secara langsung pada macOS/Linux, gunakan `env -u ELECTRON_RUN_AS_NODE npx cypress verify` (pada Windows PowerShell: `Remove-Item Env:ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue; npx cypress verify`).

## 5. Konfigurasi Penting

Seluruh konfigurasi terpusat pada `cypress.config.js` dan `cypress/fixtures/testData.json`:

- `baseUrl`: `https://fervent-apparel.onrender.com`
- `viewportWidth` × `viewportHeight`: `1440 × 900`
- `defaultCommandTimeout`: `10000 ms`
- `pageLoadTimeout`: `60000 ms` (diperbesar untuk stabilitas *hosting* Render)
- `responseTimeout` & `requestTimeout`: `30000 ms`
- `screenshotOnRunFailure`: `true` dan `video`: `true`
- Pemisahan hasil eksekusi berdasarkan variabel `REPORT_PHASE`:
  - `initial` → `cypress/reports/initial/`, `cypress/screenshots/initial/`, `cypress/videos/initial/`
  - `retest` → `cypress/reports/retest/`, `cypress/screenshots/retest/`, `cypress/videos/retest/`
- Penanganan *exception*: `uncaught:exception` **tidak** ditekan secara global pada `cypress/support/e2e.js` agar galat *runtime* nyata (seperti galat *Alpine.js* pada `/login`) tetap terdeteksi secara objektif.

## 6. Perintah Eksekusi

| Perintah | Fungsi |
|---|---|
| `npm run warmup` | Melakukan *polling* `GET /` hingga `HTTP 200` (batas 120 detik) guna mengantisipasi *cold start* Render free-tier. |
| `npm run test:open` | Membuka antarmuka interaktif Cypress *Test Runner* (disarankan untuk demo langsung). |
| `npm run test:run` | Menjalankan *warm-up* dan seluruh 4 *spec* pada *browser* bawaan Electron (siklus `Initial Run`). |
| `npm run test:run:chrome` | Menjalankan siklus `Initial Run` pada Google Chrome (*headless*) dan menghasilkan `cypress/reports/initial/index.html`. |
| `npm run test:retest` | Menjalankan siklus `Retest` pada Electron ke folder terpisah `cypress/reports/retest/`. |
| `npm run test:retest:chrome` | Menjalankan siklus `Retest` pada Google Chrome ke `cypress/reports/retest/index.html`. |
| `npm run test:home` | Menjalankan hanya `01-home-navigation.cy.js` (F1 — Janatha). |
| `npm run test:collections` | Menjalankan hanya `02-collections-lookbook.cy.js` (F2 — Hidayat). |
| `npm run test:cart` | Menjalankan hanya `03-cart-checkout.cy.js` (F3 — Muhammad Akbar). |
| `npm run test:auth` | Menjalankan hanya `04-auth-access.cy.js` (F4 — Tino). |

> **Arti *Exit Code* Bukan Nol:** Saat `npm run test:run:chrome` atau `npm run test:retest:chrome` berakhir dengan kode keluar selain `0` (misalnya `6` atau `8`), angka tersebut menunjukkan jumlah *test case* berstatus `Fail` karena *assertion* mendeteksi *bug* nyata pada aplikasi target—bukan kegagalan instalasi Cypress.

## 7. Ringkasan Hasil Eksekusi Aktual (15 Desember 2026)

| Siklus | Waktu (WIB) | *Warm-up* | Total Otomatis | `Pass` | `Fail` | `Blocked` | `Not Run` | Keterangan |
|---|---|---:|---:|---:|---:|---:|---:|---|
| ***Initial Run*** | `19:11:53 – 19:13:16` | `31,5 dtk` (*cold start*) | 12 | 4 | 8 | 0 | 0 | 5 *fail* merupakan *bug* aplikasi nyata; 3 *fail* terkait selektor/isolasi skrip awal (`TC-HOME-01`, `TC-COL-03`, `TC-AUTH-01`/`03`). |
| ***Retest*** | `19:18:04 – 19:19:23` | `3,1 dtk` (aktif) | 12 | **6** | **6** | 0 | 0 | 0 galat skrip. Seluruh 6 *fail* (`TC-HOME-02`, `TC-HOME-03`, `TC-COL-02`, `TC-COL-03`, `TC-CART-03`, `TC-AUTH-03`) merupakan *bug* nyata aplikasi target. |

Laporan HTML lengkap dapat dibuka langsung di *browser* dari:
- *Initial Run:* `cypress/reports/initial/index.html`
- *Retest:* `cypress/reports/retest/index.html`

## 8. Skenario Demo Presentasi (Estimasi 8–10 Menit)

Urutan demo disusun agar keempat anggota tampil aktif sesuai fitur masing-masing:

1. **Persiapan Sebelum Presentasi (1–2 menit sebelum mulai):**
   - Jalankan `npm run warmup` agar aplikasi Render tidak berada dalam kondisi *cold start*.
   - Siapkan 3 tab: (a) proyek Jira `KAN`, (b) `cypress/reports/retest/index.html`, dan (c) terminal pada folder `cypress-automation/`.
2. **Bagian Janatha — Pembukaan & F1 (2 menit):**
   - Paparkan ruang lingkup *non-destructive*, alasan pemilihan Cypress, serta penanganan *cold start* Render pada `scripts/warmup.js`.
   - Tunjukkan `TC-HOME-01` (`Pass`) dan bukti kegagalan `HTTP 500` pada `TC-HOME-02`/`TC-HOME-03` (`BUG-01`) melalui tangkapan layar laporan Mochawesome.
3. **Bagian Hidayat — Arsitektur Kode & F2 (2 menit):**
   - Tunjukkan struktur folder, `cypress.config.js`, dan `cypress/support/commands.js` (`checkRoutesNoServerError`).
   - Jalankan demo singkat `npm run test:collections` (atau buka `test:open` pada `02-collections-lookbook.cy.js`) untuk memperlihatkan `TC-COL-01` (`Pass`), `TC-COL-02` (`HTTP 500`), dan `TC-COL-03` (ketiadaan *empty state* serta tautan CTA `#`).
4. **Bagian Muhammad Akbar — Perbandingan *Initial Run* vs *Retest* & F3 (2 menit):**
   - Buka berdampingan `cypress/reports/initial/index.html` dan `cypress/reports/retest/index.html`; jelaskan perbaikan 3 selektor skrip dan mengapa 6 *test case* tetap `Fail` secara objektif.
   - Tunjukkan `TC-CART-01` & `TC-CART-02` (`Pass`) serta 4 pelanggaran validasi keranjang kosong pada `TC-CART-03` (`BUG-03`).
5. **Bagian Tino — F4, Pengelolaan Jira & Penutup (2 menit):**
   - Tunjukkan `TC-AUTH-01` & `TC-AUTH-02` (`Pass`, pengalihan `/admin`, `/profile`, `/favorites`, `/checkout` ke `/login`) serta `TC-AUTH-03` (`Fail` akibat galat *runtime* JS *Alpine.js* pada `/login`, `BUG-02`).
   - Buka papan Kanban Jira `KAN` untuk menampilkan *Epic*, 16 *test case*, 6 *bug*, pembagian *assignee* keempat anggota, dan akhiri dengan keterbatasan pengujian bahwa hasil *pass* belum menjamin aplikasi bebas *bug*.
