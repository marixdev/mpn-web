---
title: Hôte virtuel personnalisé
description: Afficher et modifier à la main la configuration Nginx d'un site web.
---

:::note
Les services systemd en arrière-plan, les vHosts bruts et les instructions de journaux systemd concernent Debian/Ubuntu et EL, pas Alpine. Sur Alpine, utiliser les journaux disponibles du site. Seuls les administrateurs globaux peuvent modifier les vHosts bruts.
:::

L'onglet **vHost** affiche la configuration Nginx complète du site web et vous permet de la réécrire lorsque vous avez besoin de règles de réécriture, d'en-têtes ou de locations spécifiques.

## Par défaut et personnalisé

Le badge en haut de l'onglet indique l'état :

- **Par défaut** : configuration générée par le panneau. Les modifications effectuées dans les onglets [Vue d'ensemble](/websites/overview-tab/) et [SSL](/websites/ssl/) la mettent à jour automatiquement.
- **Personnalisé** : après l'enregistrement d'un contenu différent de celui que génère le panneau.

## Modifier la configuration

1. Modifiez le texte dans le champ **Configuration**.
2. Cliquez sur Enregistrer.

Le panneau valide la configuration avec `nginx -t` avant de l'appliquer. Si Nginx signale une erreur, **la configuration en cours d'exécution est conservée** et l'erreur détaillée s'affiche sur la page. La taille maximale est indiquée sous le champ.

:::caution
Si le site web utilise SSL, conservez le bloc `location /.well-known/acme-challenge/` afin que le certificat Let's Encrypt puisse être renouvelé.
:::

## Limites d'une configuration écrite à la main

Nginx ouvre les fichiers de journal en tant que root avant de passer au compte du worker. Le panneau vérifie donc de façon plus poussée une configuration écrite à la main (à partir de la version 1.2.0) :

- `access_log` et `error_log` ne peuvent écrire que dans un fichier situé dans `/var/log/mpn/sites/<website>/` (ou utiliser `off`, `stderr`, `syslog:`).
- Les directives qui lisent d'autres fichiers ou qui affectent l'ensemble de la machine sont refusées : `include` (sauf les fichiers de paramètres de Nginx et du panneau), `load_module`, `ssl_certificate` en dehors des dossiers de certificats du site web, `*_temp_path`, `*_cache_path`, `user`, `pid` et directives similaires.

Le panneau indique la ligne qu'il refuse. Si la configuration écrite à la main d'un site web existant ne respecte pas ces limites, une erreur est signalée à sa prochaine application, jusqu'à ce que vous corrigiez cette ligne.

## Lorsqu'une configuration personnalisée est active

Ces modifications **ne sont pas appliquées automatiquement** à une configuration écrite à la main, et le panneau les refuse tant que vous n'êtes pas revenu à la configuration par défaut :

- le changement de domaine,
- l'activation ou la suppression de SSL,
- la modification de la redirection HTTPS.

Le renouvellement Let's Encrypt continue de fonctionner.

## Rétablir la configuration par défaut

Tant que le vHost est personnalisé, une section **Rétablir la configuration par défaut** apparaît en bas de l'onglet. Son bouton supprime la configuration écrite à la main et laisse le panneau la régénérer. Votre texte personnalisé est perdu : copiez-le d'abord ailleurs si vous en avez encore besoin.
