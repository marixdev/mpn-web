---
title: E-mail
description: Votre propre serveur de messagerie avec Postfix, Dovecot et OpenDKIM ; domaines, boîtes aux lettres et alias.
---

![La page E-mail du panneau](../../../../assets/screenshots/en/email.png)

La page **E-mail** gère le serveur de messagerie à l'échelle du serveur : il reçoit et envoie le courrier pour les domaines de vos sites web, et les boîtes aux lettres sont lues via IMAP. Le serveur de messagerie n'est installé que lorsque vous l'activez.

## Activer le serveur de messagerie

Une fois activé, le panneau installe Postfix (réception et envoi), Dovecot (boîtes aux lettres, IMAP) et OpenDKIM (signature). Ces trois services utilisent environ 40 à 80 Mo de RAM. La désactivation arrête les services et conserve les boîtes aux lettres et les clés DKIM.

1. Saisissez le **Nom du serveur de messagerie**, par exemple `mail.example.com`.
2. Faites pointer son enregistrement **A** vers l'IP du serveur, et définissez le **PTR** (DNS inverse) de l'IP avec ce même nom chez votre hébergeur.
3. Cliquez sur **Activer le serveur de messagerie**.

Le panneau ouvre les ports de messagerie dans le pare-feu si le pare-feu du panneau est activé. De nombreux fournisseurs de VPS bloquent le port 25 sortant. Demandez-leur de l'ouvrir si le courrier ne part pas.

Si Exim, Sendmail ou OpenSMTPD occupe le port 25 sur la machine, supprimez-le d'abord.

## Certificat TLS

Le certificat initial est auto-signé, les applications de messagerie afficheront donc un avertissement. Cliquez sur **Obtenir un certificat Let's Encrypt** pour le nom du serveur de messagerie avant toute utilisation réelle. Cela nécessite que l'enregistrement A soit correct et que Nginx fonctionne sur le port 80. Le panneau le renouvelle automatiquement.

## Domaines de messagerie

Ajoutez un domaine dans **Domaines de messagerie**. Le panneau crée une clé DKIM et affiche les enregistrements DNS à ajouter (MX, SPF, DKIM, DMARC). DMARC démarre en mode surveillance (`p=none`).

Si le domaine utilise Cloudflare, consultez [Ajouter le DNS via Cloudflare](/fr/email/cloudflare/).

## Boîtes aux lettres et alias

Vous pouvez aussi gérer les boîtes aux lettres et les alias dans l'onglet **E-mail** de chaque site web.

- **Boîtes aux lettres** : un nom, un mot de passe de 10 à 128 caractères (le panneau ne stocke qu'un hachage) et une taille maximale facultative.
- **Alias** : le courrier envoyé à un alias est transféré à 20 adresses de destination au maximum, y compris des adresses sur d'autres domaines.
- La suppression d'un domaine retire du panneau toutes ses boîtes aux lettres et tous ses alias. Cochez la case supplémentaire pour supprimer aussi le courrier stocké sur le disque.

### Créer des boîtes aux lettres à partir d'un fichier

Dans l'onglet **E-mail** du site web, le formulaire de nouvelle boîte aux lettres commence par un mot de passe aléatoire modifiable. Pour une création en masse, importez un seul fichier CSV UTF-8, Excel `.xlsx` ou TXT UTF-8 contenant jusqu'à 50 boîtes aux lettres, d'une taille maximale de 256 Kio. Utilisez `address,password,quota_mb` dans le CSV ou la première feuille Excel, ou une adresse par ligne dans le TXT. Utilisez des noms locaux ou des adresses complètes appartenant au domaine de messagerie du site web. Laissez les mots de passe vides pour les générer, et copiez les mots de passe générés depuis les résultats avant de quitter la page.

## Paramètres du client de messagerie

- **Entrant (IMAP)** : le nom de votre serveur de messagerie, port 993 (SSL/TLS).
- **Sortant (SMTP)** : port 465 (SSL/TLS) ou 587 (STARTTLS).
- Le nom d'utilisateur est l'adresse e-mail complète.

Suite : [Webmail](/fr/email/webmail/).
