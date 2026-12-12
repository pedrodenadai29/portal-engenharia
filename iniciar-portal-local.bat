@echo off
setlocal
cd /d "%~dp0"
title Portal de Engenharia - Local
if not exist "index.html" (
  echo O arquivo index.html nao foi encontrado.
  pause
  exit /b 1
)
where py >nul 2>&1
if %errorlevel%==0 (
  start "" powershell.exe -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 2; Start-Process 'http://127.0.0.1:8000/'"
  py -3 portal_server.py --bind 127.0.0.1 --port 8000 --display-ip 127.0.0.1
) else (
  where python >nul 2>&1
  if errorlevel 1 (
    echo Python nao foi encontrado.
    pause
    exit /b 1
  )
  start "" powershell.exe -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 2; Start-Process 'http://127.0.0.1:8000/'"
  python portal_server.py --bind 127.0.0.1 --port 8000 --display-ip 127.0.0.1
)
endlocal
