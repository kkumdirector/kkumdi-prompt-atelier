@echo off
chcp 65001 >nul
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js를 찾을 수 없습니다.
  echo index.html을 Chrome 또는 Edge에서 직접 열어주세요.
  pause
  exit /b 1
)

start "" /min node "%~dp0preview-server.js"
timeout /t 1 /nobreak >nul
start "" "http://127.0.0.1:8765/"
