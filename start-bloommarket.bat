@echo off
title BloomMarket Local Server
echo Starting BloomMarket...
echo Keep this window open while using the website.
echo.

cd /d "C:\Users\huzai\.gemini\antigravity\scratch\mallige-connect"
if errorlevel 1 (
    echo ERROR: Project folder not found.
    pause
    exit /b 1
)

set "PATH=C:\Program Files\nodejs;%PATH%"

where node >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js was not found in C:\Program Files\nodejs or PATH.
    pause
    exit /b 1
)

echo Opening http://127.0.0.1:5173 once the server is ready...
call npm.cmd run dev
if errorlevel 1 (
    echo.
    echo ERROR: Server stopped with an error. See message above.
    pause
)
