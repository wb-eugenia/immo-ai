# Script de création et déploiement automatique
# Ce script crée le repository GitHub et pousse le code

Write-Host "=== Création et Déploiement Automatique ===" -ForegroundColor Cyan
Write-Host ""

$GITHUB_USER = "wb-eugenia"
$REPO_NAME = "immo-ai"

Write-Host "1. Vérification de l'état Git..." -ForegroundColor Yellow
git status

Write-Host "`n2. Configuration de la branche main..." -ForegroundColor Yellow
git branch -M main

Write-Host "`n3. Ajout du remote GitHub..." -ForegroundColor Yellow
git remote remove origin 2>$null
git remote add origin "https://github.com/$GITHUB_USER/$REPO_NAME.git"

Write-Host "`n4. Vérification du remote..." -ForegroundColor Yellow
git remote -v

Write-Host "`n=== ÉTAPES MANUELLES NÉCESSAIRES ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "Pour créer le repository GitHub, vous avez 2 options:" -ForegroundColor White
Write-Host ""
Write-Host "OPTION 1 - Via le web (RAPIDE - 30 secondes):" -ForegroundColor Green
Write-Host "1. Allez sur: https://github.com/new" -ForegroundColor Yellow
Write-Host "2. Repository name: $REPO_NAME" -ForegroundColor Yellow
Write-Host "3. Ne cochez PAS 'Initialize with README'" -ForegroundColor Yellow
Write-Host "4. Cliquez sur 'Create repository'" -ForegroundColor Yellow
Write-Host ""
Write-Host "OPTION 2 - Via l'API (si vous avez un token GitHub):" -ForegroundColor Green
Write-Host "Exécutez cette commande (remplacez YOUR_TOKEN par votre token):" -ForegroundColor Yellow
Write-Host "curl -H `"Authorization: token YOUR_TOKEN`" https://api.github.com/user/repos -d `"{\`"name\`":\`"$REPO_NAME\`",\`"private\`":false}`"" -ForegroundColor Gray
Write-Host ""
Write-Host "=== APRÈS AVOIR CRÉÉ LE REPOSITORY ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "Exécutez cette commande pour pousser le code:" -ForegroundColor White
Write-Host "git push -u origin main" -ForegroundColor Yellow
Write-Host ""
Write-Host "Puis connectez Cloudflare Pages:" -ForegroundColor White
Write-Host "1. Allez sur: https://dash.cloudflare.com/" -ForegroundColor Yellow
Write-Host "2. Pages > immo-ai > Connect to Git" -ForegroundColor Yellow
Write-Host "3. Sélectionnez votre repository" -ForegroundColor Yellow
Write-Host "4. Configurez le build (voir DEPLOY_NOW.md)" -ForegroundColor Yellow
Write-Host ""

