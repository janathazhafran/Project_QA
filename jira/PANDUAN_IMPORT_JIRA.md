# Panduan Impor CSV & Tata Kelola Proyek Jira (`KAN`)

Panduan ini menyiapkan impor **31 tiket terstruktur** ke proyek Kanban Jira Cloud tim pada `https://ferventtesting.atlassian.net/jira/software/projects/KAN/list`.

## 1. Persiapan Sebelum Impor

1. Buka proyek `KAN` di Jira Cloud, lalu ubah nama proyek dari `My Team` menjadi **`QA Fervent Apparel`** melalui *Project settings → Details* (opsional namun disarankan agar laporan terlihat rapi).
2. Hapus 3 item bawaan templat (`KAN-1`, `KAN-2`, `KAN-3`).
   > **Catatan Penting Jira Cloud:** Penghapusan `KAN-1` s.d. `KAN-3` **tidak mereset** penghitung kunci. Jira Cloud akan memulai penomoran tiket impor baru dari **`KAN-4`** secara berurutan.
3. Pastikan keempat anggota telah menerima undangan email dan statusnya aktif di proyek `KAN`:
   - `janathazhafran@gmail.com` — Janatha Zhafran Indra Purnama (`pic-janatha`)
   - `hidayatsidqr@gmail.com` — Hidayat Shidiq Rahmadhani (`pic-hidayat`)
   - `akunyangbisadipake1@gmail.com` — Muhammad Akbar Ramadhan (`pic-akbar`)
   - `tinow582@gmail.com` — Tino Widiansyah (`pic-tino`)
4. **Rekomendasi *Board Columns*:** Pada *Board → Configure columns*, tambahkan kolom **`In Review / Retest`** di antara `In Progress` dan `Done` agar riwayat *review* dan *retest* mudah dilihat dosen pada tangkapan layar *Board*.

## 2. Langkah Impor `jira-import-fervent-apparel.csv`

1. Buka menu **Settings (ikon gerigi)** → **System** → **External System Import** → pilih **CSV** *(atau di dalam proyek Kanban: **List** → **... (More)** → **Import work items / issues from CSV**)*.
2. Pilih berkas **`jira-import-fervent-apparel.csv`** (encoding UTF-8, pemisah koma `,`).
3. Pilih proyek tujuan: **`QA Fervent Apparel` (`KAN`)**.
4. Lakukan pemetaan kolom sebagai berikut:

| Kolom pada CSV | Kolom Tujuan di Jira | Catatan Pemetaan |
|---|---|---|
| `Issue Type` | `Issue Type` | Centang **Map field value**: `Epic` → `Epic`, `Task` → `Task`, `Bug` → `Bug` |
| `Issue id` | `Issue Id` | **Wajib dipetakan** agar relasi *Epic → Task/Bug* terbentuk otomatis |
| `Parent` | `Parent` *(atau `Parent Id` / `Epic Link`)* | Menghubungkan setiap `Task` & `Bug` ke `Epic` terkait (`1`–`5`) |
| `Summary` | `Summary` | Judul tiket |
| `Description` | `Description` | Deskripsi lengkap (termasuk hasil aktual *Initial Run* & *Retest*) |
| `Status` | `Status` | `To Do`, `In Progress`, `Done` |
| `Priority` | `Priority` | `Highest`, `High`, `Medium`, `Low` |
| `Assignee` | `Assignee` | Cek apakah email otomatis terpetakan ke akun anggota |
| `Labels` | `Labels` | Berisi penanda tipe (`epic`/`task`/`test-case`/`bug`), fitur, dan PIC (`pic-*`) |

5. Klik **Begin Import** dan tunggu hingga 31 tiket selesai dibuat.
6. **Jika *Assignee* gagal terpetakan otomatis** (umum terjadi bila pengaturan privasi email Atlassian Cloud aktif): gunakan filter `Labels` pada tampilan **List** (`pic-janatha`, `pic-hidayat`, `pic-akbar`, `pic-tino`), lalu tetapkan `Assignee` keempat anggota secara massal/manual.

## 3. Catatan Tipe *Issue* `Test Case`

Secara bawaan, proyek Kanban Jira Cloud menyediakan `Epic`, `Task`, `Story`, `Bug`, dan `Subtask`—tipe **`Test Case`** belum tersedia. Oleh karena itu, 16 tiket *test case* diimpor sebagai **`Task`** dengan label **`test-case`** (serta label `automated` atau `manual`, dan `positif` atau `negatif`). Pendekatan ini tidak memicu galat impor sekaligus memudahkan pemfilteran di *Board*/*List* Jira.

## 4. Ringkasan Distribusi Tiket (31 Tiket)

| Anggota | Label PIC | `Epic` | `Task` Koordinasi | *Test Case* (`Task` berlabel `test-case`) | `Bug` | Total Tiket |
|---|---|---:|---:|---:|---:|---:|
| Janatha Zhafran Indra Purnama | `pic-janatha` | 2 (`EPIC-1`, `EPIC-5`) | 1 | 4 (`TC-HOME-01..04`) | 2 (`BUG-01`, `BUG-04`) | **9** |
| Hidayat Shidiq Rahmadhani | `pic-hidayat` | 1 (`EPIC-2`) | 1 | 4 (`TC-COL-01..04`) | 2 (`BUG-05`, `BUG-06`) | **8** |
| Muhammad Akbar Ramadhan | `pic-akbar` | 1 (`EPIC-3`) | 1 | 4 (`TC-CART-01..04`) | 1 (`BUG-03`) | **7** |
| Tino Widiansyah | `pic-tino` | 1 (`EPIC-4`) | 1 | 4 (`TC-AUTH-01..04`) | 1 (`BUG-02`) | **7** |
| **Total** | | **5** | **4** | **16** | **6** | **31** |

## 5. Daftar *Issue Key* untuk Disinkronkan ke Laporan `.docx`

Setelah impor selesai, catat kunci aktual Jira (`KAN-4` s.d. `KAN-34` apabila hanya `KAN-1..3` yang sebelumnya ada) lalu kirimkan kembali (opsional) jika ingin kunci Jira aktual langsung ditulis ke dalam laporan Word `.docx` pada **Tahap 2**.
