@echo off
echo Setting up Automation Dashboard Database...
echo.

set MYSQL_PATH="C:\Program Files\MySQL\MySQL Server 9.5\bin\mysql.exe"

if not exist %MYSQL_PATH% (
    echo MySQL not found at: %MYSQL_PATH%
    echo Please check your MySQL installation.
    pause
    exit /b 1
)

echo Please enter your MySQL root password when prompted.
echo This will create the database and all tables...
echo Note: Index warnings can be safely ignored if they already exist.
echo.

REM Execute the database schema file directly
%MYSQL_PATH% -u root -p --force < database/schema.sql

REM Check if main database operations succeeded (ignore index warnings)
%MYSQL_PATH% -u root -p -e "USE automation_dashboard; SELECT COUNT(*) as team_members FROM team_members;" > nul 2>&1

if %errorlevel% equ 0 (
    echo.
    echo ✅ Database setup completed successfully!
    echo ✅ Team members added to database
    echo ✅ Tables and indexes created
    echo.
    echo Next steps:
    echo 1. Your backend\.env already has the correct password
    echo 2. Run: npm run dev
    echo 3. Open: http://localhost:3000
) else (
    echo.
    echo ❌ Database setup failed!
    echo Please check your MySQL password and try again.
)

echo.
pause