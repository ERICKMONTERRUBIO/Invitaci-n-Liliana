@echo off
title Invitacion XV - Valentina
cd /d "%~dp0"

echo Instalando dependencias (solo la primera vez)...
call npm.cmd install
if errorlevel 1 (
  echo.
  echo No se pudo ejecutar npm. Verifica que Node.js este instalado.
  pause
  exit /b 1
)

echo.
echo Abriendo la invitacion en el navegador...
call npm.cmd run dev -- --open
pause
