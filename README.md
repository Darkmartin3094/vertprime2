# VERTPRIME

Application web multipage en français, avec une interface responsive et un thème vert forêt.

## Pages
- `index.html` : accueil
- `apropos.html` : notre approche
- `catalogue.html` : présentation informative (aucune vente activée)
- `client.html` : inscription et connexion Supabase
- `admin.html` : tableau de bord protégé par rôle
- `contact.html` : coordonnées à compléter
- `confidentialite.html` : modèle d'avis de confidentialité à compléter avant collecte de données

## Hébergement
Le dépôt est `Darkmartin3094/vertprime2`. Le workflow GitHub Actions `.github/workflows/pages.yml` publie le site à chaque push sur `main`. Dans **Settings → Pages → Build and deployment**, la source doit être **GitHub Actions**.

## Activation de la base de données
1. Créer un projet Supabase et conserver les identifiants privés en sécurité.
2. Dans SQL Editor, exécuter `supabase-schema.sql`.
3. Copier l'URL du projet et la clé publique **anon** dans `supabase-config.js`.
4. Créer un compte propriétaire via `client.html` et confirmer le courriel.
5. Dans Supabase SQL Editor, attribuer le rôle administrateur au compte propriétaire avec la requête commentée à la fin de `supabase-schema.sql`, en remplaçant le courriel par l'adresse vérifiée.
6. Tester avec un compte client distinct : il ne doit jamais voir la liste des autres comptes.

**Important :** ne jamais publier une clé `service_role`, un mot de passe ou un secret dans GitHub. La clé anon est publique; l'accès doit être protégé par les politiques RLS. Faire auditer le schéma et les politiques avant toute collecte réelle. Compléter et faire vérifier `confidentialite.html` avant l'ouverture des inscriptions.

## État du projet

Le site présente le projet Vertprime à Hawkesbury, Ontario. Les pages publiques et les écrans de portail sont en place. Le site demeure informatif seulement; aucun achat, paiement Interac, commande ou livraison n’est proposé.

## Limites actuelles
La structure web et les écrans sont déposés, mais la base Supabase n'est pas encore créée ni connectée. Les inscriptions en ligne ne fonctionneront pas avant sa configuration. Le catalogue est informatif seulement : aucun produit commercial, panier, paiement, commande ou expédition n'est activé. Toute activité liée au cannabis doit être vérifiée selon les licences, les règles d'âge, les lois de protection des renseignements et les restrictions de chaque territoire.
