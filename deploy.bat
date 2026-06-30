@echo off
echo ===================================================
echo   Deploying "Лесное Поместье" to GitHub Pages...
echo ===================================================
echo.

:: 1. Build the project
echo [1/3] Building the project...
call npm run build
if %ERRORLEVEL% neq 0 (
    echo.
    echo ERROR: Build failed. Please fix errors and try again.
    pause
    exit /b %ERRORLEVEL%
)

:: 2. Push source to main branch
echo.
echo [2/3] Pushing source code to main branch...
git add .
git commit -m "Update source code"
git push -u origin main --force
if %ERRORLEVEL% neq 0 (
    echo.
    echo ERROR: Failed to push source to main branch.
    echo Please make sure you are logged into GitHub in your console/terminal.
    pause
    exit /b %ERRORLEVEL%
)

:: 3. Deploy build directory to gh-pages
echo.
echo [3/3] Deploying built site to gh-pages branch...
cd dist
git init
git remote add origin https://github.com/lowavestudio/lesnoe.git
git checkout -b gh-pages
git add .
git commit -m "Deploy to GitHub Pages"
git push -u origin gh-pages --force
cd ..

echo.
echo ===================================================
echo   SUCCESS! The site is deployed.
echo   It will be available shortly at:
echo   https://lowavestudio.github.io/lesnoe/
echo ===================================================
echo.
pause
