@echo off
:: Batch Installer for Sentamil Photoshop Script
:: Copies Sentamil_Converter.jsx to Photoshop Presets\Scripts

set "SOURCE=%~dp0Sentamil_Converter.jsx"
set "LOGO_SRC=%~dp0LOGO.png"
set "TARGET_DIR=C:\Program Files\Adobe\Adobe Photoshop 2026\Presets\Scripts"

echo ========================================================
echo Installing Sen-Tamil Converter by Nexus Path Studios
echo ========================================================
echo.

if not exist "%SOURCE%" (
    echo Error: Sentamil_Converter.jsx not found in current folder!
    pause
    exit /b 1
)

:: Request Administrator privileges if not elevated
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo Requesting Administrator privileges to copy into Program Files...
    powershell -Command "Start-Process cmd -ArgumentList '/c \"\"%~f0\"\"' -Verb RunAs"
    exit /b
)

:: Check if Photoshop 2026 folder exists
if not exist "%TARGET_DIR%" (
    echo Target folder not found: %TARGET_DIR%
    echo Searching for other Photoshop installations...
    
    for /d %%D in ("C:\Program Files\Adobe\Adobe Photoshop*") do (
        if exist "%%D\Presets\Scripts" (
            set "TARGET_DIR=%%D\Presets\Scripts"
            goto :found
        )
    )
    echo Could not locate Adobe Photoshop Scripts directory automatically.
    pause
    exit /b 1
)

:found
echo Copying script and logo to:
echo %TARGET_DIR%
echo.

copy /y "%SOURCE%" "%TARGET_DIR%\Sentamil_Converter.jsx" >nul
if exist "%LOGO_SRC%" (
    copy /y "%LOGO_SRC%" "%TARGET_DIR%\LOGO.png" >nul
)

if %errorlevel% equ 0 (
    echo [SUCCESS] Sen-Tamil Converter by Nexus Path Studios installed!
    echo.
    echo Next steps:
    echo 1. Open or restart Adobe Photoshop.
    echo 2. Go to: File ^> Scripts ^> Sentamil_Converter
    echo 3. The converter dialog with Nexus Path Studios logo will open instantly!
) else (
    echo [ERROR] Failed to copy script. Please run as Administrator.
)

echo.
pause
