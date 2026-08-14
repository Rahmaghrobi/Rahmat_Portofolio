@echo off
setlocal
cd /d "%~dp0"
python scripts\prepare_profile.py %*
if errorlevel 1 (
  echo.
  echo Foto profil belum diubah. Baca PROFILE-PHOTO.md untuk petunjuk.
  pause
  exit /b 1
)
echo.
echo Selesai. Website sekarang memakai assets\images\profile-photo.webp
pause
