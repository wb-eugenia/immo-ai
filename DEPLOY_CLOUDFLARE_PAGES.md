# Guide de Déploiement sur Cloudflare Pages

Ce guide vous explique comment déployer votre application Next.js Immo AI sur Cloudflare Pages pour obtenir un nom de domaine gratuit.

## 🎯 Avantages de Cloudflare Pages

- ✅ **Nom de domaine gratuit** : `votre-app.pages.dev`
- ✅ **HTTPS automatique** : Certificat SSL inclus
- ✅ **CDN global** : Performance optimale partout
- ✅ **Déploiements automatiques** : Via Git (GitHub, GitLab, etc.)
- ✅ **Gratuit** : Plan gratuit généreux

## 📋 Prérequis

1. **Compte Cloudflare** (gratuit)
   - Créez un compte sur [cloudflare.com](https://dash.cloudflare.com/sign-up)

2. **Repository Git**
   - Votre code doit être sur GitHub, GitLab ou Bitbucket

3. **Worker déployé**
   - Votre backend Worker doit déjà être déployé sur Cloudflare Workers
   - Notez l'URL de votre Worker (ex: `immo-ai-saas-prod.your-subdomain.workers.dev`)

4. **Dépendances installées**
   ```bash
   npm install
   ```
   ⚠️ **Note** : `@cloudflare/next-on-pages` est installé avec `--legacy-peer-deps` pour résoudre les conflits de versions.

## 🚀 Méthode 1 : Déploiement via l'Interface Cloudflare

### Étape 1 : Préparer le projet

1. **Installer les dépendances** :
```bash
npm install
```

2. **Vérifier que votre Worker est déployé** :
```bash
npm run deploy
```

Notez l'URL de votre Worker, vous en aurez besoin pour la variable d'environnement.

### Étape 2 : Créer le projet sur Cloudflare Pages

1. Allez sur [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Dans le menu de gauche, cliquez sur **"Pages"**
3. Cliquez sur **"Créer un projet"** ou **"Connect to Git"**
4. Connectez votre repository Git (GitHub, GitLab, etc.)
5. Sélectionnez votre repository `Immo_AI`

### Étape 3 : Configurer le build

Dans la configuration du projet, configurez :

- **Nom du projet** : `immo-ai` (ou votre choix)
- **Framework preset** : `Next.js`
- **Build command** : `npm run build && npm run build:pages`
- **Build output directory** : `.vercel/output/static`
- **Root directory** : `/` (racine du projet)

### Étape 4 : Configurer les variables d'environnement

Dans **"Paramètres"** > **"Variables d'environnement"**, ajoutez :

| Variable | Valeur | Exemple |
|----------|--------|---------|
| `NEXT_PUBLIC_API_URL` | URL de votre Worker | `https://immo-ai-saas-prod.your-subdomain.workers.dev` |
| `NODE_VERSION` | Version de Node.js | `18` ou `20` |

⚠️ **Important** : Remplacez `your-subdomain.workers.dev` par l'URL réelle de votre Worker déployé.

### Étape 5 : Déployer

1. Cliquez sur **"Enregistrer et déployer"**
2. Cloudflare va :
   - Cloner votre repository
   - Installer les dépendances
   - Exécuter le build
   - Déployer votre application

### Étape 6 : Obtenir votre URL

Une fois le déploiement terminé, vous obtiendrez une URL comme :
```
https://immo-ai.pages.dev
```

Vous pouvez aussi configurer un nom de domaine personnalisé dans les paramètres.

## 🔧 Méthode 2 : Déploiement via Wrangler CLI

### Étape 1 : Installer les dépendances

```bash
npm install
```

### Étape 2 : Build pour Cloudflare Pages

```bash
npm run build
npm run build:pages
```

### Étape 3 : Déployer avec Wrangler

```bash
# Se connecter à Cloudflare
npx wrangler login

# Créer le projet Pages
npx wrangler pages project create immo-ai

# Déployer
npm run deploy:pages
```

Ou directement :

```bash
npx wrangler pages deploy .vercel/output/static --project-name=immo-ai
```

## 🌐 Configuration d'un nom de domaine personnalisé

### Option 1 : Sous-domaine Cloudflare Pages (gratuit)

Vous obtenez automatiquement : `votre-projet.pages.dev`

### Option 2 : Domaine personnalisé

1. Dans Cloudflare Dashboard > Pages > Votre projet
2. Allez dans **"Paramètres"** > **"Domaines personnalisés"**
3. Cliquez sur **"Configurer un domaine personnalisé"**
4. Entrez votre domaine (ex: `immo-ai.com`)
5. Suivez les instructions pour configurer les DNS

## 🔐 Configuration des variables d'environnement

### Variables requises

Dans Cloudflare Pages > Votre projet > **"Paramètres"** > **"Variables d'environnement"** :

#### Production

| Variable | Description | Exemple |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | URL de votre Worker backend | `https://immo-ai-saas-prod.your-subdomain.workers.dev` |
| `NODE_VERSION` | Version Node.js | `18` |

### Variables optionnelles

Vous pouvez aussi ajouter d'autres variables si nécessaire, mais la plupart sont gérées par le Worker.

## 📝 Mise à jour de la politique de confidentialité

Une fois déployé, mettez à jour l'URL dans Meta Developer :

1. Allez dans [Meta for Developers](https://developers.facebook.com/)
2. Sélectionnez votre application
3. **Configuration** > **Paramètres de base**
4. **URL de la politique de confidentialité** : 
   ```
   https://votre-projet.pages.dev/privacy
   ```
   ou
   ```
   https://votre-domaine.com/privacy
   ```

## 🔄 Déploiements automatiques

Cloudflare Pages se connecte automatiquement à votre repository Git et déploie à chaque push :

- **Push sur `main` ou `master`** → Déploiement en production
- **Pull Request** → Déploiement de prévisualisation

### Configuration Git

Assurez-vous que votre `.gitignore` inclut :
```
node_modules/
.next/
.vercel/
.env.local
.dev.vars
```

## 🧪 Tester localement avant de déployer

```bash
# Build
npm run build
npm run build:pages

# Prévisualiser
npm run preview:pages
```

Cela lancera un serveur local sur `http://localhost:8788` pour tester.

## 🐛 Dépannage

### Erreur : "Build failed"

1. **Vérifiez les logs** dans Cloudflare Dashboard > Pages > Votre projet > Déploiements
2. **Vérifiez Node.js version** : Utilisez Node 18 ou 20
3. **Vérifiez les dépendances** : Assurez-vous que `@cloudflare/next-on-pages` est installé

### Erreur : "API URL not found"

1. Vérifiez que `NEXT_PUBLIC_API_URL` est configuré dans les variables d'environnement
2. Vérifiez que votre Worker est déployé et accessible
3. Testez l'URL du Worker dans un navigateur

### Erreur : "Cannot find module"

1. Vérifiez que toutes les dépendances sont dans `package.json`
2. Vérifiez que `node_modules` n'est pas dans `.gitignore` (ou utilisez `npm ci` dans le build)

## 📊 Monitoring et Analytics

Cloudflare Pages fournit :
- **Analytics** : Visiteurs, pages vues, etc.
- **Web Analytics** : Gratuit et respectueux de la vie privée
- **Logs** : Logs de build et d'erreurs

## 🔗 Liens utiles

- [Documentation Cloudflare Pages](https://developers.cloudflare.com/pages/)
- [Next.js sur Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/)
- [@cloudflare/next-on-pages](https://github.com/cloudflare/next-on-pages)

## ✅ Checklist de déploiement

- [ ] Worker backend déployé sur Cloudflare Workers
- [ ] URL du Worker notée
- [ ] Repository Git prêt
- [ ] Projet créé sur Cloudflare Pages
- [ ] Variables d'environnement configurées
- [ ] Build réussi
- [ ] Application accessible sur `*.pages.dev`
- [ ] URL de politique de confidentialité mise à jour dans Meta Developer
- [ ] Test de l'application (login, dashboard, etc.)

---

**Félicitations !** Votre application est maintenant déployée sur Cloudflare Pages avec un nom de domaine gratuit et HTTPS automatique ! 🎉

