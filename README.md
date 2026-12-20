# MyBidangScMath

Sistem Fail Panitia **Bidang Sains & Matematik**, SMK Seri Menanti, Muar.
Web app Google Apps Script. Pengguna log masuk dengan **ID DELIMa** (`@moe-dl.edu.my`).

## Peranan

| Peranan | Daftar dalam tab | Akses |
|---|---|---|
| **Admin** | `ADMIN` | Lihat & sunting semua panitia · urus Panitia, Guru, Admin · gambar pengguna |
| **Ketua Panitia** | `PANITIA` | Lihat & sunting panitia sendiri · tambah/edit/padam guru panitia |
| **Guru** | `GURU` | Lihat sahaja panitia bagi subjek sendiri |

Pengguna dan peranan dibaca daripada Google Sheet **Panitia Sains Matematik**
(`1hmnyLIp0FOmYLyVj0SeNKWLpHvmTt36g3E0uwRe-rUw`).

## Ciri utama

- Senarai semak FAIL 3.1.2.1 – 3.1.2.4 (1 / 2 / 3 / TB) dengan pengiraan JUM A, JUM B dan peratus.
- Muat naik eviden (PDF, Word, Excel, PowerPoint, gambar) dan pautan bagi setiap item KANDUNGAN.
- Jana dokumen senarai semak (Google Doc + PDF) dan cetak PDF terus dari pelayar.
- Kod QR bagi setiap item (halaman eviden memerlukan log masuk DELIMa).
- Ringkasan peratus semua panitia mengikut tahun (tahun lalai: **2027**).
- Gambar profil disimpan dalam folder **GAMBAR**.

## Struktur Google Drive

```
MyBidangScMath/
├── Panitia Sains Matematik      (Sheet: ADMIN, PANITIA, GURU, REKOD_FAIL)
├── GAMBAR/                      (gambar profil pengguna)
└── FAIL PANITIA/
    └── TAHUN 2027/
        └── FIZIK/
            ├── FAIL 3.1.2.1/
            ├── FAIL 3.1.2.2/
            ├── FAIL 3.1.2.3/
            └── FAIL 3.1.2.4/
```

## Struktur repo

```
src/                 kod projek Apps Script (dipush oleh clasp)
  Code.gs            pelayan: peranan, folder, rekod, pengguna
  Index.html         antara muka utama
  Lihat.html         halaman eviden (kod QR)
  Logo.html          logo sekolah (data URI)
  appsscript.json    manifest: web app, akses DOMAIN, jalan sebagai pemilik
tools/
  SalinFizik.gs      sekali guna: salin data sistem lama FAIL PANITIA FIZIK (tampal dalam projek LAMA sahaja)
.clasp.json          ID projek Apps Script
.github/workflows/deploy.yml   auto-deploy apabila src/ berubah
```

## Pemasangan pertama (sekali sahaja)

1. Projek Apps Script: `1zFNKQc-Py5wlt7kEoZr9In7N1BuqW9jHzf_P0FR0FCMd24mq6QOuTMlY` (pemilik: `sekolah-3481-cm1@moe-dl.edu.my`).
2. Jalankan fungsi `setup` sekali dari editor dan benarkan akses.
3. **Deploy › New deployment › Web app** — Execute as: **Me**, Who has access: **Anyone within moe-dl.edu.my**.
4. (Pilihan) Jalankan `kongsiSemuaEviden` supaya guru boleh membuka fail eviden.

## Auto-deploy dari GitHub

Setiap push ke `main` yang mengubah `src/` akan menolak kod ke Apps Script dan mengemas kini deployment sedia ada (URL web app kekal sama).

Persediaan sekali:

1. Log masuk sebagai `sekolah-3481-cm1@moe-dl.edu.my`, buka <https://script.google.com/home/usersettings> dan **hidupkan Google Apps Script API**.
2. Di komputer: `npm install -g @google/clasp@2.4.2` kemudian `clasp login` (pilih akaun sekolah-3481-cm1).
3. Salin isi fail `~/.clasprc.json` (Windows: `C:\Users\<nama>\.clasprc.json`).
4. GitHub repo › **Settings › Secrets and variables › Actions › New repository secret**:
   - `CLASPRC_JSON` — isi fail `.clasprc.json`
   - `DEPLOYMENT_ID` — dari Apps Script **Deploy › Manage deployments** (bermula `AKfycb…`)
5. Tab **Actions › Deploy ke Apps Script › Run workflow** untuk ujian pertama.

> `.clasprc.json` mengandungi token log masuk akaun sekolah. Simpan hanya sebagai GitHub Secret — jangan commit ke repo.

## Kemas kini manual (tanpa GitHub Actions)

```bash
clasp push --force
clasp deploy --deploymentId <DEPLOYMENT_ID> --description "kemas kini"
```

Atau tampal fail `src/` ke editor Apps Script, kemudian **Deploy › Manage deployments › ✏️ › New version › Deploy**.

## Tetapan dalam `src/Code.gs`

| Pemalar | Maksud |
|---|---|
| `SHEET_ID` | Sheet pengguna & rekod |
| `ROOT_ID` | Folder MyBidangScMath |
| `TAHUN_LALAI` | Tahun dipaparkan apabila sistem dibuka |
| `KONGSI` | Perkongsian fail eviden: `DOMAIN`, `ANYONE` atau `TIADA` |
| `FAILS` | Senarai semak FAIL 3.1.2.1 – 3.1.2.4 |
