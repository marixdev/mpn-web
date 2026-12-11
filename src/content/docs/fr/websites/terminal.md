---
title: Terminal
description: Une ligne de commande dans le navigateur, connectée avec le compte propre du site web.
---

L'onglet **Terminal** ouvre une session en ligne de commande dans le navigateur, connectée avec le compte système propre du site web. La session dispose uniquement des permissions de ce compte et ne peut pas accéder aux autres sites web.

## Prérequis

Le terminal nécessite que la connexion SSH/SFTP soit activée pour le site web, voir [SSH/SFTP](/websites/ssh/). Si elle est désactivée, l'onglet affiche un avis avec un lien vers la Vue d'ensemble, où vous pouvez l'activer.

## États de la session

- **Connexion en cours…** puis **Connecté**.
- **Session terminée** : vous avez saisi `exit` ou la session a été fermée.
- **Connexion impossible** : la clé du panneau est généralement défectueuse. Ouvrez la carte SSH/SFTP dans la Vue d'ensemble et cliquez sur **Restaurer la clé**.

Le terminal et le gestionnaire de fichiers se connectent en SSH au serveur lui-même, sur le port d'écoute de sshd. Un port autre que 22, défini par votre hébergeur ou modifié dans [Pare-feu › Ports des services](/firewall/#service-ports), est détecté automatiquement.

Le nombre de terminaux ouverts simultanément est limité. Si le panneau signale un trop grand nombre de terminaux, fermez les anciennes sessions et réessayez.

## Commandes enregistrées et historique

Enregistrez une commande sur une ligne par compte du panneau et par site. Insérez-la, vérifiez-la et appuyez sur Entrée. Les administrateurs consultent la date et l’heure UTC, le compte et la commande soumise à Bash pendant 72 heures au maximum. Les saisies à l’invite propre d’un programme restent hors historique.
