---
title: Sauvegardes
description: Sauvegardes nocturnes et manuelles, nombre de copies conservées, restauration, et copie des sauvegardes hors du serveur vers Google Drive, S3, B2, SFTP et 50 autres fournisseurs de stockage.
---

## Support et limites de 1.5.0

- Sauvegardes avec instantanés SQLite cohérents via WAL ; restauration sans écraser un ID existant. Sur Alpine, agent DNS séparé sous OpenRC ; DNS autoritatif exige TCP et UDP 53.

L'onglet **Sauvegardes** gère les sauvegardes des fichiers et des bases de données d'un site web.

## Sauvegardes automatiques

Chaque nuit vers 03h30, chaque site web est sauvegardé. Les sauvegardes sont stockées sur ce serveur (`/var/backups/mpn`), elles **ne vous protègent donc pas si le serveur est perdu**. Activez la [sauvegarde hors site](#sauvegarde-hors-site) ci-dessous.

## Sauvegardes à conserver

La carte **Sauvegardes à conserver** définit le nombre des sauvegardes les plus récentes du site web qui sont conservées, de 1 à 365. La valeur est 7 tant que vous ne la modifiez pas.

- La sauvegarde nocturne, une sauvegarde créée avec **Sauvegarder** et la copie vers le stockage hors site conservent toutes ce nombre de sauvegardes.
- Un nombre plus petit supprime immédiatement les sauvegardes plus anciennes du site web.
- Chaque site web a son propre nombre.

En SSH : `mpn backup keep -site NAME -n 3 -apply` (sans `-n`, la commande affiche le nombre actuel).

## Conservées sur ce serveur

Lorsque la [sauvegarde hors site](#sauvegarde-hors-site) est activée pour un site web, la carte comporte aussi **Conservées sur ce serveur**, de 0 jusqu'au nombre ci-dessus. Les sauvegardes au-delà de cette valeur sont supprimées du serveur, mais seulement après vérification complète de la copie de chacune dans le stockage ; une sauvegarde qui ne peut pas être vérifiée reste en place. Le stockage conserve toujours le nombre total.

- L'enregistrement du nombre lance aussitôt une copie, de sorte que les sauvegardes plus anciennes disparaissent en quelques minutes et non à la nuit suivante. La page ne s'actualise pas d'elle-même : rechargez-la.
- 0 ne garde aucune sauvegarde sur le serveur au-delà de la durée d'une copie. Une sauvegarde dont la copie a échoué reste sur le serveur.
- Si une copie est déjà en cours, le nombre est enregistré et les sauvegardes plus anciennes disparaissent après la copie suivante.

En SSH : `mpn backup local -site NAME -n 2 -apply` (sans `-n`, la commande affiche le nombre actuel). Cela ne fonctionne que pour un site web dont la copie hors site est activée.

## Liste des sauvegardes

Chaque ligne indique **Heure**, **État** (Complète / Incomplète / Illisible), **Contenu** (Fichiers, BDD) et **Taille**.

## Sauvegarder maintenant

Cliquez sur **Sauvegarder** dans la section **Sauvegarder maintenant** pour créer une copie manuelle, par exemple avant de mettre à jour WordPress.

## Restauration

Cliquez sur **Restaurer** sur la copie souhaitée, puis choisissez les fichiers, la base de données ou les deux.

:::caution
La restauration remplace les fichiers et les tables de base de données correspondants sur le serveur par les versions sauvegardées. Les fichiers et les tables créés après la sauvegarde restent en place. Si l'état actuel est important, faites d'abord une nouvelle sauvegarde.
:::

## Sauvegarde hors site

Après chaque sauvegarde nocturne, la nouvelle copie est envoyée vers le stockage que vous choisissez, afin que les sauvegardes survivent à une panne du serveur. La connexion est partagée par tous les sites web ; chaque site web active ou désactive la copie séparément.

### Fournisseurs de stockage

La liste **Choisir le stockage** dispose d'un champ de recherche. Elle propose :

| Stockage | Ce qu'il vous faut |
|---|---|
| **Google Drive** | Un Client ID et un Client secret depuis Google Cloud Console. Voir [Google Drive](#google-drive). |
| **Google Drive (jeton rclone)** | Un jeton obtenu avec `rclone authorize "drive"` sur votre ordinateur. Voir [Obtenir un jeton](#getting-a-token-with-rclone-authorize). |
| **S3** (Cloudflare R2, AWS, Wasabi, DigitalOcean, Linode, Scaleway, Hetzner, IDrive, BizflyCloud, MinIO, Ceph, autre S3) | Access key ID, secret access key, bucket ; le point de terminaison et la région dépendent du fournisseur. Pour Cloudflare R2, le point de terminaison est `https://<account id>.r2.cloudflarestorage.com`. |
| **Backblaze B2** | Key ID et application key, idéalement limitées à un seul bucket. Le bucket doit exister. |
| **SFTP** | Hôte, port, utilisateur, un mot de passe ou une clé privée sans phrase secrète, et la **clé d'hôte** sous la forme `ssh-ed25519 AAAA…` (obtenez-la avec `ssh-keyscan -t ed25519 <host>` sur une machine de confiance). |
| **WebDAV** (Nextcloud, ownCloud, SharePoint…) | L'adresse WebDAV et un compte. Pour Nextcloud, l'adresse est `https://<host>/remote.php/dav/files/<user>/` ; utilisez un mot de passe d'application. |
| **FTP** | Hôte, port, utilisateur, mot de passe. TLS (FTPS) est activé par défaut ; ne le désactivez que si le serveur FTP ne le prend pas en charge, car le mot de passe et les données circulent alors sur le réseau sans chiffrement. |

La liste propose ensuite les autres stockages pris en charge par rclone. Leurs champs sont les options propres à rclone, en anglais.

- **Connexion via un navigateur** (voir [Se connecter à un stockage](#signing-in-to-a-storage)) : Microsoft OneDrive, Dropbox, Box, pCloud, Yandex Disk, Zoho, Jottacloud, Infomaniak kDrive, HiDrive, Huawei Drive, Citrix ShareFile, Put.io, premiumize.me, Google Cloud Storage.
- **Clés, compte ou adresse** : Microsoft Azure Blob Storage, Microsoft Azure Files, Oracle Cloud Object Storage, OpenStack Swift (OVH, Rackspace, Memset, Blomp), QingStor, Akamai NetStorage, Storj, Sia, Mega, Proton Drive, iCloud Drive, Internxt, Koofr (et Digi Storage), Mail.ru Cloud, OpenDrive, PikPak, Pixeldrain, Linkbox, 1Fichier, Gofile, Uloz.to, FileLu, Filen, Files.com, Enterprise File Fabric, Quatrix, Seafile, SugarSync, Internet Archive, Cloudinary, ImageKit, Drime, dosya.dev, Shade, SMB / CIFS (partage Windows, NAS), Hadoop HDFS.

### Connexion

1. Dans l'onglet **Sauvegardes**, sur la carte **Sauvegarde hors site**, sous **Choisir le stockage**, sélectionnez un type et remplissez les champs. **Dossier dans le stockage** est facultatif ; il place les sauvegardes dans un dossier distinct, par exemple `server1`.
2. Cliquez sur **Connecter et tester**. Le panneau écrit un petit fichier, le relit puis le supprime ; la connexion n'est enregistrée que si les trois étapes réussissent. Sinon, il indique l'étape qui a échoué et n'enregistre rien.
3. Pour chaque site web, cliquez sur **Activer la copie**. Vous pouvez aussi cliquer sur **Copier maintenant** pour lancer une copie en arrière-plan.

Les sauvegardes sont stockées sous `mpn-backups/<website>/<time>/`. Le stockage conserve autant de copies que le réglage [Sauvegardes à conserver](#sauvegardes-à-conserver) du site web et supprime les plus anciennes. Une copie interrompue reprend la fois suivante avec ce qui manque.

### Se connecter à un stockage

Pour un stockage qui se connecte via un navigateur (Google Drive, OneDrive, Dropbox, Box, pCloud et les autres de la liste ci-dessus), choisissez-le et cliquez sur **Se connecter à …**. Rien n'a besoin d'être installé sur votre ordinateur.

1. Cliquez sur le lien affiché par le panneau et autorisez l'accès.
2. Le stockage affiche ensuite un code, ou le navigateur affiche une page inaccessible (`localhost:53682`). C'est normal. Copiez le code, ou l'adresse complète depuis la barre d'adresse.
3. Collez-le dans le panneau et cliquez sur **Connecter**. Le panneau teste le stockage avec un petit fichier.

Une connexion peut être terminée jusqu'à l'heure indiquée par le panneau, et peut être annulée. **Utiliser votre propre application** permet de saisir votre propre client ID et secret. Sans cela, la connexion utilise l'application de rclone, partagée par tous les utilisateurs de rclone et que le fournisseur peut ralentir.

Si cela ne fonctionne pas pour un stockage, créez un jeton sur votre propre ordinateur comme décrit ci-dessous et collez-le.

### Obtenir un jeton avec rclone authorize

La connexion ci-dessus suffit à la plupart des utilisateurs. Utilisez un jeton si vous le préférez, ou si la connexion ne fonctionne pas. Un stockage qui se connecte via un navigateur (Google Drive avec un jeton, OneDrive, Dropbox, Box, pCloud…) nécessite un jeton créé sur votre propre ordinateur avec [rclone](https://rclone.org/downloads/). Rien n'a besoin d'être installé sur le serveur.

Les commandes ci-dessous utilisent `drive` (Google Drive). Pour un autre stockage, indiquez son type à la place :

| Stockage | Type |
|---|---|
| Google Drive | `drive` |
| Microsoft OneDrive | `onedrive` |
| Dropbox | `dropbox` |
| Box | `box` |
| pCloud | `pcloud` |
| Yandex Disk | `yandex` |
| Zoho | `zoho` |
| Jottacloud | `jottacloud` |
| Google Cloud Storage | `"google cloud storage"` |

**1. Téléchargez rclone pour votre ordinateur et décompressez-le.**

| Système | Téléchargement |
|---|---|
| Windows (64 bits) | [rclone-current-windows-amd64.zip](https://downloads.rclone.org/rclone-current-windows-amd64.zip) |
| Windows sur ARM | [rclone-current-windows-arm64.zip](https://downloads.rclone.org/rclone-current-windows-arm64.zip) |
| macOS (Apple Silicon : M1, M2…) | [rclone-current-osx-arm64.zip](https://downloads.rclone.org/rclone-current-osx-arm64.zip) |
| macOS (Intel) | [rclone-current-osx-amd64.zip](https://downloads.rclone.org/rclone-current-osx-amd64.zip) |
| Linux (64 bits) | [rclone-current-linux-amd64.zip](https://downloads.rclone.org/rclone-current-linux-amd64.zip) |
| Linux (ARM 64 bits) | [rclone-current-linux-arm64.zip](https://downloads.rclone.org/rclone-current-linux-arm64.zip) |

**2. Ouvrez un terminal dans le dossier décompressé et exécutez rclone authorize.**

- **Windows** : ouvrez le dossier contenant `rclone.exe`, cliquez dans la barre d'adresse, tapez `cmd` et appuyez sur Entrée. Une invite de commandes s'ouvre dans ce dossier. Exécutez :

  ```bat
  rclone.exe authorize "drive"
  ```

- **macOS** : dans Terminal, placez-vous dans le dossier (tapez `cd `, faites glisser le dossier dans la fenêtre, appuyez sur Entrée). La première fois, retirez la quarantaine du téléchargement, puis exécutez rclone :

  ```sh
  xattr -d com.apple.quarantine rclone
  ./rclone authorize "drive"
  ```

- **Linux** : dans un terminal, dans le dossier décompressé :

  ```sh
  chmod +x rclone
  ./rclone authorize "drive"
  ```

  Avec Homebrew (macOS) ou un gestionnaire de paquets, vous pouvez plutôt installer rclone (`brew install rclone`, ou `sudo -v ; curl https://rclone.org/install.sh | sudo bash`) et exécuter `rclone authorize "drive"` depuis n'importe où.

**3. Autorisez l'accès dans le navigateur.**

rclone ouvre votre navigateur. Connectez-vous au compte qui doit contenir les sauvegardes et cliquez sur **Allow**. Le navigateur affiche ensuite *Success!* sur une adresse `http://127.0.0.1:53682/`. Si le navigateur ne s'ouvre pas, copiez le lien `http://127.0.0.1:53682/auth?state=…` affiché dans le terminal dans un navigateur du même ordinateur. Gardez le terminal ouvert jusqu'à ce qu'il affiche le jeton.

**4. Copiez le jeton.**

Le terminal affiche :

```text
Paste the following into your remote machine --->
{"access_token":"ya29.…","token_type":"Bearer","refresh_token":"1//0g…","expiry":"2026-11-25T10:00:00+07:00"}
<---End paste
```

Copiez le JSON de `{` à `}`. Copier aussi les lignes avec des flèches fonctionne : le panneau les supprime.

**5. Collez-le dans le panneau.**

Dans **Choisir le stockage**, ouvrez **Google Drive (jeton rclone)**, collez le JSON dans **OAuth Access Token as a JSON blob** (le champ `token`), laissez les autres champs vides et cliquez sur **Connecter et tester**.

:::note
- Laisser **Google Application Client Id** et **Client Secret** vides utilise la clé partagée de rclone. Cela fonctionne, mais Google limite la vitesse de l'ensemble des utilisateurs de rclone, de sorte que les grosses sauvegardes peuvent être lentes. Pour une vitesse maximale, [créez votre propre client ID](https://rclone.org/drive/#making-your-own-client-id) et exécutez `rclone authorize "drive" "<client id>" "<client secret>"`, puis saisissez les mêmes ID et secret dans le panneau.
- Un jeton obtenu avec `rclone authorize "drive"` donne accès à l'ensemble du Drive. Si le panneau ne doit voir que ses propres fichiers, utilisez plutôt [votre propre client OAuth](#google-drive).
- Le jeton est la clé du compte. Ne l'envoyez à personne ; le panneau le conserve dans un fichier lisible uniquement par root.
:::

### Google Drive

Il existe deux façons de connecter Google Drive :

- **Avec un jeton** (ci-dessus) : la plus rapide, rien à configurer chez Google.
- **Avec votre propre client OAuth** : le panneau ne demande que la portée `drive.file`, il ne voit donc que les fichiers qu'il crée.

Pour votre propre client OAuth :

1. Dans [Google Cloud Console](https://console.cloud.google.com/), créez un projet (ou choisissez-en un).
2. **APIs & Services → Library** : recherchez **Google Drive API** et cliquez sur **Enable**.
3. **APIs & Services → OAuth consent screen** (Google Auth Platform) : choisissez **External**, renseignez le nom de l'application et votre e-mail, et sous **Audience** ajoutez votre compte Google comme **Test user** (ou cliquez sur **Publish app**).
4. **APIs & Services → Credentials → Create credentials → OAuth client ID**, type **TVs and Limited Input devices**. Copiez le **Client ID** et le **Client secret**.
5. Dans le panneau, ouvrez **Google Drive** (et non celui avec « rclone token »), saisissez les deux et cliquez sur **Connecter Google Drive**.
6. Ouvrez l'adresse affichée, connectez-vous à Google et saisissez le code, puis revenez et cliquez sur **J'ai autorisé l'accès**.

:::note
Tant que l'application est en **Testing**, Google met fin à la connexion après 7 jours et la copie s'arrête avec un message demandant de se reconnecter. Publiez l'application (étape 3) pour éviter cela ; Google n'a pas besoin de vérifier une application que vous seul utilisez.
:::

### Restauration depuis le stockage hors site

Cliquez sur **Voir les sauvegardes dans le stockage** pour lister les copies du site web, puis sur **Télécharger sur le serveur** pour celle dont vous avez besoin. Le téléchargement s'exécute en arrière-plan. Le panneau vérifie chaque fichier et n'accepte qu'une sauvegarde signée par cette machine (voir ci-dessous). Une fois téléchargée, restaurez-la depuis la liste en haut de l'onglet comme n'importe quelle autre sauvegarde.

### Signatures des sauvegardes

À partir de la version 1.2.0, le MANIFEST de chaque sauvegarde enregistre le SHA-256 de chaque fichier et une signature HMAC créée avec la clé propre à la machine, `/etc/mpn/backup.key` (lisible uniquement par root). Une personne capable de modifier le stockage ne peut toujours pas glisser une fausse sauvegarde sur votre serveur.

:::caution
Les sauvegardes créées avec la version 1.1.x ou antérieure ne sont pas signées et ne peuvent donc pas être téléchargées depuis le stockage hors site. Les copies présentes sur le serveur se restaurent comme avant. Lors d'un passage à un nouveau serveur, copiez aussi `/etc/mpn/backup.key` si vous voulez y télécharger les anciennes copies.
:::

:::note
Les sauvegardes contiennent à la fois la base de données et les fichiers : ne les copiez que vers un stockage de confiance. Les identifiants du stockage ne sont lisibles que par root.
:::

**Déconnecter** supprime les identifiants du stockage du serveur (pour Google Drive avec votre propre client OAuth, cela révoque aussi l'accès chez Google). Les copies déjà présentes dans le stockage y restent. Cela s'applique à tous les sites web.

## Bases de données PostgreSQL

À partir de la version 1.2.7, les sauvegardes de sites exportent aussi les bases de données PostgreSQL avec `pg_dump` et les restaurent avec `psql`. Le moteur enregistré pour la base de données détermine l'outil utilisé. Restaurez sur un serveur où le moteur de base de données correspondant est installé ; cela ne convertit pas les données PostgreSQL en MySQL ni l'inverse.
