# Proyek Akhir Quality Assurance — Fervent Apparel (Cypress & Jira)

Repositori resmi tugas proyek akhir Mata Kuliah **Quality Assurance** untuk pengujian *automation testing* aplikasi web *e-commerce* **`https://fervent-apparel.onrender.com`** menggunakan **Cypress `16.5.1` (JavaScript)** dan pengelolaan pengujian pada **Jira Cloud Kanban (`KAN`)**.

## Identitas Kelompok

| No | Nama Lengkap | NPM | Peran Koordinasi | Fitur & *Test Case* |
|---:|---|---|---|---|
| 1 | Janatha Zhafran Indra Purnama | `24670114` | PM / QA Lead | F1 (`TC-HOME-01` s.d. `TC-HOME-04`) |
| 2 | Hidayat Shidiq Rahmadhani | `24670116` | Automation Engineer Lead | F2 (`TC-COL-01` s.d. `TC-COL-04`) |
| 3 | Muhammad Akbar Ramadhan | `24670121` | Manual & Bug Analyst Lead | F3 (`TC-CART-01` s.d. `TC-CART-04`) |
| 4 | Tino Widiansyah | `24670132` | Jira & Documentation Coordinator | F4 (`TC-AUTH-01` s.d. `TC-AUTH-04`) |

## Tautan Penting
- **Aplikasi Uji (SUT):** https://fervent-apparel.onrender.com
- **Proyek Jira (`KAN`):** https://ferventtesting.atlassian.net/jira/software/projects/KAN/list
- **Repositori GitHub:** https://github.com/janathazhafran/Project_QA

## Struktur Repositori

```text
Project_QA/
├── PRD.md                                           # Perencanaan induk proyek & matriks tugas
├── cypress-automation/                              # Proyek Cypress JavaScript + README Bahasa Indonesia
│   ├── README.md                                    # Panduan instalasi, perintah, & skenario demo
│   ├── cypress.config.js                            # Konfigurasi baseUrl, timeout, & reporter HTML
│   ├── scripts/                                     # warmup.js (cold start Render) & run-cypress.js
│   └── cypress/
│       ├── e2e/                                     # 4 spec file (12 test case otomatis)
│       ├── fixtures/testData.json                   # Data uji non-destruktif
│       ├── support/                                 # commands.js & e2e.js
│       ├── reports/                                 # Laporan HTML terpisah initial/ & retest/
│       └── screenshots/                             # Tangkapan layar otomatis saat gagal
├── jira/
│   ├── jira-import-fervent-apparel.csv              # 31 tiket siap impor ke Jira Cloud (KAN)
│   └── PANDUAN_IMPORT_JIRA.md                       # Panduan impor & pemetaan kolom Jira
├── bukti_screenshot/
│   ├── DAFTAR_BUKTI_SCREENSHOT.md                   # Pemetaan 20 screenshot (seluruh 20 tertanam di .docx, 0 placeholder)
│   └── *.png                                        # Bukti gambar siap tempel ke laporan Word
├── laporan/
│   └── Laporan_QA_Fervent_Apparel_Cypress_Jira.docx # Laporan final (33 halaman, sampul UPGRIS, 20/20 gambar)
└── presentasi/
    └── Presentasi_QA_Fervent_Apparel_Cypress_Jira.pptx # Slide presentasi 15 halaman (16:9, sampul UPGRIS)
```

## Ringkasan Hasil Pengujian (15 Desember 2026)

| Siklus | Cakupan | `Pass` | `Fail` | `Blocked` | `Not Run` | *Pass Rate* |
|---|---|---:|---:|---:|---:|---:|
| *Initial Run* | 12 otomatis + 4 manual | 4 | 12 | 0 | 0 | `25,0%` |
| *Retest* | 12 otomatis (4 manual tidak diulang) | 6 | 6 | 0 | 4 | `50,0%` *(otomatis)* |
| **Status Akhir Kumulatif** | **16 *test case*** | **6** | **10** | **0** | **0** | **`37,5%`** |

Panduan instalasi dan skenario demo presentasi lengkap tersedia pada [`cypress-automation/README.md`](cypress-automation/README.md).
