# Script simple pour initialiser la base de données D1 locale
# Ce script exécute directement les commandes SQL depuis le fichier de migration

$ErrorActionPreference = "Stop"

Write-Host "=== Initialisation de la base de données D1 locale ===" -ForegroundColor Cyan

# Vérifier que nous sommes dans le bon répertoire
if (-not (Test-Path "wrangler.toml")) {
    Write-Host "Erreur: wrangler.toml non trouvé. Assurez-vous d'être dans le répertoire racine du projet." -ForegroundColor Red
    exit 1
}

# Lire le fichier SQL
$sqlFile = "migrations\0001_initial_schema.sql"
if (-not (Test-Path $sqlFile)) {
    Write-Host "Erreur: Fichier de migration non trouvé: $sqlFile" -ForegroundColor Red
    exit 1
}

Write-Host "Lecture du fichier de migration..." -ForegroundColor Yellow
$sqlContent = Get-Content $sqlFile -Raw

# Nettoyer le contenu SQL (enlever les commentaires et lignes vides)
$lines = $sqlContent -split "`n" | Where-Object { 
    $line = $_.Trim()
    $line -ne '' -and -not $line.StartsWith('--')
}

# Reconstruire le SQL sans commentaires
$cleanSql = ($lines | Where-Object { $_.Trim() -ne '' }) -join "`n"

# Diviser en commandes (séparées par ;)
$commands = $cleanSql -split ';' | Where-Object { $_.Trim() -ne '' -and $_.Trim().Length -gt 10 }

Write-Host "Exécution de $($commands.Count) commandes SQL..." -ForegroundColor Yellow

$successCount = 0
$errorCount = 0

foreach ($command in $commands) {
    $command = $command.Trim()
    if ($command -ne '' -and $command.Length -gt 10) {
        $shortCmd = if ($command.Length -gt 60) { $command.Substring(0, 60) + "..." } else { $command }
        Write-Host "  → $shortCmd" -ForegroundColor Gray
        
        $result = wrangler d1 execute immo-ai-db --local --command="$command" 2>&1
        if ($LASTEXITCODE -eq 0) {
            $successCount++
        } else {
            $errorCount++
            Write-Host "    ✗ Erreur" -ForegroundColor Red
            # Ne pas afficher toutes les erreurs pour éviter le spam
        }
    }
}

Write-Host "`n=== Résultat ===" -ForegroundColor Cyan
Write-Host "Commandes réussies: $successCount" -ForegroundColor Green
if ($errorCount -gt 0) {
    Write-Host "Commandes en erreur: $errorCount" -ForegroundColor Yellow
    Write-Host "Note: Certaines erreurs peuvent être normales (ex: table existe déjà)" -ForegroundColor Yellow
}

Write-Host "`nVérification des tables créées..." -ForegroundColor Yellow
$tables = wrangler d1 execute immo-ai-db --local --command="SELECT name FROM sqlite_master WHERE type='table' ORDER BY name;" 2>&1
Write-Host $tables

Write-Host "`n✓ Initialisation terminée!" -ForegroundColor Green

