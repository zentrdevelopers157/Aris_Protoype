@echo off
cd /d "%~dp0"
where node >nul 2>&1 || (echo Node.js 18 or newer is required. & pause & exit /b 1)
curl.exe -fs -o NUL http://127.0.0.1:8742/ && goto ready
start "ARIS local server" cmd.exe /k node server.cjs --workspace
echo Waiting for the local lesson...
for /L %%i in (1,1,150) do (
 curl.exe -fs -o NUL http://127.0.0.1:8742/ && goto ready
 timeout /t 1 /nobreak >nul
)
echo Check the server window.
pause
exit /b 1
:ready
start "" "http://127.0.0.1:8742/"
