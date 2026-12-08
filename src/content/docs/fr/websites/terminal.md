---
title: Terminal
description: Une ligne de commande dans le navigateur, connectée avec le compte propre du site web.
---

L'onglet **Terminal** ouvre une session en ligne de commande dans le navigateur, connectée avec le compte système propre du site web. La session dispose uniquement des permissions de ce compte et ne peut pas accéder aux autres sites web.

Le panneau ne conserve rien de ce que vous saisissez ou voyez dans le terminal.

## Prérequis

Le terminal nécessite que la connexion SSH/SFTP soit activée pour le site web, voir [SSH/SFTP](/fr/websites/ssh/). Si elle est désactivée, l'onglet affiche un avis avec un lien vers la Vue d'ensemble, où vous pouvez l'activer.

## États de la session

- **Connexion en cours…** puis **Connecté**.
- **Session terminée** : vous avez saisi `exit` ou la session a été fermée.
- **Connexion impossible** : la clé du panneau est généralement défectueuse. Ouvrez la carte SSH/SFTP dans la Vue d'ensemble et cliquez sur **Restaurer la clé**.

Le terminal et le gestionnaire de fichiers se connectent en SSH au serveur lui-même, sur le port d'écoute de sshd. Un port autre que 22, défini par votre hébergeur ou modifié dans [Pare-feu › Ports des services](/firewall/#service-ports), est détecté automatiquement.

Le nombre de terminaux ouverts simultanément est limité. Si le panneau signale un trop grand nombre de terminaux, fermez les anciennes sessions et réessayez.
