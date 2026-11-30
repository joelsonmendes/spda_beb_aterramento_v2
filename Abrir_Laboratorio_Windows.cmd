@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
    echo Instale o Node.js para executar o laboratorio local.
    pause
    exit /b 1
)
echo Abra http://127.0.0.1:4173 no navegador. Mantenha esta janela aberta.
node scripts\offline.mjs
pause
