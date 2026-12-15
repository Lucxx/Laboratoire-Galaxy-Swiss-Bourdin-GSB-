# GSB – Front React

## Lancer le projet
npm install
npm run dev

## Ce qui est fait
- Page de connexion (/connexion) : les comptes sont créés par l'admin, pas d'inscription libre.
- Onglets selon le rôle :
  - client (professionnel de santé) : Catalogue, Panier, Mes commandes, Mon compte
  - admin : Catalogue, Administration (onglets Utilisateurs / Produits / Commandes), Mon compte
  - fournisseur : Catalogue, Mes produits, Mon compte
- Pages protégées : sans connexion on est renvoyé vers /connexion (components/RouteProtegee.jsx).
- Première connexion : l'utilisateur doit changer son mot de passe avant d'accéder au reste.
- Panier : ajout, +/-, suppression, totaux HT / TVA / TTC, validation = création d'une commande.
- Catalogue : recherche par nom et filtre par catégorie.

## Pas encore fait (attend l'API Node.js)
- Les comptes, le panier et les commandes sont stockés dans le localStorage du navigateur.
  Les mots de passe sont en clair dans src/data.js : c'est provisoire, ils seront vérifiés et hachés côté serveur.
- Admin et fournisseur : affichage seulement (création / modification / suppression à venir).

## Comptes de test
| Email | Mot de passe | Rôle |
|---|---|---|
| admin@gsb.fr | admin123 | admin |
| medecin@gsb.fr | medecin123 | client (1re connexion) |
| pharmacie@gsb.fr | pharma123 | client |
| fournisseur@gsb.fr | fournisseur123 | fournisseur |

Pour remettre les données à zéro : vider le localStorage du navigateur (F12 > Application > Local Storage).

## Nommage
Classes CSS et variables nommées "nomfichier__action" (ex : header__nav, connexion__email, panier__totalHT).
Seules les classes communes à toutes les pages gardent un nom simple (container, btn, section, page-title, message, tableau).
