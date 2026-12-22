@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js 22 LTS from https://nodejs.org then run this file again. & pause & exit /b)
if not exist node_modules\.bin\vite.cmd call npm ci
if errorlevel 1 (echo Install failed. Take a screenshot of this window. & pause & exit /b)
start "" cmd /c "timeout /t 6 >nul & start http://localhost:3016"
call npm run dev
pause
