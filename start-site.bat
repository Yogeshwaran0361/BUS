@echo off
cd /d "%~dp0"
start "Varman Creations Tours & Travels" /min cmd /c "python -m http.server 4175 --bind 127.0.0.1"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:4175/index.html"
