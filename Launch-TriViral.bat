@echo off
REM ============================================
REM  TriViral launcher - starts dev server + opens Brave
REM ============================================
cd /d "C:\Users\trini\Desktop\triviral-app"
set "PATH=%PATH%;C:\Program Files\nodejs"

REM Check if the dev server is already running
netstat -ano | findstr ":5173" | findstr "LISTENING" >nul
if %errorlevel%==0 (
    echo TriViral dev server already running.
) else (
    echo Starting TriViral dev server...
    start "TriViral Dev Server" /min cmd /c "npm run dev"
    echo Waiting for server to come up...
    timeout /t 6 /nobreak >nul
)

REM Open in Brave (fall back to default browser if not found)
if exist "C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe" (
    start "" "C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe" "http://localhost:5173"
) else (
    start "" "http://localhost:5173"
)

exit
