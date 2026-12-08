---
title: SSL
description: Émettez un certificat Let's Encrypt, installez votre propre certificat, générez une CSR et activez la redirection HTTPS.
---

L'onglet **SSL** d'un site web affiche l'état du certificat et vous permet de l'émettre, de le remplacer ou de le supprimer.

## État actuel

Lorsque le site web dispose déjà de HTTPS, le haut de l'onglet affiche :

- **Source** : Let's Encrypt ou un certificat personnalisé.
- **Émetteur** et **Noms** (les domaines couverts par le certificat).
- **Date d'expiration** et nombre de jours restants. À moins de 30 jours, un badge « Expire bientôt » apparaît.
- Un avertissement si le certificat **ne couvre pas** le domaine principal, ou si la chaîne de certificats **n'est pas approuvée par les navigateurs**.

Les certificats Let's Encrypt se renouvellent automatiquement. Les certificats personnalisés, non : collez donc un nouveau certificat avant l'expiration de l'ancien.

## Obtenir un certificat Let's Encrypt

1. Faites pointer l'enregistrement **A** du domaine vers l'adresse IP du serveur (l'onglet indique le domaine et l'IP à utiliser).
2. Cliquez sur **Issue Let's Encrypt**.

Le panneau vérifie d'abord le DNS. Si l'enregistrement est incorrect, il signale le problème au lieu d'envoyer une requête qui serait rejetée (ce qui évite d'atteindre les limites de nouvelles tentatives de Let's Encrypt).

## Coller votre propre certificat

Utilisez cette option si vous avez acheté un certificat ailleurs. Remplissez trois champs :

- **Certificat** : commence par `-----BEGIN CERTIFICATE-----`.
- **Clé privée** : commence par `-----BEGIN PRIVATE KEY-----`. Laissez vide si le certificat a été signé à partir d'une CSR générée par le panneau.
- **Chaîne intermédiaire** (facultatif).

Le panneau rejette le certificat si la clé ne correspond pas ou si la chaîne n'est pas approuvée. Pour un certificat d'origine Cloudflare ou une autorité de certification privée, cochez **Install even if the chain is not trusted by browsers**.

## Générer une CSR pour acheter un certificat

Ouvrez **No certificate yet? Generate a request (CSR) to buy one**, choisissez l'algorithme (ECDSA ou RSA) et lancez la génération. Le panneau crée la clé privée et la conserve sur le serveur, de sorte qu'elle ne le quitte jamais. Remettez la CSR au vendeur du certificat. Une fois le certificat obtenu, collez-le dans le champ **Certificat** et laissez **Clé privée** vide.

## Rediriger HTTP vers HTTPS

Une fois un certificat installé, la section **Redirection** peut envoyer les visiteurs de `http://` vers `https://`. Recommandé. Lorsqu'elle est désactivée, le site web reste accessible via `http://`.

## Suppression du SSL

**Remove SSL** ramène le site web en HTTP et supprime le certificat et la clé privée du serveur. Un certificat personnalisé collé doit être collé à nouveau si vous souhaitez le réutiliser.

:::note
Si le site web utilise un [vHost personnalisé](/fr/websites/vhost/), le panneau refuse d'activer ou de supprimer le SSL tant que vous n'avez pas rétabli le vHost par défaut.
:::
