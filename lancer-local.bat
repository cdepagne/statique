@echo off
cd /d "%~dp0"

if exist "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe" (
    "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe" -m http.server 8080 --bind 127.0.0.1
    goto :eof
)

where py >nul 2>nul
if %errorlevel%==0 (
    py -m http.server 8080 --bind 127.0.0.1
    goto :eof
)

where python >nul 2>nul
if %errorlevel%==0 (
    python -m http.server 8080 --bind 127.0.0.1
    goto :eof
)

echo Python est introuvable sur cet ordinateur.
echo Installe Python ou ouvre le site depuis un hebergement distant.
pause
