# PowerShell Database Setup Script
param(
    [string]$Password = $(Read-Host -AsSecureString "Enter MySQL root password" | ConvertFrom-SecureString -AsPlainText)
)

Write-Host "Setting up Automation Dashboard Database..." -ForegroundColor Green
Write-Host ""

$MySQLPath = "C:\Program Files\MySQL\MySQL Server 9.5\bin\mysql.exe"

if (-not (Test-Path $MySQLPath)) {
    Write-Host "MySQL not found at: $MySQLPath" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "Creating database and tables..." -ForegroundColor Yellow

try {
    # Execute the schema file directly using input redirection
    $result = cmd /c "`"$MySQLPath`" -u root -p$Password < database\schema.sql 2>&1"
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ Database setup completed successfully!" -ForegroundColor Green
        Write-Host "✅ Team members added to database" -ForegroundColor Green
        Write-Host ""
        Write-Host "Next steps:" -ForegroundColor Cyan
        Write-Host "1. Your backend\.env already has the correct password" -ForegroundColor White
        Write-Host "2. Run: npm run dev" -ForegroundColor White
        Write-Host "3. Open: http://localhost:3000" -ForegroundColor White
    } else {
        Write-Host "❌ Database setup failed!" -ForegroundColor Red
        Write-Host "Error output: $result" -ForegroundColor Red
    }
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Read-Host "Press Enter to continue"