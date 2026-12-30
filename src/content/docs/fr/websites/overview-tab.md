---
title: Onglet Vue d'ensemble
description: État, paramètres PHP/Node.js/Python/Go et options d'un site web.
---

Ouvrez un site web depuis la page [Sites web](/websites/) pour accéder à l'onglet **Vue d'ensemble**, l'onglet par défaut de la page de détail d'un site web.

## Changer le type de site

Depuis Mini Panel 1.3.9, les administrateurs peuvent passer de PHP, Node.js, Python, Go, statique ou proxy inverse à un autre type depuis **Vue d’ensemble → Changer le type de site**. Choisissez le type cible, cliquez sur **Configurer**, renseignez les paramètres puis confirmez.

Installez l’environnement requis et préparez les fichiers. Sauvegardez puis réinitialisez toute configuration Nginx personnalisée. Le domaine, TLS, le compte, les fichiers, les bases et les sauvegardes sont conservés. En cas d’échec, le panneau tente de rétablir la configuration précédente. Quitter le type statique suspend le déploiement automatique.

## Informations d'état

- **État** : En cours d'exécution / Arrêté (pour Node.js, Python et Go. Les sites PHP et statiques sont toujours « en cours d'exécution », car ils sont servis par le nginx/PHP-FPM partagé).
- **Utilisation du disque** : taille totale du répertoire personnel du site web. Pour les très gros répertoires, le panneau affiche « trop volumineux pour être mesuré rapidement » afin que la page ne se bloque pas.
- **Certificat SSL** : nombre de jours restants, ou « Aucun certificat ».
- **Dernière sauvegarde** : heure de la dernière sauvegarde réussie.

## Paramètres selon le type de site web

### PHP

- **Version de PHP** : passez rapidement d'une version installée à une autre.
- **Paramètres courants** : `memory_limit`, `max_execution_time`, `upload_max_filesize` et similaires. Le panneau limite chaque site web aux paramètres PHP pris en charge.
- **Autres paramètres** : options php.ini moins courantes, masquées par défaut.

### Node.js

- **Version de Node.js**
- **Fichier d'entrée** : chemin relatif à la racine du document, par exemple `server.js` ou `dist/index.js`.
- **Port de l'application** : laissez-le vide et l'application écoute sur le socket Unix `/run/mpn-app/<website>/app.sock`, que seul Nginx peut atteindre (valeur par défaut pour les nouveaux sites web depuis la version 1.2.0). Le chemin se trouve dans la variable d'environnement `SOCKET`, et `PORT` contient le même chemin, de sorte que `server.listen(process.env.PORT)` de Node.js continue de fonctionner. Saisissez un numéro de port et l'application écoute sur `127.0.0.1` au port `PORT`. Sur AlmaLinux, Rocky Linux et CentOS Stream, les applications utilisent toujours un port.
- **RAM maximale** : une application qui dépasse cette limite est arrêtée puis redémarrée automatiquement.

### Python

- **Version de Python**
- **Fichier d'entrée** : un chemin, ou `-m module_name`. L'application s'exécute dans l'environnement virtuel propre au site web (`~/venv`).
- **Port de l'application** : comme pour Node.js, vide signifie un socket Unix. Une application Python lit le chemin depuis `SOCKET`, par exemple `gunicorn --bind unix:$SOCKET app:app`.

### Go / binaire Linux

- Chemin de l’exécutable relatif à la racine, par exemple `app`. L’application doit écouter sur `127.0.0.1` au port de la variable d’environnement `PORT` ; `HOST` vaut aussi `127.0.0.1`.
- Le panel exécute le binaire sous systemd avec le compte du site, à la racine et sans arguments en ligne de commande. Nginx transmet HTTP à un port TCP attribué automatiquement (pas de socket Unix).
- Le port actuel est affiché dans la vue d’ensemble. Vous pouvez modifier le chemin de l’exécutable et la RAM maximale ; le compte du site doit pouvoir exécuter le nouveau fichier.

### Proxy inverse

- **Adresse en amont** : l'adresse HTTP/HTTPS vers laquelle Nginx transmet les requêtes.

## Racine du document

Par défaut, `htdocs`. Vous pouvez passer à un sous-répertoire, par exemple `public` pour Laravel. Le panneau crée le répertoire s'il n'existe pas.

## Application des modifications

Cliquez sur **Enregistrer les paramètres**. Le panneau reconstruit la configuration et la valide avant de la charger. Si la validation échoue (par exemple, `nginx -t` signale une erreur), le panneau **conserve la configuration en cours d'exécution** et affiche l'erreur détaillée, de sorte que le site web n'est pas interrompu.

## Suppression d'un site web

La section **Supprimer le site web** se trouve en bas de l'onglet et nécessite de saisir le nom du site web pour confirmer. Par défaut, elle supprime uniquement la configuration et retire le site du panneau. Cochez « Supprimer également le compte système, le répertoire personnel et tous les fichiers » pour tout supprimer.

## Redis et Memcached par site web

À partir de la version 1.2.7, installez d'abord **Redis** ou **Memcached** depuis la page **Services**. Ouvrez ensuite l'onglet **Vue d'ensemble** d'un site web et activez le cache dont il a besoin. Choisissez une valeur de mémoire comprise entre **16 et 2048 Mo** ; le formulaire propose **64 Mo** par défaut. Le panneau affiche le chemin du socket que l'application doit utiliser. Votre application ou votre extension doit être configurée pour se connecter à ce socket ; activer un cache ne configure pas automatiquement la mise en cache de l'application.

Chaque site web exécute sa propre instance sous son propre compte système, sur un socket Unix privé. Il s'agit d'instances distinctes, et non d'un cache partagé exposé sur un port TCP public.

Les processus de cache appartiennent à la même `mpn-bg.slice` que les workers d'arrière-plan des sites web. Leur mémoire est donc comptabilisée dans le budget combiné des services d'arrière-plan (40 % de la RAM du serveur par défaut), au lieu de constituer une allocation supplémentaire. MariaDB/MySQL, PostgreSQL et PHP-FPM restent en dehors de ce pool. Consultez [Services d'arrière-plan](/websites/background/) avant de dimensionner les caches sur un petit VPS.

Désactivez un cache depuis ce même onglet Vue d'ensemble lorsque le site n'en a plus besoin.

## WHOIS et expiration du domaine

Ouvrez WHOIS à côté du lien du site. Si le registre fournit une date, le panneau affiche les jours restants et épingle un avertissement à 30 jours ou moins. Activez les alertes Site web dans Telegram pour recevoir des rappels à 30, 7 et 1 jours, puis à l’expiration.

## Compatibilité ionCube (1.5.0)

Mini Panel 1.5.0 affiche la disponibilité lors du choix de PHP et dans les extensions PHP de la vue d’ensemble du site. L’activation exige un contrôle de compatibilité. Le tableau décrit la validation du candidat, pas une garantie du fournisseur. Conservez SELinux enforcing ; Alpine reste expérimental.

PHP reste utilisable sans ionCube. Choisissez une version compatible si votre application en a besoin. Le chargeur compatible est absent ou a échoué au contrôle d’exécution.

| Système | Architecture | Vérifié (PHP) | Conditionnel / à vérifier (PHP) | Indisponible (PHP) |
| --- | --- | --- | --- | --- |
| Debian 12/13; Ubuntu 22.04/24.04/26.04 | amd64 / arm64 | 5.6, 7.0–7.4, 8.1–8.2 | 8.3–8.5 | 8.0 |
| EL 9/10 (AlmaLinux, Rocky Linux, CentOS Stream) | amd64 | 5.6, 7.0–7.4, 8.1–8.2, 8.4 | 8.3, 8.5 | 8.0 |
| EL 9 | arm64 | 8.1–8.2 | 8.3–8.5 | 5.6, 7.0–7.4, 8.0 |
| EL 10 | arm64 | — | 8.1–8.5 | 5.6, 7.0–7.4, 8.0 |
| Alpine Linux (experimental) | amd64 | 7.1–7.4, 8.1–8.5 | — | 5.6, 7.0, 8.0 |
| Alpine Linux (experimental) | arm64 | — | — | 5.6, 7.0–7.4, 8.0–8.5 |

- Aucun chargeur compatible PHP 8.0 inclus.
- Aucun chargeur compatible Alpine ARM64 (musl) inclus.
- Aucun chargeur Alpine compatible PHP 5.6 ou 7.0 inclus.
- L'ancien chargeur ARM64 est incompatible avec SELinux enforcing sur EL9/10.

