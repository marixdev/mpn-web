---
title: Bases de données
description: Créez et supprimez des bases de données, changez les mots de passe des bases et ouvrez phpMyAdmin ou Adminer.
---

## Support et limites de 1.5.0

- SQLite facultatif, sans daemon. Installer dans Services ; sur le profil complet, Site → Bases de données crée, supprime et gère des fichiers privés hors racine web. Modifier lignes/tables, importer/exporter JSON, CSV et SQL INSERT littéral (100 lignes / 64 Kio par import ; export paginé). Pas de SQL arbitraire ni de dump complet ; utiliser les sauvegardes signées.
- Sauvegardes avec instantanés SQLite cohérents via WAL ; restauration sans écraser un ID existant. Sur Alpine, agent DNS séparé sous OpenRC ; DNS autoritatif exige TCP et UDP 53.

L'onglet **Databases** gère les bases de données d'un site web. Chaque base possède son propre utilisateur, qui ne peut accéder qu'à cette base.

## Liste

Le tableau liste chaque **Database and user** (ils partagent le même nom) avec les actions **phpMyAdmin / Adminer**, **Change password** et **Delete**.

## Ajouter une base de données

Le champ **Name (optional)** :

- Vide : utilise le nom du site web, avec `-` remplacé par `_`.
- Un suffixe tel que `shop` : devient `<website-name>_shop`.
- Uniquement des lettres minuscules a-z, des chiffres et des tirets bas. Le nom compte au maximum 32 caractères, préfixe du site web compris.

Cliquez sur **Add database**. Le mot de passe est affiché **une seule fois**, juste après la création. Le système ne le conserve pas, pensez donc à l'enregistrer.

## Changer le mot de passe

L'ancien mot de passe cesse de fonctionner immédiatement. Le fichier de configuration du site web (`wp-config.php`, `.env`...) doit être mis à jour avec le nouveau. Le nouveau mot de passe n'est lui aussi affiché qu'une seule fois.

## Suppression

Cette action supprime la base de données avec toutes ses données ainsi que son utilisateur, et **ne peut pas être annulée**. [Sauvegardez](/websites/backups/) d'abord si les données comptent.

## phpMyAdmin

Cliquez sur **phpMyAdmin** pour ouvrir une session d'administration dans un nouvel onglet. La connexion utilise un compte temporaire disposant de droits sur cette seule base, qui expire après 30 minutes ou lorsque vous vous déconnectez de phpMyAdmin. Le véritable mot de passe de la base n'est pas modifié et n'est stocké nulle part.

## PostgreSQL et gestion dans le navigateur

À partir de la version 1.2.7, installez **PostgreSQL 17 ou 18** depuis **Services**. Il provient des dépôts PGDG et peut coexister avec MariaDB ou MySQL. PostgreSQL écoute uniquement sur les adresses de bouclage (loopback) et utilise l'authentification par mot de passe SCRAM.

Lors de l'ajout d'une base de données, choisissez son serveur. Ce choix est enregistré avec la base et ne peut pas être modifié par la suite ; passer d'un moteur à l'autre nécessite une migration de données distincte. L'onglet Databases affiche le serveur de chaque base.

- **MariaDB / MySQL :** ouvrez **phpMyAdmin**.
- **PostgreSQL :** ouvrez **Adminer**, installé avec PostgreSQL. Le formulaire de connexion autonome d'Adminer est désactivé.

Les deux boutons ouvrent un nouvel onglet avec un compte temporaire limité à la base sélectionnée. Il expire après 30 minutes ou à la déconnexion. Utilisez les identifiants habituels de la base de données du site web dans votre application, et non ce compte temporaire du navigateur.

Le nouveau thème **Harbor** de phpMyAdmin et le style de panneau correspondant d'Adminer offrent des modes clair et sombre. Sur un serveur existant, exécutez `sudo mpn panel migrate -apply` pour installer ou actualiser le thème de phpMyAdmin.

Les sauvegardes PostgreSQL utilisent `pg_dump` ; les restaurations utilisent `psql`. Voir [Sauvegardes](/websites/backups/).
