# Laboratoire Galaxy Swiss Bourdin (GSB) — Documentation du projet

> Conception et développement d'une application web de type e-commerce pour le laboratoire pharmaceutique GSB.

| | |
|---|---|
| **Type de projet** | Projet pédagogique (contexte GSB, BTS SIO option SLAM) |
| **Statut** | 🟡 En cours : phase de cadrage, dépôt initialisé le 14/10/2026 |
| **Technologies** | _[à compléter quand elles seront arrêtées]_ |
| **Gestion de versions** | GitHub |
| **Compétences BTS visées** | Développer la présence en ligne de l'organisation · Travailler en mode projet · Mettre à disposition des utilisateurs un service informatique |

> ℹ️ Ce document décrit le projet **à son stade actuel**. Les sections marquées _[à compléter]_ seront remplies au fil du développement.

---

## 1. Contexte de l'organisation

**Galaxy Swiss Bourdin (GSB)** est un laboratoire pharmaceutique fictif, issu de la fusion de plusieurs laboratoires, qui sert de contexte professionnel commun aux projets du BTS SIO. Comme beaucoup d'entreprises après une fusion, GSB doit harmoniser et moderniser ses outils informatiques.

Ce projet s'inscrit dans cette démarche : doter le laboratoire d'une **application web de vente en ligne** de ses produits.

## 2. Objectifs du projet

- Mettre en ligne un **catalogue** des produits du laboratoire.
- Permettre à un client de **constituer un panier** et de **passer commande**.
- Offrir au laboratoire un **espace d'administration** pour gérer les produits, les stocks et les commandes.
- Garantir la **sécurité** des comptes et des données, et le respect du cadre juridique (RGPD, mentions légales, réglementation du commerce en ligne de produits de santé).

## 3. Périmètre fonctionnel envisagé

Les fonctionnalités ci-dessous constituent une **première proposition**, à valider avec le cahier des charges du projet.

| Acteur | Fonctionnalités envisagées |
|---|---|
| Visiteur | Consulter le catalogue, rechercher et filtrer les produits, voir la fiche d'un produit, créer un compte |
| Client | Se connecter, gérer son panier, passer commande, suivre l'état de ses commandes, gérer son profil |
| Administrateur | Ajouter, modifier ou retirer un produit, gérer les stocks, traiter les commandes, gérer les comptes |

### Parcours d'achat cible

```mermaid
flowchart LR
    A[Catalogue] --> B[Fiche produit]
    B --> C[Ajout au panier]
    C --> D[Panier]
    D --> E{Connecté ?}
    E -- Non --> F[Connexion / inscription]
    F --> G[Validation de la commande]
    E -- Oui --> G
    G --> H[Confirmation et suivi]
```

## 4. Données manipulées (première ébauche)

```mermaid
erDiagram
    CLIENT ||--o{ COMMANDE : passe
    COMMANDE ||--|{ LIGNE_COMMANDE : contient
    PRODUIT ||--o{ LIGNE_COMMANDE : figure_dans
    CATEGORIE ||--o{ PRODUIT : regroupe
```

_[À compléter : modèle conceptuel détaillé une fois le cahier des charges validé.]_

## 5. Organisation et planning

| Étape | Contenu | Statut |
|---|---|---|
| 1. Cadrage | Analyse du contexte GSB, rédaction du besoin | 🟡 En cours |
| 2. Conception | Cahier des charges, maquettes, modèle de données | ⚪ À faire |
| 3. Développement | Catalogue, panier, commandes, administration | ⚪ À faire |
| 4. Tests | Tests fonctionnels et de sécurité | ⚪ À faire |
| 5. Déploiement | Mise en ligne et documentation utilisateur | ⚪ À faire |

## 6. État d'avancement

- ✅ Dépôt Git créé et projet défini (application web e-commerce).
- 🟡 Analyse du besoin et choix techniques en cours.
- ⚪ Développement non commencé.

## 7. Ce que ce projet doit me permettre de démontrer

- Conduire un projet de A à Z : du besoin à la mise en production.
- Concevoir une base de données adaptée à un processus de vente (commandes, lignes de commande, stocks).
- Sécuriser une application qui manipule des comptes clients et des commandes.
- Prendre en compte le cadre juridique de la vente en ligne.
