@echo off
title Maxim Thermal website - keep this window open
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Node.js is not installed on this computer.
  echo  Install the LTS version from https://nodejs.org and then open this file again.
  echo.
  pause
  exit /b 1
)

node -e "const [a,b]=process.versions.node.split('.').map(Number);process.exit(a>20||(a===20&&b>=9)?0:1)"
if errorlevel 1 (
  echo.
  echo  Your Node.js is too old. Install the LTS version from https://nodejs.org
  echo  and then open this file again.
  echo.
  pause
  exit /b 1
)

if not exist "node_modules\.bin\next.cmd" (
  echo  First run: installing the website's packages. This can take a few minutes...
  call npm ci --no-audit --no-fund
  if errorlevel 1 (
    echo.
    echo  Installation failed. Check your internet connection and open this file again.
    echo.
    pause
    exit /b 1
  )
)

echo.
echo  Starting the website at http://localhost:3100
echo  Your browser will open by itself. Close this window to stop the website.
echo.
start "" /min powershell -NoProfile -Command "for($i=0;$i -lt 90;$i++){try{Invoke-WebRequest http://localhost:3100 -UseBasicParsing -TimeoutSec 60 | Out-Null; Start-Process http://localhost:3100; break}catch{Start-Sleep 1}}"
call npm run dev -- -p 3100
pause
