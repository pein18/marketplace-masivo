# subir.ps1
# Atajo para subir cambios a GitHub desde PowerShell
# Ubícalo en: E:\marketplace-masivo\subir.ps1

Set-Location $PSScriptRoot

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  SUBIR CAMBIOS A GITHUB" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Verificar que es un repositorio Git
if (-not (Test-Path ".git")) {
    Write-Host "ERROR: Esta carpeta no es un repositorio Git." -ForegroundColor Red
    Write-Host "Ejecuta primero: git init y git remote add origin ..." -ForegroundColor Yellow
    pause
    exit 1
}

# Pedir mensaje del commit
$mensaje = Read-Host "Escribe el mensaje del commit (Enter para 'actualización')"
if ([string]::IsNullOrWhiteSpace($mensaje)) {
    $mensaje = "actualización"
}

# git add .
Write-Host "`nAgregando archivos..." -ForegroundColor Gray
git add .
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error en 'git add'." -ForegroundColor Red
    pause
    exit 1
}

# git commit
Write-Host "`nHaciendo commit..." -ForegroundColor Gray
git commit -m $mensaje
if ($LASTEXITCODE -ne 0) {
    Write-Host "No hay cambios nuevos para commitear." -ForegroundColor Yellow
}

# Configurar pull para no rebase (evita conflictos de ramas divergentes)
Write-Host "`nConfigurando pull..." -ForegroundColor Gray
git config pull.rebase false

# git pull primero para evitar rechazos
Write-Host "`nDescargando cambios remotos..." -ForegroundColor Gray
git pull origin main --allow-unrelated-histories
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error en 'git pull'. Resuelve conflictos si los hay." -ForegroundColor Red
    pause
    exit 1
}

# git push origin main
Write-Host "`nSubiendo a GitHub..." -ForegroundColor Gray
git push origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error al hacer push." -ForegroundColor Red
    Write-Host "Intenta primero: git pull origin main" -ForegroundColor Yellow
    pause
    exit 1
}

Write-Host "`n✅ Cambios subidos correctamente a GitHub." -ForegroundColor Green
pause
