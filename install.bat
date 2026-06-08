@echo off
echo Installing dependencies...
cd /d "c:\Users\INFO SATELITE\Desktop\izuwa"
npm install
if errorlevel 1 (
    echo Install failed, trying with legacy peer deps...
    npm install --legacy-peer-deps
)
echo.
echo Starting development server...
npm run dev
pause
