---
title: Webmail
description: Lisez et envoyez des e-mails dans le navigateur, depuis la page E-mail ou à l'adresse /webmail/ d'un site web.
---

Le webmail vous permet de lire et d'envoyer des e-mails dans le navigateur. Connectez-vous avec l'adresse e-mail complète et le mot de passe de la boîte mail.

## Webmail du serveur

Sur la page [E-mail](/fr/email/), la section **Webmail** active ou désactive le webmail pour toute la machine. Il s'agit d'un petit programme Go distinct qui écoute sur un port voisin du port du panneau et partage le certificat du panneau.

- Le programme s'arrête après 15 minutes sans utilisation et redémarre lorsque quelqu'un l'ouvre, il n'utilise donc aucune RAM lorsqu'il est inactif.
- La première fois, le panneau télécharge le programme et vérifie sa somme de contrôle avant de l'installer.
- Le panneau ajoute une règle de pare-feu pour le port du webmail lorsque le pare-feu du panneau est activé.
- Le panneau doit être installé sur cette machine, car le webmail utilise son port et son certificat.

## Webmail sur le domaine d'un site web

La carte **Webmail sur ce domaine** de l'onglet Vue d'ensemble du site web active le webmail à l'adresse `/webmail/` du site, sans domaine ni certificat supplémentaire. Elle fonctionne aussi avec des domaines supplémentaires.

Prérequis :

- Le serveur de messagerie et le webmail sont activés sur la page E-mail.
- Le site web dispose de [SSL](/fr/websites/ssl/), car les mots de passe ne doivent pas être saisis sur une connexion non chiffrée.
- Si le site web utilise un [vHost personnalisé](/fr/websites/vhost/), le panneau ne peut pas l'ajouter pour vous. Ajoutez manuellement le bloc `/webmail/` au vHost.

:::caution
Le webmail partage son origine avec le site web. Si le site web présente une vulnérabilité d'exécution de code, une personne ayant le webmail ouvert à cet endroit pourrait voir ses e-mails lus. Activez-le uniquement pour les sites web de confiance.
:::

## Langue

Le webmail est un programme distinct, il ne suit donc pas encore le changement de langue du panneau.
