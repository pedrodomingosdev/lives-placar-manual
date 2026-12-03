@echo off
chcp 65001 > nul
title Atualizador Direto - Placar BBB

:: =====================================================================
:: CONFIGURE SEU USUARIO E NOME DO REPOSITORIO ABAIXO:
set "USUARIO=SEU_USUARIO_GITHUB"
set "REPO=NOME_DO_REPOSITORIO"
set "BRANCH=main"
:: =====================================================================

set "BASE_URL=https://raw.githubusercontent.com/pedrodomingosdev/bbb-placar/main"
cd /d "%~dp0"

echo Baixando arquivos atualizados de %USUARIO%/%REPO%...
echo.

powershell -Command "Invoke-WebRequest -Uri '%BASE_URL%/bbb_placar.html' -OutFile 'bbb_placar.html'"
powershell -Command "Invoke-WebRequest -Uri '%BASE_URL%/bbb_controle.html' -OutFile 'bbb_controle.html'"
powershell -Command "Invoke-WebRequest -Uri '%BASE_URL%/styles.css' -OutFile 'styles.css'"
powershell -Command "Invoke-WebRequest -Uri '%BASE_URL%/script.js' -OutFile 'script.js'"

echo.
echo [CONCLUIDO] Todos os arquivos foram baixados e substituidos!
echo No OBS, clique com o botao direito no Controle BBB e clique em "Atualizar".
echo.
pause