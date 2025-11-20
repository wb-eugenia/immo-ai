# Script pour initialiser la base de données D1 en local

Write-Host "Initialisation de la base de données D1 locale..." -ForegroundColor Green

# Lit le fichier SQL
$sqlFile = Join-Path $PSScriptRoot "..\migrations\0001_initial_schema.sql"
$sqlContent = Get-Content $sqlFile -Raw

# Exécute le SQL via wrangler
Write-Host "Application des migrations..." -ForegroundColor Yellow
wrangler d1 execute immo-ai-db --local --command $sqlContent

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Base de données initialisée avec succès!" -ForegroundColor Green
} else {
    Write-Host "✗ Erreur lors de l'initialisation" -ForegroundColor Red
    exit 1
}
