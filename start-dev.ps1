$root = Resolve-Path $PSScriptRoot
$frontend = Join-Path $root "frontend"
$python = Join-Path $root "venv\Scripts\python.exe"

Write-Host "Stopping old dev processes on ports 3000 and 8000..."
foreach ($port in @(3000, 8000)) {
    $connections = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
    foreach ($connection in $connections) {
        Stop-Process -Id $connection.OwningProcess -Force -ErrorAction SilentlyContinue
    }
}

Write-Host "Starting Django backend on http://127.0.0.1:8000"
Start-Process -FilePath $python `
    -ArgumentList @("manage.py", "runserver", "127.0.0.1:8000") `
    -WorkingDirectory $root `
    -RedirectStandardOutput (Join-Path $root "django-server.log") `
    -RedirectStandardError (Join-Path $root "django-server.err.log") `
    -WindowStyle Hidden

Write-Host "Cleaning Next cache and starting frontend on http://localhost:3000"
Start-Process -FilePath "npm.cmd" `
    -ArgumentList @("run", "dev") `
    -WorkingDirectory $frontend `
    -RedirectStandardOutput (Join-Path $frontend "dev-server.log") `
    -RedirectStandardError (Join-Path $frontend "dev-server.err.log") `
    -WindowStyle Hidden

Write-Host "Done. Open http://localhost:3000"
