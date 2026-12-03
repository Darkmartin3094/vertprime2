# Vertprime

Site multipage français hébergé gratuitement avec GitHub Pages.

## Pages
- `index.html` : accueil
- `apropos.html` : présentation
- `client.html` : inscription et connexion (nécessite Supabase)
- `admin.html` : tableau de bord protégé par rôle
- `contact.html` : contact

## Déploiement
Le workflow GitHub Actions dans `.github/workflows/pages.yml` publie le site à chaque push sur `main`. Dans **Settings → Pages → Build and deployment**, la source doit être **GitHub Actions**.

## Activation de la base de données
1. Créer un projet Supabase (offre gratuite disponible selon les limites du fournisseur).
2. Dans SQL Editor, exécuter le fichier `supabase-schema.sql`.
3. Copier l'URL du projet et la clé publique anon dans `supabase-config.js`.
4. Créer un compte depuis `client.html`, puis confirmer l'adresse courriel.
5. Dans Supabase SQL Editor, attribuer le rôle administrateur au compte propriétaire avec la requête commentée à la fin de `supabase-schema.sql`, en remplaçant le courriel.

**Sécurité :** ne jamais publier la clé `service_role`, un mot de passe, ni des secrets dans GitHub. La clé anon est publique et l'accès est contrôlé par les politiques RLS. Faire auditer les règles avant de collecter de vrais renseignements personnels. La page d'administration ne doit pas être considérée comme une solution de conformité ou de sécurité certifiée.

## Limites actuelles
Les pages et les fichiers de préparation de base de données sont ajoutés, mais la base Supabase n'est pas créée ni connectée. Les inscriptions ne sont donc pas encore enregistrées en ligne. Aucun catalogue, paiement, commande ou expédition n'est activé. Vérifier les exigences légales, d'âge, de confidentialité et de licence avant toute activité réglementée.
