/**
 * MyBidangScMath — Sistem Fail Panitia Bidang Sains & Matematik
 * SMK Seri Menanti, Muar
 *
 * LOG MASUK : ID DELIMa (akaun Google @moe-dl.edu.my). Web app dijalankan sebagai pemilik
 *             dan akses "Sesiapa dalam moe-dl.edu.my", jadi e-mel pengguna dikenal pasti automatik.
 *
 * PERANAN (dibaca terus daripada sheet "Panitia Sains Matematik"):
 *   ADMIN          (sheet ADMIN)   : akses penuh semua panitia + tambah/edit/padam semua pengguna
 *   KETUA PANITIA  (sheet PANITIA) : lihat & sunting panitia sendiri sahaja + tambah/edit/padam Guru panitianya
 *   GURU           (sheet GURU)    : lihat sahaja panitia bagi subjek sendiri
 *
 * STRUKTUR FOLDER:
 *   MyBidangScMath / FAIL PANITIA / TAHUN <tahun> / <PANITIA> / FAIL 3.1.2.1 … 3.1.2.4
 *   MyBidangScMath / GAMBAR  (gambar profil pengguna)
 *
 * DATA SENARAI SEMAK disimpan dalam tab REKOD_FAIL (dicipta automatik) dalam sheet yang sama.
 */

const SHEET_ID = '1hmnyLIp0FOmYLyVj0SeNKWLpHvmTt36g3E0uwRe-rUw'; // Panitia Sains Matematik
const ROOT_ID = '1kIxKu5_4RgmTC61SCNuvkKqHZKJITUWT';                // Folder MyBidangScMath
const NAMA_FOLDER_FAIL = 'FAIL PANITIA';
const NAMA_FOLDER_GAMBAR = 'GAMBAR';
const SHEET_REKOD = 'REKOD_FAIL';
const NAMA_SISTEM = 'MyBidangScMath';
const BIDANG = 'BIDANG SAINS DAN MATEMATIK';
const TAHUN_MULA = 2026;
const TAHUN_LALAI = '2027'; // tahun yang dipaparkan apabila sistem dibuka
const ZON = 'Asia/Kuala_Lumpur';
const SEKOLAH = {
  nama: 'SEKOLAH MENENGAH KEBANGSAAN SERI MENANTI',
  alamat: 'KM 21, Parit Kedondong, 84150 Parit Jawa, Muar, Johor.',
  hubungan: 'Tel: 06-9882823   Faks: 069882989   E-mel: jea5021@moe.edu.my'
};

// Perkongsian fail eviden: 'DOMAIN' = sesiapa dalam DELIMa yang ada pautan boleh lihat,
// 'ANYONE' = sesiapa yang ada pautan, 'TIADA' = tidak diubah.
const KONGSI = 'DOMAIN';

// Kemas kini sistem dari GitHub (repo awam). Fail dalam folder src/ menggantikan kod projek ini.
const GITHUB_REPO = 'sekolah-3481-cm1/BidangSainsMatematik';
const GITHUB_CAWANGAN = 'main';
const FAIL_GITHUB = ['Code.gs', 'Index.html', 'Lihat.html', 'Logo.html', 'appsscript.json'];
const DEPLOYMENT_ID = 'AKfycbzhHIo7rVn0tYCMicKPiRJ9iixnwAqUCskotBGab_tZxWN7t1caeEglU6DcrKoWTTQq';
const SAIZ_MAKS_MB = 20;
const JENIS_DIBENARKAN = /\.(pdf|doc|docx|xls|xlsx|ppt|pptx|jpg|jpeg|png)$/i;
const JENIS_GAMBAR = /\.(jpg|jpeg|png)$/i;

// Senarai semak FAIL PANITIA (sama bagi semua panitia).
const FAILS = [
  {
    kod: '3.1.2.1',
    tajuk: 'PELAKSANAAN MATA PELAJARAN DIURUS SECARA PROFESIONAL DAN TERANCANG',
    bahagian: [
      { nama: 'MAKLUMAT', item: [
        'CARTA ORGANISASI PANITIA', 'DATA PERIBADI GURU', 'JADUAL WAKTU MENGAJAR GURU',
        'SURAT PENUBUHAN PANITIA MATA PELAJARAN', 'SURAT PERLANTIKAN KETUA PANITIA',
        'SURAT PANGGILAN MESYUARAT', 'MINIT MESYUARAT 1, 2, 3', 'MAKLUM BALAS MESYUARAT'] },
      { nama: 'ANALISIS DATA PENGURUSAN DAN KEMENJADIAN MURID DALAM AKADEMIK', item: [
        'ANALISIS DATA MURID (PSIKOMETRIK/IKP)', 'HEADCOUNT',
        'ANALISA PEPERIKSAAN PERTENGAHAN TAHUN (UPSA)', 'ANALISA PEPERIKSAAN AKHIR TAHUN (UASA)',
        'ANALISA PEPERIKSAAN PERCUBAAN', 'ANALISA SPM', 'ANALISIS PBD'] },
      { nama: 'RUJUKAN KURIKULUM', item: [
        'DOKUMEN STANDARD KURIKULUM PENTAKSIRAN', 'DOKUMEN PENJAJARAN KURIKULUM (DPK)',
        'SPI BIL 6 2019: PELAKSANAAN KSSM (MEN ATAS) DAN PELAKSANAAN PAKEJ MATA PELAJARAN MULAI TAHUN 2020',
        'SPI BIL 12 2004: GARIS PANDUAN KERJA RUMAH MURID'] },
      { nama: 'RANCANGAN PELAJARAN TAHUNAN', item: [
        'JADUAL PENYEDIAAN RPT', 'RPT', 'PENGESANAN SUKATAN'] },
      { nama: 'MENYELARAS PENTAKSIRAN', item: [
        'JADUAL PENGGUBAL SOALAN', 'JADUAL PENTAKSIRAN', 'LAPORAN TAKLIMAT PENTAKSIRAN BILIK DARJAH (PBD)'] },
      { nama: 'MENYELARAS TUGASAN MURID', item: [
        'JADUAL PEMERIKSAAN BUKU RAMPAIAN', 'LAPORAN PEMERIKSAAN BUKU RAMPAIAN / BUKU / KERJA / BUKU NOTA'] },
      { nama: 'MENGANALISIS DATA DAN MAKLUMAT PENTAKSIRAN', item: [
        'ANALISIS ITEM', 'LAPORAN DIALOG PRESTASI', 'LAPORAN PBD'] }
    ]
  },
  {
    kod: '3.1.2.2',
    tajuk: 'PROGRAM PENINGKATAN KUALITI PENGAJARAN GURU DIURUS SECARA TERANCANG',
    bahagian: [{ nama: '', item: [
      'PELAN STRATEGIK/TAKTIKAL/OPERASI', 'TAKWIM LDP/PLC', 'KERTAS KERJA', 'LAPORAN PROGRAM',
      'LAPORAN KOMPETENSI GURU: HRMIS', 'PENCERAPAN PDPC (FAIL RUJUK PKP/GKMP)',
      'ANALISIS PENCERAPAN (FAIL RUJUK PKP/GKMP)', 'COACHING MENTORING (FAIL RUJUK PKP/GKMP)'] }]
  },
  {
    kod: '3.1.2.3',
    tajuk: 'PROGRAM PENINGKATAN PENCAPAIAN MURID DIURUS SECARA PROFESIONAL DAN TERANCANG',
    bahagian: [{ nama: '', item: [
      'PELAN STRATEGIK/TAKTIKAL/OPERASI', 'KERTAS KERJA', 'LAPORAN PROGRAM KELAS INTERVENSI/LINUS/PEMULIHAN',
      'LAPORAN PROGRAM KEM MOTIVASI AKADEMIK', 'LAPORAN PROGRAM BIMBINGAN AKADEMIK',
      'LAPORAN HARI PEMUAFAKATAN PERINGKAT SEKOLAH', 'JADUAL KELAS TAMBAHAN/INTENSIF/INTERVENSI',
      'PELAN INTERVENSI MURID YANG MENCAPAI TP1 DAN TP2'] }]
  },
  {
    kod: '3.1.2.4',
    tajuk: 'BANTUAN GERAN PERKAPITA MATA PELAJARAN DIMANFAATKAN SECARA SISTEMATIK DAN TERANCANG',
    bahagian: [{ nama: '', item: [
      'MESYUARAT KEWANGAN', 'AGIHAN GERAN KEPADA SETIAP PANITIA', 'ANGGARAN BELANJA MENGURUS',
      'KERTAS KERJA', 'NOTA MINTA, BAUCER PEMBAYARAN DAN PESANAN SEKOLAH', 'REKOD PENERIMAAN',
      'REKOD PINJAMAN DAN PEMULANGAN'] }]
  }
];

/* =====================================================================
 *  WEB APP
 * ===================================================================== */

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.fail && p.item !== undefined && p.p && p.t) return halamanItem_(p.t, p.p, p.fail, Number(p.item));
  const t = HtmlService.createTemplateFromFile('Index');
  t.logo = logo_();
  return t.evaluate()
    .setTitle(NAMA_SISTEM + ' · Fail Panitia Sains & Matematik')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** Halaman eviden satu item (dibuka melalui kod QR). Perlu log masuk DELIMa dan akses panitia. */
function halamanItem_(tahun, panitia, kod, item) {
  const t = HtmlService.createTemplateFromFile('Lihat');
  t.ralat = ''; t.tahun = String(tahun); t.panitia = nm_(panitia); t.kod = kod;
  t.tajuk = ''; t.bil = ''; t.nama = ''; t.status = ''; t.statusKod = ''; t.fail = []; t.pautan = [];
  try {
    const d = getFail(tahun, panitia, kod);
    if (!(item >= 0 && item < d.items.length)) throw new Error('Item tidak wujud.');
    const v = d.markah[item];
    t.tajuk = d.tajuk; t.bil = item + 1; t.nama = d.items[item];
    t.status = v === 3 ? 'Lengkap' : v === 2 ? 'Ada tetapi tidak lengkap' : v === 1 ? 'Tiada' : v === 'TB' ? 'Tidak berkaitan' : 'Belum ditanda';
    t.statusKod = String(v);
    t.fail = d.fail.filter(x => x.item === item);
    t.pautan = d.pautan[item] || [];
  } catch (err) {
    t.ralat = err.message;
  }
  t.logo = logo_(); t.sekolah = SEKOLAH.nama; t.sistem = NAMA_SISTEM; t.appUrl = ScriptApp.getService().getUrl();
  return t.evaluate().setTitle('Eviden FAIL ' + kod + ' — ' + t.panitia)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** Jalankan SEKALI dari editor: cipta folder FAIL PANITIA/TAHUN <tahun>/<panitia>/FAIL 3.1.2.x, folder GAMBAR dan tab REKOD_FAIL. */
function setup() {
  const tahun = TAHUN_LALAI;
  shRekod_();
  folderUtama_(NAMA_FOLDER_GAMBAR, true);
  senaraiPanitia_(pengguna_(true)).forEach(p => {
    const ff = folderFail_(tahun, p, true);
    Logger.log(tahun + ' / ' + p + ' -> ' + DriveApp.getFolderById(ff.panitia).getUrl());
  });
}

/* =====================================================================
 *  PENGGUNA & PERANAN
 * ===================================================================== */

function nm_(x) { return String(x == null ? '' : x).replace(/\s+/g, ' ').trim().toUpperCase(); }
function em_(x) { return String(x == null ? '' : x).trim().toLowerCase(); }
function emel_() { return em_(Session.getActiveUser().getEmail()); }
function ss_() { return SpreadsheetApp.openById(SHEET_ID); }
function unik_(a) { return a.filter((x, i) => x && a.indexOf(x) === i); }
function subjekGuru_(s) { return String(s || '').split(/[,;]+/).map(nm_).filter(Boolean); }

function bacaJadual_(nama) {
  const sh = ss_().getSheetByName(nama);
  if (!sh) return [];
  const v = sh.getDataRange().getValues();
  if (v.length < 2) return [];
  const h = v[0].map(nm_);
  return v.slice(1).map((r, i) => {
    const o = { _baris: i + 2 };
    h.forEach((k, j) => { if (k) o[k] = r[j]; });
    return o;
  }).filter(o => Object.keys(o).some(k => k !== '_baris' && String(o[k]).trim()));
}

/** Data semua pengguna daripada tab ADMIN, PANITIA, GURU (cache 2 minit). */
function pengguna_(segar) {
  const c = CacheService.getScriptCache();
  if (!segar) { const s = c.get('pengguna'); if (s) return JSON.parse(s); }
  const d = {
    admin: bacaJadual_('ADMIN').map(o => ({ id: nm_(o.ID), nama: nm_(o.NAMA), jawatan: nm_(o.JAWATAN), email: em_(o.EMAIL), gambar: String(o.GAMBAR || ''), baris: o._baris })),
    panitia: bacaJadual_('PANITIA').map(o => ({ id: nm_(o.ID), nama: nm_(o['KETUA PANITIA']), panitia: nm_(o.PANITIA), email: em_(o.EMAIL), gambar: String(o.GAMBAR || ''), baris: o._baris })),
    guru: bacaJadual_('GURU').map(o => ({ id: nm_(o.ID), nama: nm_(o.NAMA), subjek: subjekGuru_(o.SUBJEK), jawatan: nm_(o.JAWATAN), email: em_(o.EMAIL), gambar: String(o.GAMBAR || ''), baris: o._baris }))
  };
  try { c.put('pengguna', JSON.stringify(d), 120); } catch (e) {}
  return d;
}

/** Peranan lebih tinggi daripada Guru bagi satu e-mel: 'ADMIN', 'KETUA PANITIA' atau ''. */
function perananTinggi_(d, email) {
  email = em_(email);
  if (!email) return '';
  if (d.admin.some(x => x.email === email)) return 'ADMIN';
  return d.panitia.some(x => x.email === email) ? 'KETUA PANITIA' : '';
}
/** Ketua Panitia hanya boleh mengurus akaun Guru. Akaun Admin dan Ketua Panitia diurus oleh Admin. */
function pastikanAkaunGuru_(d, email) {
  const t = perananTinggi_(d, email);
  if (t) throw new Error(em_(email) + ' ialah akaun ' + t + '. Ketua Panitia hanya boleh mengurus akaun Guru; sila hubungi Admin.');
}

function senaraiPanitia_(d) { return unik_(d.panitia.map(x => x.panitia)); }

function profil_() {
  const email = emel_();
  const d = pengguna_();
  const semua = senaraiPanitia_(d);
  const adm = email ? d.admin.filter(x => x.email === email)[0] : null;
  const kp = email ? d.panitia.filter(x => x.email === email) : [];
  const gr = email ? d.guru.filter(x => x.email === email) : [];
  const sunting = adm ? semua.slice() : unik_(kp.map(x => x.panitia));
  let lihat = adm ? semua.slice() : unik_(sunting.concat(gr.reduce((a, g) => a.concat(g.subjek), [])));
  lihat = semua.filter(p => lihat.indexOf(p) >= 0);
  const peranan = adm ? 'ADMIN' : kp.length ? 'KETUA PANITIA' : (gr.length && lihat.length) ? 'GURU' : 'TIADA';
  const rek = adm || kp[0] || gr[0] || null;
  return {
    email: email, nama: rek ? rek.nama : '', peranan: peranan, jawatan: adm ? adm.jawatan : (kp.length ? 'KETUA PANITIA' : (gr[0] ? gr[0].jawatan : '')),
    gambar: urlGambar_(rek && rek.gambar), admin: !!adm, lihat: lihat, sunting: sunting
  };
}

function pastikanLihat_(p) {
  const pr = profil_();
  if (pr.lihat.indexOf(nm_(p)) < 0) throw new Error('Anda tiada akses kepada Panitia ' + nm_(p) + '.');
  return pr;
}
function pastikanSunting_(p) {
  const pr = profil_();
  if (pr.sunting.indexOf(nm_(p)) < 0) throw new Error('Akses lihat sahaja bagi Panitia ' + nm_(p) + '. Hanya Ketua Panitia dan Admin boleh menyunting.');
  return pr;
}
function pastikanAdmin_() {
  const pr = profil_();
  if (!pr.admin) throw new Error('Menu ini untuk Admin sahaja.');
  return pr;
}

function urlGambar_(v) {
  v = String(v || '').trim();
  if (!v) return '';
  const m = v.match(/(?:[?&]id=|\/d\/)([-\w]{20,})/) || v.match(/^([-\w]{20,})$/);
  if (m) return 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w200';
  return /^https?:\/\//i.test(v) ? v : '';
}

/* =====================================================================
 *  DATA UNTUK ANTARA MUKA
 * ===================================================================== */

/** Logo sekolah (data URI dalam fail Logo.html). */
function logo_() {
  try { return HtmlService.createHtmlOutputFromFile('Logo').getContent().trim(); } catch (e) { return ''; }
}

function tahunSemasa_() { return Utilities.formatDate(new Date(), ZON, 'yyyy'); }
function senaraiTahun_() {
  const akhir = Math.max(Number(tahunSemasa_()) + 1, Number(TAHUN_LALAI)), a = [];
  for (let y = Math.min(TAHUN_MULA, akhir); y <= akhir; y++) a.push(String(y));
  return a;
}
function sahTahun_(t) {
  t = String(t || '').trim();
  if (senaraiTahun_().indexOf(t) < 0) throw new Error('Tahun tidak sah: ' + t);
  return t;
}

/** Dipanggil pertama kali oleh antara muka: siapa pengguna dan apa aksesnya. */
function getProfil() {
  const pr = profil_();
  pr.sistem = NAMA_SISTEM; pr.bidang = BIDANG; pr.sekolah = SEKOLAH.nama; pr.alamat = SEKOLAH.alamat;
  pr.tahunList = senaraiTahun_(); pr.tahunSemasa = TAHUN_LALAI;
  pr.appUrl = ScriptApp.getService().getUrl();
  pr.saizMaksMB = SAIZ_MAKS_MB;
  return pr;
}

/** Ringkasan peratus setiap panitia (yang boleh dilihat) bagi satu tahun. */
function getRingkasan(tahun) {
  tahun = sahTahun_(tahun);
  const pr = profil_();
  const d = pengguna_();
  const rekod = semuaRekod_().filter(r => r.tahun === tahun);
  return pr.lihat.map(p => {
    const kp = d.panitia.filter(x => x.panitia === p)[0] || {};
    let jumB = 0, maks = 0, kosong = 0;
    const fails = FAILS.map(f => {
      const r = rekod.filter(x => x.panitia === p && x.kod === f.kod)[0];
      const k = kira_(markahDari_(f, r));
      jumB += k.jumB; maks += k.maks; kosong += k.kosong;
      return { kod: f.kod, peratus: k.peratus, peratusTeks: k.peratusTeks, kosong: k.kosong };
    });
    const pct = maks ? jumB / maks * 100 : 0;
    return {
      panitia: p, ketua: kp.nama || '-', gambar: urlGambar_(kp.gambar), bolehSunting: pr.sunting.indexOf(p) >= 0,
      bilGuru: d.guru.filter(g => g.subjek.indexOf(p) >= 0).length,
      fails: fails, peratus: pct, peratusTeks: pct.toFixed(2) + '%', kosong: kosong
    };
  });
}

/** Semua data satu panitia bagi satu tahun. */
function getPanitia(tahun, panitia) {
  tahun = sahTahun_(tahun); panitia = nm_(panitia);
  const pr = pastikanLihat_(panitia);
  const d = pengguna_();
  const kp = d.panitia.filter(x => x.panitia === panitia)[0] || {};
  const ff = folderFail_(tahun, panitia, false);
  const rekod = semuaRekod_().filter(r => r.tahun === tahun && r.panitia === panitia);
  const boleh = pr.sunting.indexOf(panitia) >= 0;
  return {
    tahun: tahun, panitia: panitia, bolehSunting: boleh,
    ketua: { nama: kp.nama || '-', gambar: urlGambar_(kp.gambar), email: kp.email || '' },
    guru: d.guru.filter(g => g.subjek.indexOf(panitia) >= 0).map(g => ({ nama: g.nama, jawatan: g.jawatan, gambar: urlGambar_(g.gambar) })),
    folderUrl: (boleh && ff) ? DriveApp.getFolderById(ff.panitia).getUrl() : '',
    fails: FAILS.map(f => dataFail_(tahun, panitia, f, ff ? ff.fail[f.kod] : null, rekod.filter(r => r.kod === f.kod)[0], boleh))
  };
}

function getFail(tahun, panitia, kod) {
  tahun = sahTahun_(tahun); panitia = nm_(panitia);
  const pr = pastikanLihat_(panitia);
  const f = cariFail_(kod);
  const ff = folderFail_(tahun, panitia, false);
  return dataFail_(tahun, panitia, f, ff ? ff.fail[kod] : null, rekod_(tahun, panitia, kod), pr.sunting.indexOf(panitia) >= 0);
}

/* =====================================================================
 *  TINDAKAN SUNTING (Ketua Panitia & Admin)
 * ===================================================================== */

function simpanMarkah(tahun, panitia, kod, markah) {
  tahun = sahTahun_(tahun); panitia = nm_(panitia);
  pastikanSunting_(panitia);
  const f = cariFail_(kod);
  const n = senaraiItem_(f).length;
  if (!Array.isArray(markah) || markah.length !== n) throw new Error('Data senarai semak tidak lengkap.');
  const bersih = markah.map(v => (v === 1 || v === 2 || v === 3 || v === 'TB') ? v : (v == '1' || v == '2' || v == '3') ? Number(v) : '');
  ubahRekod_(tahun, panitia, kod, r => { r.markah = bersih; r.oleh = emel_(); r.pada = sekarang_(); });
  return getFail(tahun, panitia, kod);
}

function padankanFail(tahun, panitia, kod, fileId, item) {
  tahun = sahTahun_(tahun); panitia = nm_(panitia);
  pastikanSunting_(panitia);
  const n = senaraiItem_(cariFail_(kod)).length;
  item = Number(item);
  if (!(item >= -1 && item < n)) throw new Error('Item tidak sah.');
  ubahRekod_(tahun, panitia, kod, r => { if (item < 0) delete r.peta[fileId]; else r.peta[fileId] = item; });
  return getFail(tahun, panitia, kod);
}

function muatNaikFail(tahun, panitia, kod, item, nama, mime, base64) {
  tahun = sahTahun_(tahun); panitia = nm_(panitia);
  pastikanSunting_(panitia);
  const f = cariFail_(kod);
  item = Number(item);
  if (!(item >= 0 && item < senaraiItem_(f).length)) throw new Error('Item tidak sah.');
  nama = String(nama || '').trim();
  if (!JENIS_DIBENARKAN.test(nama)) throw new Error('Jenis fail tidak dibenarkan. Guna PDF, Word, Excel, PowerPoint atau gambar (jpg/jpeg/png).');
  const bytes = Utilities.base64Decode(base64);
  if (bytes.length > SAIZ_MAKS_MB * 1024 * 1024) throw new Error('Saiz fail melebihi ' + SAIZ_MAKS_MB + ' MB.');
  const ff = folderFail_(tahun, panitia, true);
  const file = DriveApp.getFolderById(ff.fail[kod]).createFile(Utilities.newBlob(bytes, mime || 'application/octet-stream', nama));
  file.setDescription(panitia + ' ' + tahun + ' | FAIL ' + kod + ' | Item ' + (item + 1) + ': ' + senaraiItem_(f)[item] +
    ' | Dimuat naik oleh ' + (emel_() || '-') + ' pada ' + sekarang_());
  kongsi_(file);
  ubahRekod_(tahun, panitia, kod, r => { r.peta[file.getId()] = item; });
  return getFail(tahun, panitia, kod);
}

function tambahPautan(tahun, panitia, kod, item, tajuk, url) {
  tahun = sahTahun_(tahun); panitia = nm_(panitia);
  pastikanSunting_(panitia);
  const n = senaraiItem_(cariFail_(kod)).length;
  item = Number(item);
  if (!(item >= 0 && item < n)) throw new Error('Item tidak sah.');
  url = String(url || '').trim();
  if (!/^https?:\/\/\S+$/i.test(url)) throw new Error('Pautan mesti bermula dengan http:// atau https://');
  tajuk = String(tajuk || '').trim() || url;
  ubahRekod_(tahun, panitia, kod, r => {
    while (r.pautan.length < n) r.pautan.push([]);
    r.pautan[item].push({ id: Utilities.getUuid().slice(0, 8), tajuk: tajuk.slice(0, 150), url: url.slice(0, 1500), oleh: emel_(), pada: sekarang_() });
  });
  return getFail(tahun, panitia, kod);
}

function buangPautan(tahun, panitia, kod, item, id) {
  tahun = sahTahun_(tahun); panitia = nm_(panitia);
  pastikanSunting_(panitia);
  cariFail_(kod);
  item = Number(item);
  ubahRekod_(tahun, panitia, kod, r => { if (r.pautan[item]) r.pautan[item] = r.pautan[item].filter(x => x.id !== id); });
  return getFail(tahun, panitia, kod);
}

/** Padam fail dipilih: ke Trash Google Drive (boleh dipulihkan 30 hari). Hanya fail dalam folder FAIL ini. */
function padamFail(tahun, panitia, kod, ids) {
  tahun = sahTahun_(tahun); panitia = nm_(panitia);
  pastikanSunting_(panitia);
  cariFail_(kod);
  if (!Array.isArray(ids) || !ids.length) throw new Error('Tiada fail dipilih.');
  const ff = folderFail_(tahun, panitia, false);
  const folderId = ff && ff.fail[kod];
  const berjaya = [], gagal = [];
  ids.forEach(id => {
    try {
      if (!folderId) throw new Error('Tiada folder');
      let el;
      try { el = DriveApp.getFileById(id); } catch (e) { el = DriveApp.getFolderById(id); }
      let dalam = false;
      const p = el.getParents();
      while (p.hasNext()) if (p.next().getId() === folderId) dalam = true;
      if (!dalam) throw new Error('Bukan dalam folder FAIL ' + kod);
      el.setTrashed(true);
      berjaya.push(id);
    } catch (e) { gagal.push(id); }
  });
  ubahRekod_(tahun, panitia, kod, r => { berjaya.forEach(id => delete r.peta[id]); });
  const d = getFail(tahun, panitia, kod);
  d.dipadam = berjaya.length; d.gagalPadam = gagal.length;
  return d;
}

/* =====================================================================
 *  JANA DOKUMEN SENARAI SEMAK (Google Doc + PDF)
 * ===================================================================== */

function janaSenaraiSemak(tahun, panitia, kod) {
  tahun = sahTahun_(tahun); panitia = nm_(panitia);
  pastikanSunting_(panitia);
  const f = cariFail_(kod);
  const ff = folderFail_(tahun, panitia, true);
  const folder = DriveApp.getFolderById(ff.fail[kod]);
  const markah = markahDari_(f, rekod_(tahun, panitia, kod));
  const r = kira_(markah);
  const kp = pengguna_().panitia.filter(x => x.panitia === panitia)[0] || {};
  const nama = 'SENARAI SEMAK FAIL ' + kod + ' ' + panitia + ' ' + tahun;
  const A = DocumentApp.Attribute, H = DocumentApp.HorizontalAlignment;

  const doc = DocumentApp.create(nama);
  const fileDoc = DriveApp.getFileById(doc.getId());
  try {
    const body = doc.getBody();
    body.setMarginTop(36).setMarginBottom(36).setMarginLeft(50).setMarginRight(50);
    const asas = {}; asas[A.FONT_FAMILY] = 'Arial'; asas[A.FONT_SIZE] = 10;
    body.setAttributes(asas);

    const p0 = body.getParagraphs()[0];
    p0.setText(SEKOLAH.nama);
    gaya_(p0, { b: true, s: 13, al: H.CENTER });
    gaya_(body.appendParagraph(SEKOLAH.alamat), { b: false, s: 10, al: H.CENTER });
    gaya_(body.appendParagraph(SEKOLAH.hubungan), { b: false, s: 8, al: H.CENTER });
    body.appendHorizontalRule();
    gaya_(body.appendParagraph('SENARAI SEMAK FAIL PANITIA ' + tahun), { b: true, s: 11, al: H.LEFT });
    gaya_(body.appendParagraph('PANITIA : ' + panitia), { b: true, s: 11 });
    gaya_(body.appendParagraph('FAIL ' + kod + '    ' + f.tajuk).setSpacingBefore(6), { b: true, s: 10 });
    gaya_(body.appendParagraph('SILA TANDAKAN DI RUANGAN PENCAPAIAN:  1 - TIADA   2 - ADA TETAPI TIDAK LENGKAP   3 - LENGKAP   TB - TIDAK BERKAITAN')
      .setSpacingBefore(6).setSpacingAfter(6), { b: false, s: 8 });

    const baris = [['BIL', 'KANDUNGAN', '1', '2', '3']];
    const jenis = ['kepala'];
    let i = 0;
    f.bahagian.forEach((b, bi) => {
      if (b.nama) { baris.push([(bi + 1) + '.', b.nama, '', '', '']); jenis.push('bahagian'); }
      b.item.forEach((nmItem, j) => {
        const v = markah[i];
        baris.push([b.nama ? '' : String(j + 1), nmItem, v === 1 ? '/' : '', v === 2 ? '/' : '', v === 3 ? '/' : (v === 'TB' ? 'TB' : '')]);
        jenis.push('item');
        i++;
      });
    });
    baris.push(['', 'JUM A', String(r.c1), String(r.c2), String(r.c3)]); jenis.push('jum');
    baris.push(['', 'JUM A x 1  /  JUM A x 2  /  JUM A x 3', String(r.c1), String(r.c2 * 2), String(r.c3 * 3)]); jenis.push('jum');
    baris.push(['', 'JUM B', '', '', String(r.jumB)]); jenis.push('jum');
    baris.push(['', 'PERATUS = JUM B/' + r.maks + ' X 100', '', '', r.peratusTeks]); jenis.push('jum');

    const t = body.appendTable(baris);
    t.setBorderWidth(0.75);
    const lebar = [32, 330, 38, 38, 38];
    for (let x = 0; x < t.getNumRows(); x++) {
      const row = t.getRow(x);
      for (let y = 0; y < 5; y++) {
        const c = row.getCell(y);
        c.setWidth(lebar[y]).setPaddingTop(2).setPaddingBottom(2);
        gaya_(c.getChild(0).asParagraph(), { b: jenis[x] !== 'item', s: 9, al: (y === 1 && jenis[x] !== 'kepala') ? H.LEFT : H.CENTER });
        if (jenis[x] === 'kepala' || jenis[x] === 'bahagian') c.setBackgroundColor('#E8EEF7');
      }
    }

    body.appendParagraph('').setSpacingAfter(12);
    const garis = n => '\n\n____________________\n(' + (n || '                              ') + ')';
    const tt = body.appendTable([
      ['*Semakan 1: Ketua Panitia', '*Semakan 2: GKMP', '*Semakan 3: GPK 1 / Pengetua'],
      [garis(kp.nama), garis(), garis()]
    ]);
    tt.setBorderWidth(0);
    for (let x = 0; x < 2; x++) for (let y = 0; y < 3; y++) gaya_(tt.getCell(x, y).getChild(0).asParagraph(), { b: false, s: 8, i: x === 0 });
    gaya_(body.appendParagraph('Dijana oleh ' + NAMA_SISTEM + ' pada ' + sekarang_()), { b: false, s: 7, c: '#888888' });
    doc.saveAndClose();
  } catch (e) {
    fileDoc.setTrashed(true);
    throw e;
  }

  [nama, nama + '.pdf'].forEach(n => {
    const it = folder.getFilesByName(n);
    while (it.hasNext()) it.next().setTrashed(true);
  });
  fileDoc.moveTo(folder);
  const pdf = folder.createFile(fileDoc.getAs(MimeType.PDF)).setName(nama + '.pdf');
  kongsi_(fileDoc); kongsi_(pdf);
  return { docUrl: fileDoc.getUrl(), pdfUrl: pdf.getUrl(), fail: getFail(tahun, panitia, kod) };
}

function gaya_(el, o) {
  const A = DocumentApp.Attribute, a = {};
  if ('b' in o) a[A.BOLD] = o.b;
  if ('i' in o) a[A.ITALIC] = o.i;
  if (o.s) a[A.FONT_SIZE] = o.s;
  if (o.c) a[A.FOREGROUND_COLOR] = o.c;
  if (o.al) a[A.HORIZONTAL_ALIGNMENT] = o.al;
  el.setAttributes(a);
  return el;
}

/* =====================================================================
 *  MENU ADMIN: PENGGUNA
 * ===================================================================== */

function getPengguna() {
  pastikanAdmin_();
  const d = pengguna_(true);
  const map = x => Object.assign({}, x, { gambarUrl: urlGambar_(x.gambar) });
  const fp = folderUtama_(NAMA_FOLDER_FAIL, true), fg = folderUtama_(NAMA_FOLDER_GAMBAR, true);
  return {
    admin: d.admin.map(map), panitia: d.panitia.map(map), guru: d.guru.map(map),
    sheetUrl: ss_().getUrl(), folderFailUrl: fp.getUrl(), folderGambarUrl: fg.getUrl(), rootUrl: DriveApp.getFolderById(ROOT_ID).getUrl()
  };
}

/**
 * Muat naik gambar profil ke folder GAMBAR (MyBidangScMath / GAMBAR).
 * Siapa boleh: Admin (semua), Ketua Panitia (guru panitianya), setiap pengguna (gambar sendiri).
 * Nama fail: "<ID> - <NAMA>.<jpg|png>". Gambar lama dalam folder GAMBAR dibuang ke Trash.
 * Pautan gambar ditulis ke lajur GAMBAR. Pulangkan {gambarUrl}.
 */
function muatNaikGambar(jenis, baris, nama, mime, base64) {
  const tab = { admin: 'ADMIN', panitia: 'PANITIA', guru: 'GURU' }[jenis];
  if (!tab) throw new Error('Jenis pengguna tidak sah.');
  const sh = ss_().getSheetByName(tab);
  baris = Number(baris);
  if (!sh || !(baris >= 2 && baris <= sh.getLastRow())) throw new Error('Baris pengguna tidak sah. Sila muat semula.');
  const kepala = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(nm_);
  const r = sh.getRange(baris, 1, 1, kepala.length).getValues()[0];
  const pr = profil_();
  const sendiri = em_(r[kepala.indexOf('EMAIL')]) === pr.email && !!pr.email;
  const kpGuru = jenis === 'guru' && subjekGuru_(r[kepala.indexOf('SUBJEK')]).some(x => pr.sunting.indexOf(x) >= 0) &&
    !perananTinggi_(pengguna_(true), r[kepala.indexOf('EMAIL')]);
  if (!pr.admin && !sendiri && !kpGuru) throw new Error('Anda tiada akses untuk menukar gambar pengguna ini.');
  const file = simpanGambar_(r[kepala.indexOf('ID')], r[kepala.indexOf(jenis === 'panitia' ? 'KETUA PANITIA' : 'NAMA')], nama, mime, base64);
  tulisGambar_(sh, baris, kepala, file);
  CacheService.getScriptCache().remove('pengguna');
  return { gambarUrl: urlGambar_(file.getUrl()) };
}

/** Pengguna menukar gambar sendiri: dikemas kini dalam semua tab (ADMIN, PANITIA, GURU) yang ada e-melnya. */
function muatNaikGambarSaya(nama, mime, base64) {
  const pr = profil_();
  if (pr.peranan === 'TIADA') throw new Error('Akaun tidak berdaftar.');
  let file = null;
  ['ADMIN', 'PANITIA', 'GURU'].forEach(tab => {
    const sh = ss_().getSheetByName(tab);
    if (!sh || sh.getLastRow() < 2) return;
    const v = sh.getDataRange().getValues();
    const kepala = v[0].map(nm_);
    v.forEach((r, i) => {
      if (i === 0 || em_(r[kepala.indexOf('EMAIL')]) !== pr.email) return;
      if (!file) file = simpanGambar_(r[kepala.indexOf('ID')], pr.nama, nama, mime, base64);
      tulisGambar_(sh, i + 1, kepala, file);
    });
  });
  if (!file) throw new Error('Rekod anda tidak dijumpai dalam sheet.');
  CacheService.getScriptCache().remove('pengguna');
  return { gambarUrl: urlGambar_(file.getUrl()) };
}

function simpanGambar_(id, namaOrang, nama, mime, base64) {
  nama = String(nama || '').trim();
  const ext = (nama.match(JENIS_GAMBAR) || [])[1];
  if (!ext) throw new Error('Gambar mesti jpg, jpeg atau png.');
  const bytes = Utilities.base64Decode(base64);
  if (bytes.length > 5 * 1024 * 1024) throw new Error('Saiz gambar melebihi 5 MB.');
  const fg = folderUtama_(NAMA_FOLDER_GAMBAR, true);
  const namaFail = (nm_(id) || 'PENGGUNA') + ' - ' + (nm_(namaOrang) || 'TANPA NAMA') + '.' + ext.toLowerCase();
  const file = fg.createFile(Utilities.newBlob(bytes, mime || 'image/jpeg', namaFail));
  file.setDescription('Gambar profil ' + NAMA_SISTEM + ' · dimuat naik oleh ' + (emel_() || '-') + ' pada ' + sekarang_());
  kongsi_(file);
  return file;
}

/** Tulis pautan gambar baharu ke lajur GAMBAR; gambar lama (jika dalam folder GAMBAR) dibuang ke Trash. */
function tulisGambar_(sh, baris, kepala, file) {
  let kol = kepala.indexOf('GAMBAR') + 1;
  if (!kol) { kol = kepala.length + 1; sh.getRange(1, kol).setValue('GAMBAR'); kepala.push('GAMBAR'); }
  const lama = String(sh.getRange(baris, kol).getValue() || '');
  const m = lama.match(/(?:[?&]id=|\/d\/)([-\w]{20,})/);
  if (m && m[1] !== file.getId()) {
    try {
      const f = DriveApp.getFileById(m[1]);
      const fg = folderUtama_(NAMA_FOLDER_GAMBAR, false);
      const p = f.getParents();
      while (p.hasNext()) if (fg && p.next().getId() === fg.getId()) { f.setTrashed(true); break; }
    } catch (e) {}
  }
  sh.getRange(baris, kol).setValue(file.getUrl());
}

function muatSemulaPengguna() {
  pastikanAdmin_();
  CacheService.getScriptCache().remove('pengguna');
  return getPengguna();
}

/* ---------- Admin: tambah / edit / padam Panitia, Guru, Admin ---------- */

const MEDAN = {
  admin:   { tab: 'ADMIN',   awalan: 'A',   medan: ['NAMA', 'JAWATAN', 'EMAIL'] },
  panitia: { tab: 'PANITIA', awalan: 'KP',  medan: ['PANITIA', 'KETUA PANITIA', 'EMAIL'] },
  guru:    { tab: 'GURU',    awalan: 'GSC', medan: ['NAMA', 'SUBJEK', 'JAWATAN', 'EMAIL'] }
};

/**
 * Simpan satu rekod pengguna. baris = 0 untuk tambah baharu.
 * Ketua Panitia: Guru dalam panitianya sahaja, bukan akaun Admin/Ketua Panitia. Admin: semua.
 * Panitia boleh dibiarkan tanpa Ketua Panitia (nama dan e-mel kedua-duanya kosong).
 * idAsal digunakan untuk memastikan baris tidak berubah sejak dibuka.
 * Jika nama PANITIA ditukar: rekod senarai semak, subjek guru dan folder Drive turut dinamakan semula.
 */
function simpanPengguna(jenis, baris, idAsal, data) {
  const m = MEDAN[jenis];
  if (!m) throw new Error('Jenis tidak sah.');
  const skop = skopGuru_(jenis); // null = Admin (tiada had); array = panitia Ketua Panitia
  data = Object.assign({}, data || {});
  if (skop) data.JAWATAN = 'GURU';
  const tanpaKP = jenis === 'panitia' && !nm_(data['KETUA PANITIA']) && !em_(data.EMAIL);
  const bersih = {};
  m.medan.forEach(k => {
    bersih[k] = k === 'EMAIL' ? em_(data[k]) : k === 'SUBJEK' ? subjekGuru_(data[k]).join(', ') : nm_(data[k]);
    if (!bersih[k] && !(tanpaKP && k !== 'PANITIA')) throw new Error('Sila isi ' + k + '.');
  });
  if (!tanpaKP && !/^[^@\s]+@moe-dl\.edu\.my$/.test(bersih.EMAIL)) throw new Error('E-mel mesti ID DELIMa (…@moe-dl.edu.my).');
  if (jenis === 'guru') {
    const ada = senaraiPanitia_(pengguna_(true));
    const salah = subjekGuru_(bersih.SUBJEK).filter(s => ada.indexOf(s) < 0);
    if (salah.length) throw new Error('Subjek tiada dalam senarai panitia: ' + salah.join(', '));
  }

  let namaLama = '';
  kunci_(() => {
    const sh = ss_().getSheetByName(m.tab);
    if (!sh) throw new Error('Tab ' + m.tab + ' tidak wujud.');
    const v = sh.getDataRange().getValues();
    const kepala = v[0].map(nm_);
    const kol = k => {
      let i = kepala.indexOf(k);
      if (i < 0) { i = kepala.length; kepala.push(k); sh.getRange(1, i + 1).setValue(k); }
      return i;
    };
    const iId = kol('ID');
    m.medan.forEach(kol);
    baris = Number(baris) || 0;
    let lama = null;
    if (baris) {
      if (baris < 2 || baris > v.length) throw new Error('Baris tidak sah. Sila muat semula.');
      lama = v[baris - 1];
      if (idAsal != null && nm_(lama[iId]) !== nm_(idAsal)) throw new Error('Data dalam sheet telah berubah. Sila muat semula.');
    }
    // Tambah guru yang e-melnya sudah wujud (guru mengajar lebih satu subjek): gabung subjek ke baris sedia ada.
    if (jenis === 'guru' && !lama) {
      const j = v.findIndex((r, i) => i > 0 && em_(r[kol('EMAIL')]) === bersih.EMAIL);
      if (j > 0) {
        baris = j + 1; lama = v[j];
        bersih.NAMA = nm_(lama[kol('NAMA')]) || bersih.NAMA;
        bersih.SUBJEK = unik_(subjekGuru_(lama[kol('SUBJEK')]).concat(subjekGuru_(bersih.SUBJEK))).join(', ');
      }
    }
    if (jenis === 'guru' && skop) {
      const d = pengguna_(true);
      pastikanAkaunGuru_(d, bersih.EMAIL);
      if (lama) pastikanAkaunGuru_(d, lama[kol('EMAIL')]);
      const lamaSub = lama ? subjekGuru_(lama[kol('SUBJEK')]) : [];
      if (lama && !lamaSub.some(x => skop.indexOf(x) >= 0) && !subjekGuru_(bersih.SUBJEK).some(x => skop.indexOf(x) >= 0))
        throw new Error('Guru ini bukan dalam panitia anda.');
      const dalam = subjekGuru_(bersih.SUBJEK).filter(x => skop.indexOf(x) >= 0);
      if (!dalam.length) throw new Error('Pilih sekurang-kurangnya satu panitia anda: ' + skop.join(', ') + '.');
      bersih.SUBJEK = unik_(lamaSub.filter(x => skop.indexOf(x) < 0).concat(dalam)).join(', ');
      if (lama) bersih.JAWATAN = nm_(lama[kol('JAWATAN')]) || 'GURU';
    }
    const lain = v.slice(1).filter((r, i) => i + 2 !== baris);
    if (jenis === 'panitia' && lain.some(r => nm_(r[kol('PANITIA')]) === bersih.PANITIA))
      throw new Error('Panitia ' + bersih.PANITIA + ' sudah wujud.');
    if (jenis !== 'panitia' && lain.some(r => em_(r[kol('EMAIL')]) === bersih.EMAIL))
      throw new Error('E-mel ' + bersih.EMAIL + ' sudah didaftarkan dalam tab ' + m.tab + '.');
    if (jenis === 'admin' && lama && em_(lama[kol('EMAIL')]) === emel_() && bersih.EMAIL !== emel_())
      throw new Error('Anda tidak boleh menukar e-mel akaun Admin anda sendiri.');
    if (jenis === 'panitia' && lama) namaLama = nm_(lama[kol('PANITIA')]);

    const row = lama ? lama.slice() : [];
    while (row.length < kepala.length) row.push('');
    if (!lama) row[iId] = idBaru_(v.slice(1).map(r => r[iId]), m.awalan);
    m.medan.forEach(k => { row[kol(k)] = bersih[k]; });
    if (tanpaKP && kepala.indexOf('GAMBAR') >= 0) row[kepala.indexOf('GAMBAR')] = '';
    sh.getRange(baris || sh.getLastRow() + 1, 1, 1, row.length).setValues([row]);
  });
  if (jenis === 'panitia' && namaLama && namaLama !== bersih.PANITIA) tukarNamaPanitia_(namaLama, bersih.PANITIA);
  CacheService.getScriptCache().remove('pengguna');
  return skop ? getGuruUrus() : getPengguna();
}

/** Padam satu baris pengguna. Rekod dan folder panitia TIDAK dipadam. */
function padamPengguna(jenis, baris, idAsal) {
  const m = MEDAN[jenis];
  if (!m) throw new Error('Jenis tidak sah.');
  const skop = skopGuru_(jenis);
  let hasil = 'dipadam';
  kunci_(() => {
    const sh = ss_().getSheetByName(m.tab);
    const v = sh.getDataRange().getValues();
    const kepala = v[0].map(nm_);
    baris = Number(baris);
    if (!(baris >= 2 && baris <= v.length)) throw new Error('Baris tidak sah. Sila muat semula.');
    const r = v[baris - 1];
    if (nm_(r[kepala.indexOf('ID')]) !== nm_(idAsal)) throw new Error('Data dalam sheet telah berubah. Sila muat semula.');
    if (jenis === 'admin') {
      if (em_(r[kepala.indexOf('EMAIL')]) === emel_()) throw new Error('Anda tidak boleh memadam akaun Admin anda sendiri.');
      if (v.slice(1).filter(x => em_(x[kepala.indexOf('EMAIL')])).length <= 1) throw new Error('Mesti ada sekurang-kurangnya seorang Admin.');
    }
    if (skop) {
      // Ketua Panitia: keluarkan guru daripada panitianya sahaja; padam baris jika tiada subjek lain.
      pastikanAkaunGuru_(pengguna_(true), r[kepala.indexOf('EMAIL')]);
      const k = kepala.indexOf('SUBJEK');
      const sub = subjekGuru_(r[k]);
      if (!sub.some(x => skop.indexOf(x) >= 0)) throw new Error('Guru ini bukan dalam panitia anda.');
      const baki = sub.filter(x => skop.indexOf(x) < 0);
      if (baki.length) { sh.getRange(baris, k + 1).setValue(baki.join(', ')); hasil = 'dikeluarkan'; return; }
    }
    sh.deleteRow(baris);
  });
  CacheService.getScriptCache().remove('pengguna');
  const out = skop ? getGuruUrus() : getPengguna();
  out.hasil = hasil;
  return out;
}

/** Admin: null (semua). Ketua Panitia (jenis guru sahaja): senarai panitia yang diketuai. Lain-lain: ditolak. */
function skopGuru_(jenis) {
  const pr = profil_();
  if (pr.admin) return null;
  if (jenis === 'guru' && pr.sunting.length) return pr.sunting;
  throw new Error(jenis === 'guru' ? 'Hanya Ketua Panitia dan Admin boleh mengurus guru.' : 'Menu ini untuk Admin sahaja.');
}

/** Senarai guru yang boleh diurus oleh pengguna semasa (Ketua Panitia: guru panitianya; Admin: semua). */
function getGuruUrus() {
  const pr = profil_();
  if (!pr.admin && !pr.sunting.length) throw new Error('Hanya Ketua Panitia dan Admin boleh mengurus guru.');
  const d = pengguna_(true);
  const skop = pr.admin ? senaraiPanitia_(d) : pr.sunting;
  return {
    skop: skop, admin: pr.admin,
    guru: d.guru.filter(g => pr.admin || g.subjek.some(x => skop.indexOf(x) >= 0))
      .map(g => Object.assign({}, g, { gambarUrl: urlGambar_(g.gambar), kunci: pr.admin ? '' : perananTinggi_(d, g.email) }))
  };
}

function idBaru_(ids, awalan) {
  const re = new RegExp('^' + awalan + '(\\d+)$');
  let maks = 0;
  ids.forEach(x => { const mm = nm_(x).match(re); if (mm) maks = Math.max(maks, Number(mm[1])); });
  return awalan + (maks + 1);
}

/** Nama panitia ditukar: kemas kini REKOD_FAIL, SUBJEK guru, nama folder Drive dan cache folder. */
function tukarNamaPanitia_(lama, baru) {
  kunci_(() => {
    const sh = shRekod_();
    const n = sh.getLastRow();
    if (n > 1) {
      const v = sh.getRange(2, 2, n - 1, 1).getDisplayValues();
      sh.getRange(2, 2, n - 1, 1).setValues(v.map(r => [nm_(r[0]) === lama ? baru : r[0]]));
    }
    const g = ss_().getSheetByName('GURU');
    if (g && g.getLastRow() > 1) {
      const kepala = g.getRange(1, 1, 1, g.getLastColumn()).getValues()[0].map(nm_);
      const k = kepala.indexOf('SUBJEK') + 1;
      if (k) {
        const r = g.getRange(2, k, g.getLastRow() - 1, 1);
        r.setValues(r.getValues().map(x => [subjekGuru_(x[0]).map(s => s === lama ? baru : s).join(', ')]));
      }
    }
  });
  const fp = folderUtama_(NAMA_FOLDER_FAIL, false);
  if (fp) {
    const thn = fp.getFolders();
    while (thn.hasNext()) {
      const t = thn.next();
      const it = t.getFoldersByName(lama);
      if (it.hasNext() && !t.getFoldersByName(baru).hasNext()) it.next().setName(baru);
    }
  }
  const props = PropertiesService.getScriptProperties();
  props.getKeys().forEach(k => { if (/^folT\|/.test(k) && k.split('|')[2] === lama) props.deleteProperty(k); });
}

/**
 * Admin: beri akses Google Drive kepada folder panitia bagi satu tahun.
 * Ketua Panitia -> editor folder panitianya, Guru -> pelihat, Admin -> editor folder FAIL PANITIA.
 */
function selaraskanAksesFolder(tahun) {
  tahun = sahTahun_(tahun);
  pastikanAdmin_();
  const d = pengguna_(true);
  let ok = 0, gagal = 0;
  const cuba = fn => { try { fn(); ok++; } catch (e) { gagal++; Logger.log(e.message); } };
  const fp = folderUtama_(NAMA_FOLDER_FAIL, true);
  unik_(d.admin.map(a => a.email)).forEach(e => cuba(() => fp.addEditor(e)));
  senaraiPanitia_(d).forEach(p => {
    const fs = DriveApp.getFolderById(folderFail_(tahun, p, true).panitia);
    const kp = unik_(d.panitia.filter(x => x.panitia === p).map(x => x.email));
    kp.forEach(e => cuba(() => fs.addEditor(e)));
    unik_(d.guru.filter(g => g.subjek.indexOf(p) >= 0).map(g => g.email)).filter(e => kp.indexOf(e) < 0).forEach(e => cuba(() => fs.addViewer(e)));
  });
  return { ok: ok, gagal: gagal };
}

/* =====================================================================
 *  REKOD (tab REKOD_FAIL)
 * ===================================================================== */

const KEPALA_REKOD = ['TAHUN', 'PANITIA', 'KOD', 'MARKAH', 'PETA FAIL', 'PAUTAN', 'DIKEMASKINI OLEH', 'DIKEMASKINI PADA'];

function shRekod_() {
  const ss = ss_();
  let sh = ss.getSheetByName(SHEET_REKOD);
  if (!sh) {
    sh = ss.insertSheet(SHEET_REKOD);
    sh.getRange('A:H').setNumberFormat('@');
    sh.getRange(1, 1, 1, KEPALA_REKOD.length).setValues([KEPALA_REKOD]).setFontWeight('bold').setBackground('#E8EEF7');
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(s, asal) { try { return s ? JSON.parse(s) : asal; } catch (e) { return asal; } }

function semuaRekod_() {
  const sh = shRekod_();
  const v = sh.getDataRange().getDisplayValues();
  return v.slice(1).map((r, i) => ({
    baris: i + 2, tahun: String(r[0]).trim(), panitia: nm_(r[1]), kod: String(r[2]).trim(),
    markah: json_(r[3], null), peta: json_(r[4], {}), pautan: json_(r[5], []), oleh: r[6], pada: r[7]
  })).filter(r => r.tahun && r.panitia && r.kod);
}

function rekod_(tahun, panitia, kod) {
  return semuaRekod_().filter(r => r.tahun === tahun && r.panitia === panitia && r.kod === kod)[0] || null;
}

function ubahRekod_(tahun, panitia, kod, fn) {
  return kunci_(() => {
    const sh = shRekod_();
    const r = rekod_(tahun, panitia, kod) || { baris: 0, tahun: tahun, panitia: panitia, kod: kod, markah: null, peta: {}, pautan: [], oleh: '', pada: '' };
    if (!r.peta || typeof r.peta !== 'object') r.peta = {};
    if (!Array.isArray(r.pautan)) r.pautan = [];
    fn(r);
    const baris = [tahun, panitia, kod, r.markah ? JSON.stringify(r.markah) : '', JSON.stringify(r.peta), JSON.stringify(r.pautan), r.oleh || '', r.pada || ''];
    if (baris.some(x => String(x).length > 49000)) throw new Error('Data terlalu besar untuk FAIL ' + kod + '.');
    const no = r.baris || sh.getLastRow() + 1;
    sh.getRange(no, 1, 1, baris.length).setNumberFormat('@').setValues([baris]);
  });
}

/* =====================================================================
 *  FUNGSI DALAMAN
 * ===================================================================== */

function dataFail_(tahun, panitia, f, folderId, rekod, boleh) {
  const items = senaraiItem_(f);
  const markah = markahDari_(f, rekod);
  const peta = (rekod && rekod.peta) || {};
  const fail = [];
  let folderUrl = '';
  if (folderId) {
    const folder = DriveApp.getFolderById(folderId);
    folderUrl = folder.getUrl();
    const tambah = (x, jenis, saiz) => {
      const idx = Object.prototype.hasOwnProperty.call(peta, x.getId()) ? peta[x.getId()] : -1;
      fail.push({ id: x.getId(), nama: x.getName(), url: x.getUrl(), jenis: jenis, saiz: saiz,
        tarikh: Utilities.formatDate(x.getLastUpdated(), ZON, 'dd/MM/yyyy HH:mm'), masa: x.getLastUpdated().getTime(),
        item: idx < items.length ? idx : -1 });
    };
    const it = folder.getFiles();
    while (it.hasNext()) { const x = it.next(); tambah(x, x.getMimeType(), x.getSize()); }
    const sub = folder.getFolders();
    while (sub.hasNext()) tambah(sub.next(), 'folder', 0);
    fail.sort((a, b) => b.masa - a.masa);
  }
  const pt = (rekod && rekod.pautan) || [];
  return {
    tahun: tahun, panitia: panitia, kod: f.kod, tajuk: f.tajuk,
    bahagian: f.bahagian.map(b => ({ nama: b.nama, bil: b.item.length })),
    items: items, markah: markah, ringkasan: kira_(markah), pautan: items.map((_, n) => pt[n] || []),
    folderUrl: boleh ? folderUrl : '', fail: fail,
    kemaskini: rekod && rekod.pada ? { oleh: rekod.oleh, pada: rekod.pada } : null
  };
}

function kira_(markah) {
  let c1 = 0, c2 = 0, c3 = 0, tb = 0, kosong = 0;
  markah.forEach(v => { if (v === 1) c1++; else if (v === 2) c2++; else if (v === 3) c3++; else if (v === 'TB') tb++; else kosong++; });
  const jumB = c1 + c2 * 2 + c3 * 3;
  const maks = (markah.length - tb) * 3;
  const peratus = maks ? jumB / maks * 100 : 0;
  return { c1, c2, c3, tb, kosong, jumB, maks, peratus, peratusTeks: peratus.toFixed(2) + '%' };
}

function senaraiItem_(f) { return f.bahagian.reduce((a, b) => a.concat(b.item), []); }

function markahDari_(f, rekod) {
  const n = senaraiItem_(f).length;
  const m = (rekod && Array.isArray(rekod.markah)) ? rekod.markah.slice(0, n) : [];
  while (m.length < n) m.push('');
  return m;
}

function cariFail_(kod) {
  const f = FAILS.filter(x => x.kod === kod)[0];
  if (!f) throw new Error('FAIL ' + kod + ' tidak wujud.');
  return f;
}

function folderAnak_(induk, nama, cipta) {
  const it = induk.getFoldersByName(nama);
  while (it.hasNext()) { const x = it.next(); if (!x.isTrashed()) return x; }
  return cipta ? induk.createFolder(nama) : null;
}

function folderUtama_(nama, cipta) { return folderAnak_(DriveApp.getFolderById(ROOT_ID), nama, cipta); }

/** {panitia: id, fail: {kod: id}} bagi FAIL PANITIA/TAHUN <tahun>/<panitia>; null jika belum wujud dan cipta=false. */
function folderFail_(tahun, panitia, cipta) {
  const kunci = 'folT|' + tahun + '|' + panitia;
  const props = PropertiesService.getScriptProperties();
  const simpan = json_(props.getProperty(kunci), null);
  if (simpan && simpan.panitia && FAILS.every(f => simpan.fail && simpan.fail[f.kod])) {
    try { if (!DriveApp.getFolderById(simpan.panitia).isTrashed()) return simpan; } catch (e) {}
  }
  const bina = () => {
    const fp = folderUtama_(NAMA_FOLDER_FAIL, cipta); if (!fp) return null;
    const ft = folderAnak_(fp, 'TAHUN ' + tahun, cipta); if (!ft) return null;
    const fs = folderAnak_(ft, panitia, cipta); if (!fs) return null;
    const peta = {};
    let lengkap = true;
    FAILS.forEach(f => {
      const x = folderAnak_(fs, 'FAIL ' + f.kod, cipta);
      peta[f.kod] = x ? x.getId() : null;
      if (!x) lengkap = false;
    });
    const hasil = { panitia: fs.getId(), fail: peta };
    if (lengkap) props.setProperty(kunci, JSON.stringify(hasil));
    return hasil;
  };
  return cipta ? kunci_(bina) : bina();
}

/**
 * Jalankan dari editor (sekali): kongsi semua folder & fail eviden dalam FAIL PANITIA
 * sebagai "sesiapa dalam DELIMa yang ada pautan boleh lihat" — supaya guru boleh membuka eviden
 * (termasuk fail Fizik yang disalin daripada sistem lama).
 */
function kongsiSemuaEviden() {
  const fp = folderUtama_(NAMA_FOLDER_FAIL, false);
  if (!fp) return Logger.log('Folder FAIL PANITIA belum wujud.');
  let ok = 0, gagal = 0;
  const jalan = folder => {
    if (kongsi_(folder)) ok++; else gagal++;
    const f = folder.getFiles();
    while (f.hasNext()) { if (kongsi_(f.next())) ok++; else gagal++; }
    const s = folder.getFolders();
    while (s.hasNext()) jalan(s.next());
  };
  jalan(fp);
  Logger.log('Dikongsi: ' + ok + ' · Gagal: ' + gagal);
  return { ok: ok, gagal: gagal };
}

function kongsi_(item) {
  if (KONGSI === 'TIADA') return true;
  try {
    item.setSharing(KONGSI === 'ANYONE' ? DriveApp.Access.ANYONE_WITH_LINK : DriveApp.Access.DOMAIN_WITH_LINK, DriveApp.Permission.VIEW);
    return true;
  } catch (e) {
    Logger.log('Tidak dapat kongsi ' + item.getName() + ': ' + e.message);
    return false;
  }
}

function kunci_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return fn(); } finally { lock.releaseLock(); }
}

/* =====================================================================
 *  KEMAS KINI DARI GITHUB (tanpa clasp)
 *  Sekali sahaja: hidupkan "Google Apps Script API" di https://script.google.com/home/usersettings
 *  (akaun pemilik projek), kemudian jalankan kemasKiniDariGitHub() dari editor dan benarkan akses.
 *  Selepas itu Admin boleh klik "🔄 Kemas kini sistem dari GitHub" dalam web app.
 * ===================================================================== */

function kemasKiniDariGitHub() {
  pastikanAdmin_();
  return kunci_(() => {
    const gh = { headers: { 'User-Agent': NAMA_SISTEM, Accept: 'application/vnd.github+json' }, muteHttpExceptions: true };
    const rc = UrlFetchApp.fetch('https://api.github.com/repos/' + GITHUB_REPO + '/commits/' + GITHUB_CAWANGAN, gh);
    if (rc.getResponseCode() !== 200) throw new Error('Tidak dapat membaca repo GitHub (' + rc.getResponseCode() + ').');
    const commit = JSON.parse(rc.getContentText());
    const sha = commit.sha;

    const baru = FAIL_GITHUB.map(n => {
      const r = UrlFetchApp.fetch('https://raw.githubusercontent.com/' + GITHUB_REPO + '/' + sha + '/src/' + encodeURIComponent(n), { muteHttpExceptions: true });
      if (r.getResponseCode() !== 200) throw new Error('Fail src/' + n + ' tiada di GitHub (' + r.getResponseCode() + ').');
      const src = r.getContentText();
      if (n === 'appsscript.json') JSON.parse(src); // pastikan manifest sah
      return { name: n.replace(/\.(gs|html|json)$/i, ''), type: /\.gs$/i.test(n) ? 'SERVER_JS' : /\.html$/i.test(n) ? 'HTML' : 'JSON', source: src };
    });

    const api = 'https://script.googleapis.com/v1/projects/' + ScriptApp.getScriptId();
    const panggil = (kaedah, url, data) => {
      const o = { method: kaedah, headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, muteHttpExceptions: true };
      if (data) { o.contentType = 'application/json'; o.payload = JSON.stringify(data); }
      const r = UrlFetchApp.fetch(api + url, o);
      const t = r.getContentText();
      if (r.getResponseCode() >= 300) {
        if (/has not been used|is disabled|User has not enabled the Apps Script API/i.test(t))
          throw new Error('Google Apps Script API belum dihidupkan. Hidupkan di https://script.google.com/home/usersettings (akaun pemilik projek), tunggu 2 minit, kemudian cuba semula.');
        throw new Error('Apps Script API ' + kaedah + ' ' + url + ' gagal (' + r.getResponseCode() + '): ' + t.slice(0, 300));
      }
      return t ? JSON.parse(t) : {};
    };

    // Kekalkan fail projek yang tiada di GitHub.
    const semasa = panggil('get', '/content').files || [];
    const namaBaru = baru.map(f => f.name);
    const fail = baru.concat(semasa.filter(f => namaBaru.indexOf(f.name) < 0).map(f => ({ name: f.name, type: f.type, source: f.source })));
    panggil('put', '/content', { files: fail });

    const ringkas = sha.slice(0, 7);
    const ver = panggil('post', '/versions', { description: 'GitHub ' + ringkas + ' · ' + sekarang_() });

    const m = String(ScriptApp.getService().getUrl() || '').match(/\/s\/([-\w]+)\/exec/);
    const depId = m ? m[1] : DEPLOYMENT_ID;
    panggil('put', '/deployments/' + depId, { deploymentConfig: {
      scriptId: ScriptApp.getScriptId(), versionNumber: ver.versionNumber, manifestFileName: 'appsscript',
      description: 'GitHub ' + ringkas + ' · ' + sekarang_() } });

    const hasil = { commit: ringkas, mesej: String((commit.commit && commit.commit.message) || '').split('\n')[0],
      versi: ver.versionNumber, pada: sekarang_(), oleh: emel_() };
    PropertiesService.getScriptProperties().setProperty('kemaskiniGitHub', JSON.stringify(hasil));
    Logger.log('Dikemas kini ke commit ' + ringkas + ' (versi ' + ver.versionNumber + '): ' + hasil.mesej);
    return hasil;
  });
}

/** Maklumat kemas kini terakhir + commit terbaru di GitHub (untuk paparan Admin). */
function getStatusGitHub() {
  pastikanAdmin_();
  const akhir = json_(PropertiesService.getScriptProperties().getProperty('kemaskiniGitHub'), null);
  let terkini = null;
  try {
    const r = UrlFetchApp.fetch('https://api.github.com/repos/' + GITHUB_REPO + '/commits/' + GITHUB_CAWANGAN,
      { headers: { 'User-Agent': NAMA_SISTEM }, muteHttpExceptions: true });
    if (r.getResponseCode() === 200) {
      const c = JSON.parse(r.getContentText());
      terkini = { commit: c.sha.slice(0, 7), mesej: String(c.commit.message).split('\n')[0] };
    }
  } catch (e) {}
  return { akhir: akhir, terkini: terkini, repoUrl: 'https://github.com/' + GITHUB_REPO };
}

function sekarang_() { return Utilities.formatDate(new Date(), ZON, 'dd/MM/yyyy HH:mm'); }
