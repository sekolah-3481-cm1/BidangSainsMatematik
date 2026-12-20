@echo off
chcp 65001 >nul
title MyBidangScMath - Persediaan clasp
echo.
echo ============================================================
echo   MyBidangScMath - Persediaan auto-deploy (clasp)
echo ============================================================
echo.

where npm >nul 2>nul
if errorlevel 1 (
  echo [!] Node.js belum dipasang di komputer ini.
  echo     Pelayar akan membuka nodejs.org. Pasang versi LTS,
  echo     kemudian jalankan semula fail ini.
  start https://nodejs.org/en/download
  pause
  exit /b 1
)

echo [1/3] Memasang @google/clasp@2.4.2 ...
call npm install -g @google/clasp@2.4.2
if errorlevel 1 (
  echo [!] Pemasangan gagal. Cuba klik kanan fail ini ^> Run as administrator.
  pause
  exit /b 1
)

echo.
echo [2/3] Log masuk Google. Pilih akaun sekolah-3481-cm1@moe-dl.edu.my
echo       dan klik Allow dalam pelayar yang terbuka.
call clasp login
if errorlevel 1 (
  echo [!] Log masuk gagal atau dibatalkan.
  pause
  exit /b 1
)

echo.
echo [3/3] Membuka .clasprc.json dalam Notepad.
echo       Ctrl+A, Ctrl+C, kemudian tampal sebagai GitHub Secret CLASPRC_JSON.
echo       JANGAN kongsi isi fail ini dengan sesiapa atau dalam chat.
notepad "%USERPROFILE%\.clasprc.json"

echo.
echo Selesai. Tambah juga Secret DEPLOYMENT_ID (AKfycb...) di GitHub.
pause
