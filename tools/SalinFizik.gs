/**
 * SALIN DATA FIZIK  →  MyBidangScMath   (fail asal KEKAL dalam sistem lama)
 * ------------------------------------------------------------------
 * TAMPAL fail ini dalam projek LAMA "FAIL PANITIA FIZIK" (bukan projek MyBidangScMath),
 * kerana data senarai semak lama disimpan dalam Script Properties projek lama.
 *
 * 1. Jalankan semakSalinFizik()  → hanya papar apa yang akan disalin (tiada perubahan).
 * 2. Jalankan salinDataFizik()   → salin senarai semak + pautan ke tab REKOD_FAIL, dan
 *                                  SALIN fail eviden ke folder baharu:
 *    MyBidangScMath / FAIL PANITIA / TAHUN 2026 / FIZIK / FAIL 3.1.2.x
 * Selamat dijalankan semula: fail yang sudah disalin dilangkau, rekod 2026/FIZIK ditulis ganti.
 */

const SALIN_SHEET_ID = '1hmnyLIp0FOmYLyVj0SeNKWLpHvmTt36g3E0uwRe-rUw'; // Panitia Sains Matematik
const SALIN_ROOT_ID = '1kIxKu5_4RgmTC61SCNuvkKqHZKJITUWT';             // Folder MyBidangScMath
const SALIN_TAHUN = '2026';
const SALIN_PANITIA = 'FIZIK';

function semakSalinFizik() { return salinFizik_(true); }
function salinDataFizik() { return salinFizik_(false); }

function salinFizik_(semak) {
  if (typeof markah_ !== 'function' || typeof petaFail_ !== 'function') {
    throw new Error('Fail SalinFizik mesti ditampal dalam projek LAMA "FAIL PANITIA FIZIK" ' +
      '(https://script.google.com/d/1558srNYAKrsLVBHdM9yxEkLzt6dlaaxvkn2MEUO5zfdP8myaIpDc03uv/edit), bukan dalam MyBidangScMath.');
  }
  const sp = PropertiesService.getScriptProperties();
  const props = sp.getProperties();
  const lama = folderFail_();                                // {kod: folderId} folder FAIL lama
  const petaSalin = JSON.parse(props['salinFizik'] || '{}');  // idLama -> idBaru (elak salinan berganda)
  const log = [];
  let jumFail = 0, jumLangkau = 0, jumPautan = 0;

  let fsPanitia = null;
  if (!semak) {
    const fp = salinFolderNama_(DriveApp.getFolderById(SALIN_ROOT_ID), 'FAIL PANITIA');
    const ft = salinFolderNama_(fp, 'TAHUN ' + SALIN_TAHUN);
    fsPanitia = salinFolderNama_(ft, SALIN_PANITIA);
  }

  const rekodBaru = FAILS.map(f => {
    const n = senaraiItem_(f).length;
    const markah = markah_(f);          // nilai tersimpan, atau nilai asal borang
    const petaLama = petaFail_(f.kod);  // idLama -> item
    const pautan = [];
    for (let i = 0; i < n; i++) {
      const p = JSON.parse(props['pautan_' + f.kod + '_' + i] || '[]');
      jumPautan += p.length;
      pautan.push(p);
    }
    const km = JSON.parse(props['kemaskini_' + f.kod] || 'null');

    const dari = DriveApp.getFolderById(lama[f.kod]);
    const ke = semak ? null : salinFolderNama_(fsPanitia, 'FAIL ' + f.kod);
    const senarai = [];
    const it = dari.getFiles(); while (it.hasNext()) senarai.push({ x: it.next(), folder: false });
    const sub = dari.getFolders(); while (sub.hasNext()) senarai.push({ x: sub.next(), folder: true });

    const petaBaru = {};
    senarai.forEach(o => {
      const idLama = o.x.getId();
      let idBaru = petaSalin[idLama];
      if (idBaru && !semak) {
        try {
          const ada = o.folder ? DriveApp.getFolderById(idBaru) : DriveApp.getFileById(idBaru);
          if (ada.isTrashed()) idBaru = null;
        } catch (e) { idBaru = null; }
      }
      if (idBaru) { jumLangkau++; }
      else if (!semak) {
        try {
          idBaru = o.folder ? salinFolder_(o.x, ke).getId() : o.x.makeCopy(o.x.getName(), ke).getId();
          petaSalin[idLama] = idBaru;
          jumFail++;
        } catch (e) { log.push('  ⚠ Gagal salin "' + o.x.getName() + '": ' + e.message); return; }
      } else { jumFail++; }
      if (idBaru && Object.prototype.hasOwnProperty.call(petaLama, idLama)) petaBaru[idBaru] = petaLama[idLama];
    });

    log.push('FAIL ' + f.kod + ': ' + senarai.length + ' fail/folder, ' + Object.keys(petaLama).length + ' padanan, ' +
      pautan.reduce((a, b) => a + b.length, 0) + ' pautan, peratus ' + kira_(markah).peratusTeks);

    return [SALIN_TAHUN, SALIN_PANITIA, f.kod, JSON.stringify(markah), JSON.stringify(petaBaru), JSON.stringify(pautan),
      (km && km.oleh) || Session.getActiveUser().getEmail() || '', (km && km.pada) || sekarang_()];
  });

  if (!semak) {
    sp.setProperty('salinFizik', JSON.stringify(petaSalin));
    const ss = SpreadsheetApp.openById(SALIN_SHEET_ID);
    let sh = ss.getSheetByName('REKOD_FAIL');
    if (!sh) {
      sh = ss.insertSheet('REKOD_FAIL');
      sh.getRange('A:H').setNumberFormat('@');
      sh.getRange(1, 1, 1, 8).setValues([['TAHUN', 'PANITIA', 'KOD', 'MARKAH', 'PETA FAIL', 'PAUTAN', 'DIKEMASKINI OLEH', 'DIKEMASKINI PADA']])
        .setFontWeight('bold').setBackground('#E8EEF7');
      sh.setFrozenRows(1);
    }
    const ada = sh.getDataRange().getDisplayValues();
    rekodBaru.forEach(r => {
      let no = 0;
      for (let i = 1; i < ada.length; i++) {
        if (String(ada[i][0]).trim() === r[0] && String(ada[i][1]).trim().toUpperCase() === r[1] && String(ada[i][2]).trim() === r[2]) { no = i + 1; break; }
      }
      if (!no) { no = sh.getLastRow() + 1; ada.push(r); }
      sh.getRange(no, 1, 1, 8).setNumberFormat('@').setValues([r]);
    });
  }

  log.unshift((semak ? 'SEMAKAN (tiada perubahan dibuat)' : 'SALINAN SELESAI') + ' — ' + SALIN_PANITIA + ' ' + SALIN_TAHUN +
    ': ' + jumFail + ' fail/folder ' + (semak ? 'akan disalin' : 'disalin') + ', ' + jumLangkau + ' sudah ada (dilangkau), ' +
    jumPautan + ' pautan, 4 rekod senarai semak. Fail asal kekal dalam sistem lama.');
  if (!semak) log.push('Folder baharu: ' + fsPanitia.getUrl());
  Logger.log(log.join('\n'));
  return log;
}

function salinFolderNama_(induk, nama) {
  const it = induk.getFoldersByName(nama);
  while (it.hasNext()) { const x = it.next(); if (!x.isTrashed()) return x; }
  return induk.createFolder(nama);
}

/** Salin satu folder (dan semua isinya) ke dalam folder sasaran. */
function salinFolder_(sumber, sasaran) {
  const baru = sasaran.createFolder(sumber.getName());
  const f = sumber.getFiles();
  while (f.hasNext()) { const x = f.next(); x.makeCopy(x.getName(), baru); }
  const s = sumber.getFolders();
  while (s.hasNext()) salinFolder_(s.next(), baru);
  return baru;
}
