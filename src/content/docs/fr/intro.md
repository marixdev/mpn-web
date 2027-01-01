---
title: Introduction
description: "Qu'est-ce que Mini Panel : un panneau de contrôle VPS léger, dans un seul binaire Go, pour les sites web, les bases de données, les e-mails, le SSL et les sauvegardes."
---

## Support et limites de 1.5.0

- 256 Mio de RAM au minimum ; 512 Mio recommandés. À 256 Mio, sites statiques, proxy inverse, PHP et CLI SQLite ; gestion des bases, services lourds et applications en arrière-plan masqués. 128 Mio non pris en charge officiellement.
- Alpine Linux 3.25 (amd64/arm64) utilise OpenRC et des paquets musl natifs. HTTPS du panneau sur 2610 fixe ; publication web (80/443) activée par défaut, SSH/SFTP distinct. MySQL et PageSpeed absents sur Alpine ; MariaDB, PostgreSQL et Valkey (protocole Redis) sur le profil complet.

Mini Panel (`mpn`) est un panneau d'administration de serveur web écrit en Go et livré sous la forme d'un seul binaire. Il est conçu pour les VPS aux ressources limitées (à partir de 256 MiB de RAM), sans conteneurs ni environnement d'exécution Go séparé.

## Ce que Mini Panel gère

- **Sites web** : PHP, Node.js, Python, Go / binaire Linux, statique, reverse proxy. Chaque type dispose de son propre onglet de paramètres.
- **Bases de données** : MariaDB, MySQL ou PostgreSQL, avec un compte dédié pour chaque base de données et un accès depuis le navigateur via phpMyAdmin ou Adminer.
- **Redis / Memcached** : Redis et Memcached avec des sockets privés, des utilisateurs de site distincts et des limites de mémoire configurables.
- **E-mail** : Postfix + Dovecot + OpenDKIM, avec un webmail par domaine.
- **SSL** : Let's Encrypt avec renouvellement automatique, ou votre propre certificat.
- **Sauvegardes** : sauvegardes automatiques nocturnes, les 7 plus récentes sont conservées, copiées hors site vers Google Drive, S3, Backblaze B2, SFTP, WebDAV ou FTP.
- **Pare-feu** : utilise nftables et garde les ports SSH et du panneau ouverts dans ses règles par défaut.
- **Sécurité** : ModSecurity et fail2ban, ainsi que des analyses YARA optionnelles qui signalent les fichiers PHP et JavaScript suspects sans les supprimer.
- **Surveillance** : CPU, mémoire, disque et réseau en temps réel.

## À qui s'adresse Mini Panel

Mini Panel s'adresse aux personnes qui gèrent elles-mêmes un ou quelques petits VPS et veulent y héberger des sites web, des bases de données et des e-mails sans taper de commandes pour chaque tâche. Le panneau prend en charge le travail courant : création de sites web, émission de certificats SSL, sauvegardes, ouverture de ports du pare-feu et lecture des journaux.

Mini Panel est conçu pour consommer peu de mémoire. Le panneau lui-même n'a besoin ni de MySQL ni de PHP. L'installation nécessite un VPS avec au moins 256 MiB de RAM. Les besoins réels en mémoire dépendent des sites web et des services que vous exécutez.

## Aperçu de l'architecture

Le panneau est divisé en deux parties distinctes :

1. **`mpn-web`** : s'exécute sans privilèges root et sert uniquement l'interface HTTP(S).
2. **`mpn-root`** (assistant) : s'exécute en tant que root et lance les véritables commandes système (création de sites web, installation de services...).

Pour les opérations système privilégiées, l'interface web envoie un `ctl.Request` à l'assistant root. La séparation des privilèges réduit la surface d'attaque du processus web.

## Étapes suivantes

- [Installer](/install/) sur votre VPS.
- [Configuration initiale](/setup/) pour créer le compte administrateur.
