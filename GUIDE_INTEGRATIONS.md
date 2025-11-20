# Guide de Connexion - WhatsApp et Instagram

Ce guide vous explique comment obtenir les credentials nécessaires pour connecter WhatsApp et Instagram à votre plateforme Immo AI.

## 📋 Configuration de la Politique de Confidentialité pour Meta Developer

### Pourquoi c'est nécessaire ?

Meta Developer exige une URL de politique de confidentialité accessible publiquement pour toutes les applications qui utilisent WhatsApp Business API et Instagram Messaging API. Cette politique doit expliquer comment vous collectez, utilisez et partagez les données des utilisateurs.

### ✅ Votre politique de confidentialité est déjà configurée !

Votre application Immo AI dispose déjà d'une page de politique de confidentialité complète et conforme aux exigences de Meta, accessible à l'URL :

```
https://votre-domaine.com/privacy
```

ou en développement local :

```
http://localhost:3000/privacy
```

### 📝 Comment utiliser cette URL dans Meta Developer

1. **Allez dans votre application Meta**
   - Connectez-vous sur [Meta for Developers](https://developers.facebook.com/)
   - Sélectionnez votre application

2. **Accédez aux paramètres de l'application**
   - Allez dans **"Configuration"** > **"Paramètres de base"**
   - Faites défiler jusqu'à la section **"Politique de confidentialité"**

3. **Ajoutez l'URL de votre politique**
   - Dans le champ **"URL de la politique de confidentialité"**, entrez :
     ```
     https://votre-domaine.com/privacy
     ```
   - Remplacez `votre-domaine.com` par votre domaine de production

4. **Vérifiez que la page est accessible**
   - La page doit être accessible publiquement (sans authentification)
   - Elle doit être en HTTPS en production
   - Elle doit contenir des informations sur :
     - Les données collectées via WhatsApp/Instagram
     - Comment ces données sont utilisées
     - Le partage de données avec Meta
     - Les droits des utilisateurs

5. **Sauvegardez**
   - Cliquez sur **"Enregistrer les modifications"**
   - Meta vérifiera automatiquement que l'URL est accessible

### ⚠️ Points importants

- **Accessibilité** : La page doit être accessible sans authentification
- **HTTPS requis** : En production, utilisez HTTPS (Meta le requiert)
- **Contenu à jour** : Assurez-vous que la politique mentionne WhatsApp et Instagram
- **Langue** : La politique est en français, ce qui est acceptable pour Meta

### 🔍 Vérification

Après avoir ajouté l'URL, Meta peut prendre quelques minutes pour vérifier. Si vous rencontrez des problèmes :

1. Vérifiez que l'URL est accessible publiquement
2. Vérifiez que la page contient les sections requises (WhatsApp/Instagram)
3. Assurez-vous que le site utilise HTTPS en production
4. Contactez le support Meta si le problème persiste

---

## 📱 Connexion WhatsApp

## 📱 Connexion WhatsApp

### Prérequis
- Un compte Meta Business (Facebook Business)
- Un numéro de téléphone WhatsApp Business vérifié

### Étapes détaillées

#### 1. Créer une application Meta
1. Allez sur [Meta for Developers](https://developers.facebook.com/)
2. Connectez-vous avec votre compte Facebook Business
3. Cliquez sur **"Mes applications"** > **"Créer une application"**
4. Sélectionnez le type **"Business"**
5. Remplissez les informations de votre application

#### 2. Configurer WhatsApp Business API
1. Dans votre application Meta, allez dans **"Ajouter des produits"**
2. Recherchez et ajoutez **"WhatsApp"**
3. Suivez les étapes de configuration :
   - Acceptez les conditions d'utilisation
   - Configurez votre numéro de téléphone WhatsApp Business
   - Vérifiez votre numéro (vous recevrez un code par SMS)

#### 3. Obtenir les credentials
1. Dans le menu WhatsApp, allez dans **"API Setup"** ou **"Configuration API"**
2. Vous trouverez :
   - **Phone Number ID** : L'ID de votre numéro WhatsApp Business (ex: `123456789012345`)
   - **Access Token** : Le token d'accès temporaire (commence par `EAA...`)
   
   ⚠️ **Important** : Le token temporaire expire après quelques heures. Pour un token permanent :
   - Allez dans **"Configuration"** > **"Outils"** > **"Accès système"**
   - Créez un token système avec les permissions `whatsapp_business_messaging` et `whatsapp_business_management`

#### 4. Configurer le webhook
1. Dans votre application Meta, allez dans **"Configuration"** > **"Webhooks"**
2. Cliquez sur **"Configurer"** pour WhatsApp
3. URL du callback : `https://votre-worker.workers.dev/api/webhook/whatsapp`
4. Abonnez-vous aux événements :
   - `messages`
   - `messaging_postbacks`
5. Pour la vérification, Meta enverra une requête GET avec un paramètre `hub.verify_token`. Votre backend doit répondre avec le `hub.challenge` si le token correspond.

### Informations à saisir dans l'interface
- **Phone Number ID** : L'ID de votre numéro WhatsApp Business
- **Access Token** : Votre token d'accès WhatsApp (temporaire ou système)

---

## 📷 Connexion Instagram

### Prérequis
- Un compte Meta Business (le même que pour WhatsApp)
- Un compte Instagram Business ou Creator connecté à une Page Facebook
- La même application Meta que celle utilisée pour WhatsApp

### Étapes détaillées

#### 1. Vérifier que votre application Meta a Instagram
1. Dans votre application Meta (la même que pour WhatsApp), allez dans **"Ajouter des produits"**
2. Si Instagram n'est pas déjà ajouté, recherchez et ajoutez **"Instagram"**
3. Acceptez les conditions d'utilisation

#### 2. Connecter votre compte Instagram
1. Dans le menu Instagram, allez dans **"Configuration de base"**
2. Cliquez sur **"Ajouter ou supprimer des comptes Instagram"**
3. Connectez votre compte Instagram Business ou Creator
4. Assurez-vous que votre compte Instagram est connecté à une Page Facebook

#### 3. Obtenir le Page ID
1. Allez sur [Facebook Graph API Explorer](https://developers.facebook.com/tools/explorer/)
2. Sélectionnez votre application dans le menu déroulant
3. Dans le champ de requête, entrez : `me/accounts`
4. Cliquez sur **"Exécuter"**
5. Vous verrez une liste de vos pages. Trouvez la page connectée à Instagram
6. Le **Page ID** est l'identifiant numérique de cette page (ex: `123456789012345`)

   **Alternative** : Vous pouvez aussi trouver le Page ID dans :
   - Les paramètres de votre Page Facebook > **"À propos"** > **"ID de la page"**
   - Ou dans l'URL de votre page : `facebook.com/PageID`

#### 4. Obtenir l'Access Token
1. Dans [Graph API Explorer](https://developers.facebook.com/tools/explorer/), sélectionnez votre application
2. Dans **"Permissions"**, ajoutez :
   - `instagram_basic`
   - `instagram_manage_messages`
   - `pages_messaging`
   - `pages_read_engagement`
3. Cliquez sur **"Générer un token d'accès"**
4. Sélectionnez la page connectée à Instagram
5. Copiez le token généré (commence par `EAA...`)

   ⚠️ **Important** : Ce token expire après quelques heures. Pour un token permanent :
   - Allez dans **"Configuration"** > **"Outils"** > **"Accès système"**
   - Créez un token système avec les permissions nécessaires
   - Ou utilisez un token de page long terme (60 jours)

#### 5. Configurer le webhook
1. Dans votre application Meta, allez dans **"Configuration"** > **"Webhooks"**
2. Cliquez sur **"Configurer"** pour Instagram
3. URL du callback : `https://votre-worker.workers.dev/api/webhook/instagram`
4. Abonnez-vous aux événements :
   - `messages`
   - `messaging_postbacks`
   - `messaging_optins`
5. Vérifiez le webhook (même processus que pour WhatsApp)

### Informations à saisir dans l'interface
- **Page ID** : L'ID de votre Page Facebook connectée à Instagram
- **Access Token** : Votre token d'accès avec les permissions Instagram

---

## 🔧 Configuration du Webhook dans votre Backend

Pour que les webhooks fonctionnent correctement, votre backend doit :

1. **Vérifier la signature** (pour la sécurité)
2. **Répondre à la vérification Meta** :
   - Meta envoie une requête GET avec `hub.verify_token` et `hub.challenge`
   - Si le `hub.verify_token` correspond à votre secret, répondez avec `hub.challenge`

Exemple de code pour la vérification :
```typescript
if (request.method === 'GET') {
  const url = new URL(request.url);
  const mode = url.searchParams.get('hub.mode');
  const token = url.searchParams.get('hub.verify_token');
  const challenge = url.searchParams.get('hub.challenge');
  
  if (mode === 'subscribe' && token === env.WEBHOOK_VERIFY_TOKEN) {
    return new Response(challenge, { status: 200 });
  }
  return new Response('Forbidden', { status: 403 });
}
```

---

## ✅ Vérification de la connexion

Après avoir saisi les credentials dans l'interface :

1. **WhatsApp** :
   - Envoyez un message à votre numéro WhatsApp Business
   - Vous devriez recevoir une réponse automatique du chatbot

2. **Instagram** :
   - Envoyez un message à votre compte Instagram Business via Instagram Direct
   - Vous devriez recevoir une réponse automatique du chatbot

---

## 🆘 Dépannage

### WhatsApp
- **Erreur "Invalid phone number"** : Vérifiez que le Phone Number ID est correct
- **Erreur "Invalid access token"** : Le token a peut-être expiré, générez-en un nouveau
- **Pas de réception de messages** : Vérifiez que le webhook est correctement configuré et vérifié

### Instagram
- **Erreur "Invalid page ID"** : Vérifiez que le Page ID correspond à la page connectée à Instagram
- **Erreur "Insufficient permissions"** : Vérifiez que le token a les permissions `instagram_basic` et `instagram_manage_messages`
- **Pas de réception de messages** : 
  - Vérifiez que votre compte Instagram est bien un compte Business ou Creator
  - Vérifiez que le compte est connecté à une Page Facebook
  - Vérifiez que le webhook est correctement configuré

---

## 📚 Ressources utiles

- [Documentation WhatsApp Business API](https://developers.facebook.com/docs/whatsapp)
- [Documentation Instagram Messaging API](https://developers.facebook.com/docs/instagram-api/guides/messaging)
- [Meta for Developers](https://developers.facebook.com/)
- [Graph API Explorer](https://developers.facebook.com/tools/explorer/)

