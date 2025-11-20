# Script de configuration pour le développement local

Write-Host "=== Configuration de l'environnement de développement local ===" -ForegroundColor Cyan

# 1. Vérifier que .dev.vars existe
if (-not (Test-Path ".dev.vars")) {
    Write-Host "`nCréation du fichier .dev.vars..." -ForegroundColor Yellow
    Copy-Item ".dev.vars.example" ".dev.vars" -ErrorAction SilentlyContinue
    Write-Host "✓ Fichier .dev.vars créé. Veuillez le remplir avec vos clés API." -ForegroundColor Green
    Write-Host "  Consultez .dev.vars.example pour voir les variables nécessaires." -ForegroundColor Yellow
} else {
    Write-Host "✓ Fichier .dev.vars existe déjà" -ForegroundColor Green
}

# 2. Vérifier que wrangler.toml est configuré
Write-Host "`nVérification de la configuration wrangler.toml..." -ForegroundColor Yellow
if (Test-Path "wrangler.toml") {
    Write-Host "✓ wrangler.toml trouvé" -ForegroundColor Green
} else {
    Write-Host "✗ wrangler.toml non trouvé!" -ForegroundColor Red
    exit 1
}

# 3. Initialiser la base de données locale
Write-Host "`nInitialisation de la base de données D1 locale..." -ForegroundColor Yellow

# Créer un fichier SQL temporaire avec toutes les commandes
$sqlFile = "migrations\0001_initial_schema.sql"
if (Test-Path $sqlFile) {
    Write-Host "Lecture du fichier de migration: $sqlFile" -ForegroundColor Gray
    
    # Utiliser wrangler d1 migrations apply si disponible
    Write-Host "Application des migrations..." -ForegroundColor Gray
    wrangler d1 migrations apply immo-ai-db --local
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Migrations appliquées avec succès!" -ForegroundColor Green
    } else {
        Write-Host "⚠ Les migrations n'ont pas pu être appliquées automatiquement." -ForegroundColor Yellow
        Write-Host "  Vous pouvez les appliquer manuellement avec:" -ForegroundColor Yellow
        Write-Host "  wrangler d1 execute immo-ai-db --local --file=migrations/0001_initial_schema.sql" -ForegroundColor Gray
    }
} else {
    Write-Host "✗ Fichier de migration non trouvé: $sqlFile" -ForegroundColor Red
}

Write-Host "`n=== Configuration terminée ===" -ForegroundColor Cyan
Write-Host "`nPour démarrer le développement:" -ForegroundColor Yellow
Write-Host "  1. Remplissez .dev.vars avec vos clés API" -ForegroundColor White
Write-Host "  2. Lancez le worker: npm run dev:worker" -ForegroundColor White
Write-Host "  3. Lancez le frontend: npm run dev" -ForegroundColor White
Write-Host "  4. Ou les deux ensemble: npm run dev:all" -ForegroundColor White

