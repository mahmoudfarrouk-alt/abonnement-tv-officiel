# Guide de Déploiement sur Hostinger

## Prérequis

- Compte Hostinger avec hébergement web
- Accès au gestionnaire de fichiers ou client FTP (FileZilla)
- Node.js installé localement (pour le build)

## Étape 1 : Générer le Build

### Option A : Avec le script (Linux/Mac)
```bash
chmod +x scripts/build-hostinger.sh
./scripts/build-hostinger.sh
```

### Option B : Manuellement
```bash
# Build du site
npx vite build --config vite.config.hostinger.ts

# Copier les fichiers essentiels
cp public/.htaccess dist-hostinger/
cp public/robots.txt dist-hostinger/
cp public/sitemap.xml dist-hostinger/
```

## Étape 2 : Uploader sur Hostinger

### Via le Gestionnaire de Fichiers Hostinger

1. Connectez-vous à votre compte Hostinger
2. Allez dans **Hébergement** → **Gérer**
3. Cliquez sur **Gestionnaire de fichiers**
4. Naviguez vers `public_html`
5. **Supprimez** tous les fichiers existants (sauf si c'est une mise à jour)
6. Cliquez sur **Uploader** → **Fichiers**
7. Sélectionnez **TOUS** les fichiers du dossier `dist-hostinger/`

### Via FTP (FileZilla)

1. Récupérez vos identifiants FTP dans Hostinger :
   - Hébergement → Gérer → Comptes FTP
2. Connectez-vous avec FileZilla :
   - Hôte : `ftp.votredomaine.fr`
   - Identifiant : (votre identifiant FTP)
   - Mot de passe : (votre mot de passe FTP)
   - Port : 21
3. Transférez le contenu de `dist-hostinger/` vers `public_html/`

## Étape 3 : Vérification

### Structure attendue dans public_html :
```
public_html/
├── .htaccess
├── index.html
├── robots.txt
├── sitemap.xml
└── assets/
    ├── index-[hash].js
    ├── index-[hash].css
    ├── vendor-[hash].js
    └── [images et autres assets]
```

### Tests à effectuer :

1. **Page d'accueil** : `https://abonnement-tv.fr/`
2. **Navigation** : Cliquez sur les liens du menu
3. **Refresh sur une page** : `https://abonnement-tv.fr/abonnements` puis F5
4. **Pages légales** : Vérifiez les liens du footer

## Configuration DNS (si nouveau domaine)

Dans Hostinger → DNS / Nameservers :

```
Type    Nom     Valeur                  TTL
A       @       [IP de votre hébergement]   14400
CNAME   www     abonnement-tv.fr            14400
```

## SSL/HTTPS

Hostinger fournit un SSL gratuit avec Let's Encrypt :

1. Hébergement → Gérer → SSL
2. Cliquez sur **Installer SSL**
3. Sélectionnez votre domaine
4. Attendez l'activation (quelques minutes)

Le fichier `.htaccess` redirige automatiquement HTTP vers HTTPS.

## Dépannage

### Page blanche
- Vérifiez que `index.html` est à la racine de `public_html/`
- Ouvrez la console du navigateur (F12) pour voir les erreurs

### Erreur 404 sur les routes
- Vérifiez que `.htaccess` est bien uploadé
- Le fichier doit commencer par un point (.)
- Vérifiez que mod_rewrite est activé (par défaut sur Hostinger)

### Images non affichées
- Vérifiez que le dossier `assets/` a été uploadé
- Vérifiez les chemins dans la console du navigateur

### Cache
Pour forcer le rechargement après une mise à jour :
- Videz le cache du navigateur (Ctrl+Shift+R)
- Ou attendez l'expiration du cache (configuré dans .htaccess)

## Mises à jour

Pour mettre à jour le site :

1. Effectuez vos modifications
2. Relancez le build : `./scripts/build-hostinger.sh`
3. Uploadez les nouveaux fichiers (remplacer les anciens)

## Fichiers Importants

| Fichier | Description |
|---------|-------------|
| `.htaccess` | Configuration Apache (routing, cache, sécurité) |
| `robots.txt` | Instructions pour les moteurs de recherche |
| `sitemap.xml` | Plan du site pour le SEO |
| `index.html` | Point d'entrée de l'application |
| `assets/` | Fichiers JavaScript, CSS et images |

## Support

- **WhatsApp** : +33 6 80 52 14 83
- **Email** : support@abonnement-tv.fr

---

*Dernière mise à jour : Novembre 2025*
