# Script PowerShell pour initialiser la base de données D1 locale

Write-Host "📦 Initialisation de la base de données D1 locale...`n" -ForegroundColor Cyan

$sqlFile = Join-Path $PSScriptRoot "..\migrations\0001_initial_schema.sql"

if (-not (Test-Path $sqlFile)) {
    Write-Host "❌ Fichier SQL introuvable: $sqlFile" -ForegroundColor Red
    exit 1
}

Write-Host "📝 Lecture du fichier SQL..." -ForegroundColor Yellow
$sqlContent = Get-Content $sqlFile -Raw

# Divise le SQL en commandes individuelles (séparées par ;)
$commands = $sqlContent -split ';' | Where-Object { $_.Trim() -ne '' -and $_.Trim() -notmatch '^--' }

Write-Host "📝 Application du schéma SQL...`n" -ForegroundColor Yellow

foreach ($command in $commands) {
    $cleanCommand = $command.Trim()
    if ($cleanCommand -ne '' -and $cleanCommand -notmatch '^--') {
        try {
            Write-Host "  → Exécution: $($cleanCommand.Substring(0, [Math]::Min(50, $cleanCommand.Length)))..." -ForegroundColor Gray
            wrangler d1 execute immo-ai-db --local --command="$cleanCommand" 2>&1 | Out-Null
        } catch {
            Write-Host "  ⚠️  Erreur sur: $($cleanCommand.Substring(0, [Math]::Min(50, $cleanCommand.Length)))" -ForegroundColor Yellow
        }
    }
}

Write-Host "`n✅ Base de données initialisée avec succès !`n" -ForegroundColor Green
Write-Host "💡 Pour démarrer le worker en local:" -ForegroundColor Cyan
Write-Host "   npm run dev:worker`n" -ForegroundColor White
Write-Host "💡 Pour démarrer le frontend:" -ForegroundColor Cyan
Write-Host "   npm run dev`n" -ForegroundColor White

