---
title: Pare-feu
description: Contrôlez le trafic entrant et bloquez des adresses IP ou des réseaux individuels.
---

![La page Pare-feu](../../../../assets/screenshots/en/firewall.png)

La page **Pare-feu** bloque toutes les connexions vers le serveur, sauf celles que vous autorisez. Le panneau utilise nftables.

## Toujours ouverts

Le port **SSH** et le port du **panneau** (avec phpMyAdmin) sont toujours ouverts et ne peuvent pas être supprimés, vous ne risquez donc pas de vous verrouiller l'accès. Ils sont lus depuis sshd et nginx à chaque chargement des règles : un port SSH autre que 22 défini par votre hébergeur est donc ouvert dès le départ.

## Ports des services

La carte **Ports des services** déplace SSH, le panneau, phpMyAdmin ou le webmail vers un autre port. Saisissez le nouveau port à côté du service, puis cliquez sur **Modifier**. Les règles du pare-feu et les jails fail2ban suivent le changement.

SSH et le panneau changent en deux étapes, afin qu'un port erroné ne vous verrouille jamais l'accès :

1. Le nouveau port s'ouvre à côté de l'ancien. Les deux fonctionnent.
2. Vérifiez le nouveau port. Pour SSH, ouvrez une nouvelle session SSH dessus ; les sessions déjà ouvertes restent ouvertes. Pour le panneau, cliquez sur **Ouvrir le panneau sur le port …**.
3. Fermez l'ancien port : **Ça fonctionne, fermer …** pour SSH, **Fermer le port …** sur la page du panneau ouverte sur le nouveau port. **Annuler, garder l'ancien port** revient en arrière.

Si rien n'est fait pendant 10 minutes, seul l'ancien port est rétabli.

phpMyAdmin et le webmail changent en une seule étape. Déplacer le panneau conserve leurs ports. Un port de webmail défini alors que le webmail est désactivé sera utilisé à son activation. Via le domaine du panneau (`/pma/`, `/webmail/`), le port n'a pas d'importance.

| Service | Ports autorisés |
|---|---|
| SSH | 1 à 65535 |
| Panneau, phpMyAdmin, webmail | 1024 à 65535 |

Les ports utilisés par les sites web (80, 443), la messagerie, MySQL, PHP-FPM, un autre service, un site Node.js ou Python, ou tout autre programme sont refusés.

:::caution
Si votre hébergeur dispose de son propre pare-feu (groupe de sécurité, pare-feu cloud), ouvrez-y le nouveau port avant de le modifier. Le panneau ne peut pas modifier ce pare-feu.
:::

La même opération est possible depuis SSH, utile si le panneau est inaccessible :

```sh
mpn port status
mpn port set -service ssh -port 2222 -apply
mpn port finish -service ssh -apply     # or: mpn port cancel -service ssh -apply
```

Le port SSH est modifié dans `/etc/ssh/sshd_config.d/00-mpn-port.conf`. Les lignes `Port` des autres fichiers sont mises en commentaire, et les fichiers d'origine sont conservés dans `/var/backups/mpn-ssh-port`. Si `sshd -t` rejette le résultat, tous les fichiers sont remis en place. Une configuration dont `ListenAddress` indique son propre port n'est pas modifiée ; modifiez-la à la main.

## Activation

Cliquez sur **Activer le pare-feu**. La première fois, le panneau installe nftables s'il est absent et ouvre les ports 80 et 443 (sites web) ainsi que les ports SSH et du panneau. Le serveur peut toujours accéder normalement à Internet.

**Désactiver le pare-feu** conserve les règles et cesse simplement de les appliquer. Si la machine exécute ufw, désactivez-le d'abord : deux pare-feu ensemble rendent les règles imprévisibles. Sur AlmaLinux, Rocky Linux et CentOS Stream, l'installateur a déjà désactivé firewalld.

## Ajouter une règle

| Champ | Signification |
|---|---|
| **Action** | Autoriser ou Bloquer |
| **Protocole** | TCP, UDP ou les deux |
| **Port** | Un port (`443`), une plage (`8000-8100`), ou vide pour tous les ports |
| **Adresse source** | Une IP (`203.0.113.7`) ou un réseau (`203.0.113.0/24`) ; vide pour toutes les adresses |
| **Note** | Facultative |

Il existe un nombre maximal de règles, affiché à côté du bouton d'ajout.

## Bloquer une adresse

La section **Bloquer une adresse** bloque une IP ou un réseau sur l'ensemble du serveur, par exemple une adresse qui tente de deviner des mots de passe.

:::note
La page affiche votre adresse IP actuelle. Une règle qui bloquerait cette adresse pour SSH ou le panneau est rejetée.
:::
