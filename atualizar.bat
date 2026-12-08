@echo off
chcp 65001 > nul
title Atualizador Direto - Placar Universal OBS

set "BASE_URL=https://raw.githubusercontent.com/pedrodomingosdev/lives-placar-manual/main"
cd /d "%~dp0"

echo Limpando arquivos antigos do BBB...
if exist "bbb_placar.html" del /f /q "bbb_placar.html"
if exist "bbb_controle.html" del /f /q "bbb_controle.html"

echo.
echo Baixando arquivos atualizados...
echo.

powershell -Command "Invoke-WebRequest -Uri '%BASE_URL%/placar.html' -OutFile 'placar.html'"
powershell -Command "Invoke-WebRequest -Uri '%BASE_URL%/controle.html' -OutFile 'controle.html'"
powershell -Command "Invoke-WebRequest -Uri '%BASE_URL%/styles.css' -OutFile 'styles.css'"
powershell -Command "Invoke-WebRequest -Uri '%BASE_URL%/script.js' -OutFile 'script.js'"

echo.
echo [CONCLUIDO] Todos os arquivos foram atualizados com sucesso!
echo.
echo IMPORTANTE NO OBS (apenas na primeira vez):
echo 1. Troque a URL da doca de controle para: controle.html
echo 2. Troque o arquivo da fonte do placar para: placar.html
echo.
pause