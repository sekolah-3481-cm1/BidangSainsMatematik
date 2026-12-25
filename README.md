# MyBidangScMath

Sistem Fail Panitia **Bidang Sains & Matematik**, SMK Seri Menanti, Muar.
Web app Google Apps Script. Pengguna log masuk dengan **ID DELIMa** (`@moe-dl.edu.my`).

## Peranan

| Peranan | Daftar dalam tab | Akses |
|---|---|---|
| **Admin** | `ADMIN` | Lihat & sunting semua panitia · tambah/edit/padam semua pengguna (Ketua Panitia, Guru, Admin) dan panitia |
| **Ketua Panitia** | `PANITIA` | Lihat & sunting panitia sendiri · tambah/edit/padam **Guru** panitianya sahaja (bukan akaun Ketua Panitia atau Admin) |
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
src/                 kod projek Apps Script
  Code.gs            pelayan: peranan, folder, rekod, pengguna, kemas kini GitHub
  Index.html         antara muka utama
  Lihat.html         halaman eviden (kod QR)
  Logo.html          logo sekolah (data URI)
  appsscript.json    manifest: web app, akses DOMAIN, jalan sebagai pemilik
tools/
  SalinFizik.gs      sekali guna: salin data sistem lama FAIL PANITIA FIZIK (tampal dalam projek LAMA sahaja)
```

## Pemasangan pertama (sekali sahaja)

1. Projek Apps Script: `1zFNKQc-Py5wlt7kEoZr9In7N1BuqW9jHzf_P0FR0FCMd24mq6QOuTMlY` (pemilik: `sekolah-3481-cm1@moe-dl.edu.my`).
2. Tampal fail dalam `src/` ke editor Apps Script (Code, Index, Lihat, Logo, appsscript.json).
3. Jalankan fungsi `setup` sekali dari editor dan benarkan akses.
4. **Deploy › New deployment › Web app** — Execute as: **Me**, Who has access: **Anyone within moe-dl.edu.my**.
5. (Pilihan) Jalankan `kongsiSemuaEviden` supaya guru boleh membuka fail eviden.

## Kemas kini dari GitHub (tanpa clasp, tanpa terminal)

Sistem menarik kod terkini dari folder `src/` repo ini sendiri.

Persediaan sekali (akaun pemilik projek):

1. Buka <https://script.google.com/home/usersettings> dan **hidupkan Google Apps Script API**.
2. Dalam editor Apps Script, jalankan fungsi `kemasKiniDariGitHub` sekali dan klik **Allow**.

Selepas itu, setiap kali kod di GitHub berubah, Admin hanya perlu buka web app ›
**⚙️ Urus Panitia & Pengguna › 🔄 Kemas kini sistem dari GitHub**.
Kod projek diganti, versi baharu dibuat dan deployment web app dikemas kini (URL kekal sama).
Data sheet dan fail Drive tidak terjejas.

## Tetapan dalam `src/Code.gs`

| Pemalar | Maksud |
|---|---|
| `SHEET_ID` | Sheet pengguna & rekod |
| `ROOT_ID` | Folder MyBidangScMath |
| `TAHUN_LALAI` | Tahun dipaparkan apabila sistem dibuka |
| `KONGSI` | Perkongsian fail eviden: `DOMAIN`, `ANYONE` atau `TIADA` |
| `FAILS` | Senarai semak FAIL 3.1.2.1 – 3.1.2.4 |
| `GITHUB_REPO`, `GITHUB_CAWANGAN` | Sumber kod untuk kemas kini dari GitHub |
| `DEPLOYMENT_ID` | Deployment web app yang dikemas kini |
