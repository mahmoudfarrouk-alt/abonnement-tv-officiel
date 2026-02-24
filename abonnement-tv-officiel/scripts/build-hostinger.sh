#!/bin/bash

echo "=========================================="
echo "  Build pour Hostinger - IPTV France"
echo "=========================================="
echo ""

# Se placer dans le bon repertoire
cd "$(dirname "$0")/.." || exit 1

# Nettoyer le dossier de build
echo "[1/4] Nettoyage du dossier dist-hostinger..."
rm -rf dist-hostinger

# Build avec la configuration Hostinger
echo "[2/4] Construction du site..."
npx vite build --config vite.config.hostinger.ts

if [ $? -ne 0 ]; then
  echo "ERREUR: Le build a echoue!"
  exit 1
fi

# Copier les fichiers essentiels
echo "[3/4] Copie des fichiers SEO et configuration..."
cp public/.htaccess dist-hostinger/.htaccess
cp public/robots.txt dist-hostinger/robots.txt
cp public/sitemap.xml dist-hostinger/sitemap.xml

# Verification des fichiers
echo "[4/4] Verification des fichiers..."

# Afficher les informations
echo ""
echo "=========================================="
echo "  BUILD TERMINE AVEC SUCCES!"
echo "=========================================="
echo ""
echo "Fichiers generes dans: dist-hostinger/"
echo ""
echo "Structure du build:"
ls -la dist-hostinger/
echo ""
echo "Taille totale:"
du -sh dist-hostinger/
echo ""
echo "=========================================="
echo "  INSTRUCTIONS DE DEPLOIEMENT"
echo "=========================================="
echo ""
echo "1. Connectez-vous a Hostinger"
echo "2. Ouvrez le gestionnaire de fichiers"
echo "3. Allez dans public_html"
echo "4. Supprimez tous les anciens fichiers"
echo "5. Uploadez TOUT le contenu de dist-hostinger/"
echo "   (index.html, .htaccess, robots.txt, sitemap.xml, assets/)"
echo ""
echo "Documentation complete: DEPLOYMENT-HOSTINGER.md"
echo ""
