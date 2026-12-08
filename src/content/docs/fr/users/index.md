---
title: Utilisateurs
description: Créez des comptes du panneau pour d'autres personnes et choisissez quels sites web chacune peut consulter, gérer ou contrôler entièrement.
---

![The Users page](../../../../assets/screenshots/en/users.png)

La page **Utilisateurs** permet de créer les comptes que d'autres personnes utilisent pour se connecter au panneau. Un utilisateur ne voit que les sites web qui lui sont attribués, et sur chacun d'eux, il ne fait que ce que son rôle autorise. Le compte administrateur que vous avez créé lors de la [configuration initiale](/fr/setup/) ne figure pas dans cette liste et dispose toujours d'un accès complet.

## Rôles

Chaque site web attribué à un utilisateur a l'un des trois rôles. Chaque rôle inclut tout ce que peut faire le rôle précédent.

| Rôle | Ce que l'utilisateur peut faire sur ce site web |
|---|---|
| **Lecture** | Voit les pages, fichiers, sauvegardes, journaux et l'activité du site web. Ne modifie rien. |
| **Gestion** | Modifie aussi les fichiers, les bases de données, les tâches cron, les [services en arrière-plan](/fr/websites/background/), WordPress et les e-mails. |
| **Complet** | Modifie aussi le SSL, le vHost et le SSH, ouvre le terminal et restaure les sauvegardes. |

Les pages qui concernent tout le serveur, comme Pare-feu, Services, Sécurité, Utilisateurs et Mise à jour, restent réservées à l'administrateur.

## Ajouter un utilisateur

1. Ouvrez **Ajouter un utilisateur**.
2. Saisissez un **Nom d'utilisateur** : lettres minuscules, chiffres, `-` et `_`, en commençant par une lettre.
3. Saisissez le **Mot de passe** deux fois. Il doit comporter au moins 12 caractères.
4. Cliquez sur **Ajouter l'utilisateur**.

Le badge en haut à droite indique le nombre d'utilisateurs existants et le maximum autorisé.

## Modifier un utilisateur

Cliquez sur **Paramètres** sur la ligne de l'utilisateur.

- **Sites web et rôles** : choisissez **Aucun accès**, **Lecture**, **Gestion** ou **Complet** pour chaque site web, puis cliquez sur **Enregistrer les sites web**.
- **Connexion** : **Définir un nouveau mot de passe** attribue un nouveau mot de passe à l'utilisateur.
- **Accès** : **Désactiver** empêche l'utilisateur de se connecter sans supprimer le compte. **Autoriser le navigateur de base de données** permet à l'utilisateur d'ouvrir le navigateur de base de données pour ses sites web. Le désactiver met fin aux sessions de l'utilisateur dans le panneau. Une fenêtre du navigateur de base de données déjà ouverte continue de fonctionner jusqu'à l'expiration de sa connexion temporaire à la base de données, 30 minutes après son ouverture.
- **Supprimer l'utilisateur** : saisissez le nom d'utilisateur pour confirmer, puis cliquez sur **Supprimer l'utilisateur**.

Les actions de chaque utilisateur sont enregistrées sous son nom dans le [journal d'activité](/fr/activity/).
