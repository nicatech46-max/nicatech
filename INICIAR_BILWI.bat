@echo off
title Bilwi Turismo
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo Node.js no esta instalado.
  echo Descargalo desde https://nodejs.org y vuelve a ejecutar este archivo.
  echo.
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo.
  echo Primera ejecucion: instalando dependencias...
  echo Este proceso requiere conexion a Internet.
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo No se pudieron instalar las dependencias.
    pause
    exit /b 1
  )
)

echo.
echo Iniciando Bilwi Turismo...
echo La aplicacion se abrira automaticamente en el navegador.
echo Para detenerla, cierra esta ventana.
echo.
call npm run start

pause
