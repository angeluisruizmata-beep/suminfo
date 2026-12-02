@echo off
title Servidor Local SUMINFO Web
echo ===================================================
echo   Iniciando Servidor Web Local para Pagina SUMINFO
echo ===================================================
echo.
echo Abriendo su navegador en http://localhost:8000 ...
start http://localhost:8000
echo.
echo Presione CTRL+C para detener el servidor cuando termine.
echo.
python -m http.server 8000
pause
