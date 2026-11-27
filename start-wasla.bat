@echo off
setlocal
cd /d "%~dp0"
echo ======================================
echo           WASLA - STARTER
echo ======================================
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install Node.js 22 or newer first.
  pause
  exit /b 1
)
if not exist .env (
  copy .env.example .env >nul
  echo Created .env from .env.example.
  echo Please edit .env and change ADMIN_PASSWORD and SESSION_SECRET before continuing.
  notepad .env
)
if not exist node_modules (
  echo Installing project dependencies...
  call npm install
  if errorlevel 1 (
    echo Dependency installation failed. Check internet connection and Node.js version.
    pause
    exit /b 1
  )
)
echo Starting Wasla at http://localhost:3000
call npm run dev
pause
