# Configuration pour Meta Developer - Guide Rapide

## ✅ Ce qui a été configuré

Votre application Immo AI est maintenant prête pour être acceptée par Meta Developer avec :

1. ✅ **Politique de confidentialité complète** - Accessible à `/privacy`
2. ✅ **Sections spécifiques WhatsApp** - Conforme aux exigences Meta
3. ✅ **Sections spécifiques Instagram** - Conforme aux exigences Meta
4. ✅ **Informations sur le partage de données avec Meta** - Inclus
5. ✅ **Droits des utilisateurs** - Conformité RGPD

## 📍 URL de votre Politique de Confidentialité

### En développement local :
```
http://localhost:3000/privacy
```

### En production :
```
https://votre-domaine.com/privacy
```

⚠️ **Important** : Remplacez `votre-domaine.com` par votre domaine réel en production.

## 🔧 Étapes pour configurer dans Meta Developer

### 1. Accéder aux paramètres de l'application

1. Allez sur [Meta for Developers](https://developers.facebook.com/)
2. Connectez-vous avec votre compte
3. Sélectionnez votre application

### 2. Ajouter l'URL de la politique de confidentialité

1. Dans le menu de gauche, cliquez sur **"Configuration"** > **"Paramètres de base"**
2. Faites défiler jusqu'à la section **"Politique de confidentialité"**
3. Dans le champ **"URL de la politique de confidentialité"**, entrez :
   ```
   https://votre-domaine.com/privacy
   ```
4. Cliquez sur **"Enregistrer les modifications"**

### 3. Vérifier l'accessibilité

Meta vérifiera automatiquement que :
- ✅ L'URL est accessible publiquement (sans authentification)
- ✅ La page utilise HTTPS (en production)
- ✅ La page contient les informations requises

## 📋 Contenu de votre politique de confidentialité

Votre politique inclut :

- ✅ **Section WhatsApp** : Données collectées, utilisation, partage avec Meta
- ✅ **Section Instagram** : Données collectées, utilisation, partage avec Meta
- ✅ **Partage de données avec Meta** : Explication claire du partage
- ✅ **Sécurité des données** : Mesures de protection
- ✅ **Droits des utilisateurs** : Conformité RGPD
- ✅ **Conservation des données** : Politique de rétention
- ✅ **Contact** : Informations de contact

## ⚠️ Points importants

### Avant de soumettre à Meta :

1. **Vérifiez l'URL en production**
   - La page doit être accessible sans authentification
   - Utilisez HTTPS (requis par Meta)
   - Testez l'URL dans un navigateur en navigation privée

2. **Personnalisez les informations de contact**
   - Modifiez les emails dans `src/app/privacy/page.tsx` si nécessaire
   - Assurez-vous que les emails sont valides

3. **Vérifiez le nom de l'application**
   - La politique mentionne "Immo AI"
   - Si votre nom est différent, modifiez-le dans la page

## 🚀 Déploiement

### Pour le développement :
```bash
npm run dev
```
Puis accédez à : `http://localhost:3000/privacy`

### Pour la production :

1. **Déployez votre frontend Next.js** (Vercel, Netlify, etc.)
2. **Vérifiez que l'URL fonctionne** : `https://votre-domaine.com/privacy`
3. **Ajoutez l'URL dans Meta Developer** comme expliqué ci-dessus

## 📞 Support

Si vous rencontrez des problèmes :

1. **Vérifiez l'accessibilité** : La page doit être accessible sans login
2. **Vérifiez HTTPS** : Meta requiert HTTPS en production
3. **Vérifiez le contenu** : Assurez-vous que les sections WhatsApp/Instagram sont présentes
4. **Contactez Meta Support** : Si le problème persiste après vérification

## 📚 Ressources

- [Politique de Confidentialité](https://votre-domaine.com/privacy) - Votre page
- [Guide d'intégrations](./GUIDE_INTEGRATIONS.md) - Guide complet WhatsApp/Instagram
- [Meta Developer Documentation](https://developers.facebook.com/docs/development/reference/privacy-policy-url)

---

**Dernière mise à jour** : La politique de confidentialité est automatiquement mise à jour avec la date actuelle.

