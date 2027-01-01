---
title: Installation
description: "Installez Mini Panel sur un VPS Debian, Ubuntu, AlmaLinux ou Rocky Linux avec une seule commande, puis mettez-le à jour sur place."
---

:::note
Alpine 3.25 : installer curl avec `apk add curl` si nécessaire. Les sites sont publics par défaut en IPv4 et IPv6 (80/443) ; autoriser ces ports dans le pare-feu du fournisseur. Le port du panneau reste 2610. Sauvegarder avant la mise à jour ; le retour au binaire précédent ne restaure pas toutes les données. Alpine permet de désinstaller Mini Panel via la page de mise à jour ou `mpn uninstall`, avec sauvegarde préalable facultative des sites. Exporter séparément les données de messagerie et DNS.
:::

## Support et limites de 1.5.0

- 256 Mio de RAM au minimum ; 512 Mio recommandés. À 256 Mio, sites statiques, proxy inverse, PHP et CLI SQLite ; gestion des bases, services lourds et applications en arrière-plan masqués. 128 Mio non pris en charge officiellement.
- Alpine Linux 3.25 (amd64/arm64) utilise OpenRC et des paquets musl natifs. HTTPS du panneau sur 2610 fixe ; publication web (80/443) activée par défaut, SSH/SFTP distinct. MySQL absent sur Alpine ; MariaDB, PostgreSQL et Valkey (protocole Redis) sur le profil complet.
- Correction de la détection RAM sous systemd : les limites par processus ne masquent plus les fonctionnalités à tort.
- Nginx 1.30.9 sur toutes les familles. PageSpeed sur Debian/Ubuntu, EL et Alpine amd64/arm64 avec le profil mémoire complet (512 MiB nominaux ou plus) ; ModSecurity avec OWASP CRS sur les trois familles, installé automatiquement lors de son activation sur Alpine avec le profil complet. Conserver SELinux en mode enforcing.

## Prérequis

- Un VPS sous Debian 12/13, Ubuntu 22.04/24.04/26.04, ou AlmaLinux, Rocky Linux, CentOS Stream 9/10 ; architecture x86_64 ou arm64 (aarch64). Alpine Linux 3.25 (OpenRC, amd64/arm64).
- Au moins 256 MiB de RAM.
- Un accès root (ou `sudo`).
- Une adresse IP publique ; un nom de domaine est facultatif et peut être ajouté plus tard.

## Installation

Connectez-vous au VPS en SSH en tant que root, puis exécutez :

```bash
curl -fsSL https://mpanel.biz/install.sh | sh
```

Le programme d'installation va :

1. Vérifier le système d'exploitation et l'architecture, et s'arrêter s'ils ne sont pas pris en charge.
2. Télécharger le programme `mpn` depuis la [dernière version publiée sur GitHub](https://github.com/marixdev/mini-panel/releases/latest) et le vérifier. `SHA256SUMS` n'est considéré comme fiable qu'après vérification de sa signature minisign avec la clé de la version (via `openssl`, sans rien télécharger de plus) ; le programme doit ensuite correspondre à son empreinte SHA-256. Une signature absente ou incorrecte, ou une empreinte différente, arrête le programme d'installation et rien n'est installé.
3. Nginx 1.30.9 sur toutes les familles. PageSpeed sur Debian/Ubuntu, EL et Alpine amd64/arm64 avec le profil mémoire complet (512 MiB nominaux ou plus) ; ModSecurity avec OWASP CRS sur les trois familles, installé automatiquement lors de son activation sur Alpine avec le profil complet. Conserver SELinux en mode enforcing.
4. Installer le panneau sous la forme de deux services, `mpn-web` (sans privilèges, à l'écoute uniquement sur un socket Unix que seul Nginx peut ouvrir) et `mpn-root` (l'assistant privilégié), avec un certificat TLS auto-signé afin que le panneau serve du HTTPS dès le départ.
5. Afficher des instructions et le **lien de configuration**, de la forme `https://<your-ip>:2610/setup?t=…`. Le lien contient une clé à usage unique permettant de créer le compte administrateur.

L'installation prend quelques minutes selon la vitesse du réseau.

L’installateur vérifie la signature minisign de SHA256SUMS et la somme du programme. PHP, Node.js et bases sont facultatifs. PHP 5.6, 7.0–7.4, 8.0–8.5 et Node.js 18/20/22/24/26 ; anciennes versions pour compatibilité uniquement. Vue d’ensemble → extensions PHP : réglages par site ; ionCube préparé si compatible, désactivé jusqu’à activation. Modules intégrés ou indisponibles non commutables.

<span id="installation-statistics"></span>

## Statistiques d'installation

Après une **nouvelle installation réussie**, `install.sh` envoie un rapport HTTPS à `https://mpanel.biz/api/installations` afin que la page d'accueil puisse afficher le nombre d'installations de Mini Panel. Le programme d'installation affiche un avis avant l'envoi. Les mises à jour, les réexécutions et les installations échouées ne sont pas comptabilisées.

- **Envoyé :** un identifiant à sens unique, sa source (`hardware`, `machine` ou `random`), la version du panneau et la plateforme de VPS détectée (ou `unknown`).
- **Non envoyé :** le lien de configuration, les identifiants de connexion, le nom d'hôte, les domaines, les fichiers des sites, le contenu des bases de données, l'UUID matériel brut ou `/etc/machine-id`.
- **Compté une seule fois :** l'identifiant est enregistré dans `/var/lib/mpn/install-statistics/` (accessible uniquement à root), de sorte qu'un serveur n'est compté qu'une fois même si son IP change.
- **Confidentialité :** les adresses IP brutes ne sont ni stockées ni journalisées. Un hachage à clé est conservé pour limiter le débit des requêtes et supprimé après 48 heures.
- **Aucun impact sur l'installation :** la requête attend au maximum trois secondes. Si elle échoue, l'installation se termine quand même. Il n'y a ni télémétrie récurrente ni service en arrière-plan.

Le total est une estimation des installations enregistrées, pas du nombre d'utilisateurs ou de serveurs distincts : réinstaller ou cloner un système d'exploitation peut modifier ou dupliquer l'identifiant.

### Options

| Variable | Signification |
|---|---|
| `MPN_VERSION` | Installer une version précise, par exemple `1.0.0`. Par défaut, la dernière version. |
| `MPN_PANEL_PORT` | Port HTTPS du panneau. La valeur par défaut est `2610`. Alpine: 2610. |

Exemple :

```bash
curl -fsSL https://mpanel.biz/install.sh | MPN_VERSION=1.0.0 sh
```

Pour lire le programme d'installation avant de l'exécuter :

```bash
curl -fsSLO https://mpanel.biz/install.sh
less install.sh
sh install.sh
```

Le programme d'installation n'installe pas un programme qu'il ne peut pas vérifier. Pour vérifier vous-même la signature, téléchargez `SHA256SUMS` et `SHA256SUMS.minisig` depuis la version publiée et exécutez [minisign](https://jedisct1.github.io/minisign/) avec la clé de la version :

```bash
minisign -Vm SHA256SUMS -P RWR/zqnM9qPM+hqG8NyZykVj+a3YkFsV4sFO2zhtHGAcaTPA145/bH07
```

Le commentaire de confiance d'une signature valide est `mpn <version>`. Cette clé est la même que celle utilisée par `mpn update`.

## AlmaLinux, Rocky Linux et CentOS Stream

Sur ces systèmes, Mini Panel procède différemment de Debian et Ubuntu sur quelques points :

- Nginx 1.30.9 provient du dépôt nginx.org et est verrouillé avec `dnf versionlock`, de sorte que `dnf upgrade` n'y touche pas.
- PHP 7.4 et les versions suivantes proviennent du dépôt Remi (qui nécessite EPEL, que le programme d'installation active). PHP 7.0 à 7.3 et le module ModSecurity sont compilés par le projet et vérifiés par SHA-256.
- MariaDB provient de rpm.mariadb.org et MySQL de repo.mysql.com. La version 10 ne propose que MySQL 8.4, car repo.mysql.com ne publie pas MySQL 8.0 pour celle-ci.
- **SELinux reste activé.** Le panneau étiquette les dossiers des sites, les journaux, les sockets PHP-FPM et ses propres ports, il n'est donc pas nécessaire de désactiver SELinux.
- **firewalld est désactivé.** Le panneau gère le pare-feu avec nftables sur la page [Pare-feu](/firewall/).
- PHP 7.0 à 7.3 sur la version 10 n'ont pas d'extension `intl`.

## Après l'installation

1. Ouvrez le lien de configuration affiché par le programme d'installation et créez le compte administrateur. Voir [Configuration initiale](/setup/).
2. Rendez-vous sur la page [Services](/services/) pour installer PHP, Node.js et une base de données selon vos besoins.
3. [Ajoutez un site web](/websites/add/), faites pointer son domaine vers l'IP du serveur, puis activez le [SSL](/websites/ssl/).

Si votre fournisseur de VPS dispose de son propre pare-feu, ouvrez les ports TCP 80 et 443 ainsi que le port du panneau (2610 par défaut).

:::caution
Le programme d'installation ne crée **pas** de compte administrateur. La page de configuration ne s'ouvre qu'avec le lien contenant la clé, de sorte qu'une personne connaissant l'adresse du panneau ne peut pas créer le compte. Gardez ce lien pour vous et créez le compte immédiatement. Si vous le perdez, connectez-vous en SSH et exécutez `mpn web setup-link`.
:::

## Mise à jour

À partir de la version 1.2.0, vous mettez à jour depuis le panneau : cliquez sur **Mise à jour** dans le menu principal, puis sur **Rechercher des mises à jour** et enfin sur **Mettre à jour**. Depuis un terminal, exécutez :

```bash
mpn update -apply
```

Le panneau n'installe une version que si sa signature correspond à la clé intégrée au programme, de sorte qu'un fichier altéré en chemin est refusé. Le programme en cours d'exécution est conservé sous `/usr/local/bin/mpn.prev` et remis en place si le panneau ne répond pas après la mise à jour. Le panneau redémarre pendant la mise à jour ; rechargez la page au bout d'une minute environ.

Un serveur en version 1.1.x ou antérieure ne dispose pas encore de cette commande : exécutez de nouveau la commande d'installation. Le programme d'installation télécharge la dernière version, remplace les programmes `mpn` et `mpn-cloud` et exécute `mpn panel migrate` pour mettre la configuration à jour. Les sites web, les bases de données et le compte administrateur sont conservés.

## Désinstallation

À partir de la version 1.2.7, ouvrez la page **Mise à jour** et choisissez **Désinstaller**. Sélectionnez un mode et saisissez le nom d'hôte du serveur pour confirmer :

- **Sauvegarder d'abord :** sauvegarde chaque site web dans `/root/mpn-backups-<time>`, avec la clé de signature des sauvegardes, avant de supprimer le panneau et ses composants gérés. Si la sauvegarde échoue, la désinstallation s'arrête avant toute suppression.
- **Tout supprimer :** supprime le panneau et ses composants gérés sans créer ces sauvegardes.

Il s'agit d'une suppression à l'échelle du serveur, et non de la suppression d'un seul site web ou service. Copiez les sauvegardes importantes hors du VPS au préalable. Le panneau devient indisponible pendant la suppression.

Pour examiner le plan en SSH sans rien modifier :

```sh
sudo mpn uninstall -mode backup
```

Ce n'est qu'après avoir examiné le plan que vous l'exécutez, en ajoutant `-confirm YOUR_HOSTNAME -apply`, en remplaçant `YOUR_HOSTNAME` par le nom d'hôte réel du serveur. Le mode `all` ignore l'étape de sauvegarde.
