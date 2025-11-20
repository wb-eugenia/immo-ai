# 🚀 Guide de Déploiement Rapide

## ✅ Statut Actuel
- ✅ Projet Cloudflare Pages créé : `immo-ai`
- ✅ URL future : `https://immo-ai.pages.dev`
- ✅ Wrangler connecté
- ✅ Repository Git initialisé localement

## 📋 Pour déployer MAINTENANT :

### Étape 1 : Créer un repository sur GitHub

1. Allez sur https://github.com/new
2. Nom du repository : `immo-ai` (ou autre nom)
3. Ne cochez PAS "Initialize with README"
4. Cliquez sur "Create repository"

### Étape 2 : Connecter votre repository local

Exécutez ces commandes (remplacez USERNAME par votre nom d'utilisateur GitHub) :

```bash
git remote add origin https://github.com/USERNAME/immo-ai.git
git branch -M main
git push -u origin main
```

### Étape 3 : Connecter Cloudflare Pages

1. Allez sur https://dash.cloudflare.com/
2. Pages > immo-ai
3. Cliquez sur **"Connect to Git"**
4. Autorisez Cloudflare à accéder à GitHub
5. Sélectionnez votre repository `immo-ai`
6. Configuration :
   - **Build command** : `npm run build && npm run build:pages`
   - **Build output directory** : `.vercel/output/static`
   - **Root directory** : `/`
   - **Node version** : `18`
7. Variables d'environnement :
   - `NEXT_PUBLIC_API_URL` = URL de votre Worker
8. Cliquez sur **"Save and Deploy"**

### Étape 4 : Attendre le déploiement

Cloudflare va :
- Cloner votre repository
- Installer les dépendances
- Builder votre application (dans Linux)
- Déployer sur `https://immo-ai.pages.dev`

---

## 🎯 Alternative : Si vous voulez déployer sans Git

Malheureusement, Next.js nécessite un build spécial pour Cloudflare Pages qui ne fonctionne que sur Linux/Mac. Sur Windows, vous devez :
- Soit utiliser WSL (Windows Subsystem for Linux)
- Soit utiliser l'interface Cloudflare avec Git (recommandé)

---

**Besoin d'aide ?** Dites-moi votre nom d'utilisateur GitHub et je vous donnerai les commandes exactes !

