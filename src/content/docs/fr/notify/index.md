---
title: Alertes Telegram
description: Recevez un message Telegram lorsqu'un serveur ou un site web rencontre un problème, pour une machine ou pour plusieurs.
---

![The Telegram page](../../../../assets/screenshots/en/notify.png)

Mini Panel peut envoyer un message Telegram quand quelque chose ne va pas : un service s'arrête, un site web ne répond plus, le disque se remplit, ou quelqu'un se connecte depuis une nouvelle adresse. Un panneau joue le rôle de **hub**. Il détient le bot, collecte les rapports de vos autres serveurs (les **agents**) et envoie les messages de tous vers une seule conversation.

Les alertes s'exécutent dans leur propre service, `mpn-notify`, et continuent donc de fonctionner pendant que le panneau redémarre ou se met à jour.

## Configurer le hub

1. Dans Telegram, envoyez `/newbot` à [@BotFather](https://t.me/BotFather) et suivez ses instructions. Il vous donne un jeton.
2. Ouvrez **Telegram** dans le menu du panneau. Sous **This machine is the hub**, collez le jeton, donnez un nom à la machine et choisissez la langue des messages.
3. Envoyez `/start` à votre bot. Pour un groupe, ajoutez le bot au groupe et envoyez-y `/start`.
4. Rechargez la page, choisissez la conversation et cliquez sur **Send the alerts to this chat**. Un message de test arrive.

Avec un seul serveur, cela suffit.

## Ajouter d'autres serveurs

1. Sur le hub, sous **Add a machine**, saisissez un nom pour le nouveau serveur et l'adresse du panneau du hub telle que l'autre serveur y accède (par exemple `https://203.0.113.10:2610`). Cliquez sur **Make a pairing code**.
2. Copiez le code. Il n'est affiché qu'une seule fois, ne fonctionne qu'une fois et expire après 1 heure.
3. Sur l'autre serveur, ouvrez **Telegram**, collez le code sous **This machine reports to a hub** et cliquez sur **Connect**.

L'agent envoie un rapport chaque minute. Le code contient l'empreinte du certificat du hub : un certificat auto-signé fonctionne donc, et aucun autre serveur ne peut se faire passer pour le hub. L'autre serveur doit pouvoir joindre le port du panneau du hub en HTTPS.

La page du hub liste chaque machine avec son CPU, sa mémoire, son disque, sa version et son dernier rapport. **Remove the machine** révoque sa clé.

## Ce qui est signalé

| Type | Quand |
| --- | --- |
| Ressources | CPU ou mémoire au-dessus de la limite pendant plusieurs minutes consécutives (par défaut 90 % pendant 5 minutes), disque au-dessus de la limite (par défaut 90 %) |
| Services | nginx, PHP-FPM, la base de données, le courrier ou fail2ban s'arrête |
| Sites web | un site web ne répond pas via nginx, vérifié toutes les 2 minutes |
| Sécurité | une connexion depuis une nouvelle adresse IP, de nombreuses connexions échouées, fail2ban bannit une adresse |
| Opérations | une sauvegarde échoue ou réussit, un certificat arrive bientôt à expiration ou ne se renouvelle pas, une nouvelle version de Mini Panel |
| Changements importants | les entrées marquées Important dans le [journal d'activité](/fr/activity/) |

Un problème doit être constaté lors de deux vérifications consécutives avant d'être envoyé, afin qu'une brève anomalie ne soit pas signalée. Vous recevez un message au début, un rappel toutes les 30 minutes tant qu'il dure, et un message à la fin.

Les limites et les types sont définis une seule fois sur le hub sous **What is reported**. Chaque machine peut avoir ses propres règles : cliquez sur **Edit** à côté d'elle.

## Quand une machine devient silencieuse

- Un agent qui n'a pas envoyé de rapport depuis **3 minutes** est signalé comme perdu, puis de nouveau lorsqu'il revient.
- Lorsque le hub lui-même est hors service, chaque agent s'en aperçoit après 3 minutes et envoie ses alertes directement à Telegram, avec le bot que le hub a partagé. Quand le hub répond de nouveau, l'agent le signale une seule fois.

## Commandes du bot

Envoyez `/status` au bot dans la conversation choisie pour obtenir un résumé de chaque machine. Le bot ne répond qu'à cette conversation.

## Désactiver les alertes

Sous **Turn alerts off**, saisissez `off` et confirmez. Sur le hub, le bot cesse d'envoyer des messages et les rapports des agents échouent ; la liste des agents est conservée. Sur un agent, il cesse d'envoyer des rapports ; supprimez-le sur le hub.

Le jeton est stocké uniquement dans `/etc/mpn/notify.json`, lisible par root. Les agents en conservent une copie pour envoyer directement les alertes lorsque le hub est hors service.
