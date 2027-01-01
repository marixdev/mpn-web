---
title: Ajouter un site web
description: Créez un nouveau site web, choisissez son type et ses paramètres de base.
---

## Support et limites de 1.5.0

- 256 Mio de RAM au minimum ; 512 Mio recommandés. À 256 Mio, sites statiques, proxy inverse, PHP et CLI SQLite ; gestion des bases, services lourds et applications en arrière-plan masqués. 128 Mio non pris en charge officiellement.
- Alpine Linux 3.25 (amd64/arm64) utilise OpenRC et des paquets musl natifs. HTTPS du panneau sur 2610 fixe ; publication web (80/443) activée par défaut, SSH/SFTP distinct. MySQL et PageSpeed absents sur Alpine ; MariaDB, PostgreSQL et Valkey (protocole Redis) sur le profil complet.
- PHP 5.6, 7.0–7.4, 8.0–8.5 et Node.js 18/20/22/24/26 ; anciennes versions pour compatibilité uniquement. Vue d’ensemble → extensions PHP : réglages par site ; ionCube préparé si compatible, désactivé jusqu’à activation. Modules intégrés ou indisponibles non commutables.

Depuis la page [Sites web](/websites/), faites défiler jusqu'au formulaire **Ajouter un site web** en bas de page, ou accédez directement à `/sites/new`.

![Ajouter un site web — PHP, Node.js, Python, Go, Statique, Proxy inverse](../../../../assets/screenshots/fr/sites-new.png)

## Champs à remplir

- **Nom** : lettres minuscules, chiffres et tirets, 31 caractères maximum. Ce nom devient aussi le nom du compte système (SSH/SFTP) et celui du répertoire personnel.
- **Type** : PHP, Node.js, Python, Go / binaire Linux, Statique ou Reverse proxy. Consultez le détail de chaque type dans la [Vue d'ensemble des sites web](/websites/).
- **Domaine** : un seul domaine, par exemple `example.com`. Configurez `www` et les domaines supplémentaires ensuite, dans l'onglet Vue d'ensemble.
- Champs propres à chaque type :
  - **PHP** : version de PHP (seules les versions déjà installées via [Services](/services/) sont proposées).
  - **Node.js** : version de Node.js, fichier d'entrée (par exemple `server.js`).
  - **Python** : version de Python, fichier d'entrée ou module (`-m myapp`).
  - **Go / binaire Linux**: Chemin de l’exécutable relatif à la racine, par exemple `app`. L’application doit écouter sur `127.0.0.1` au port de la variable d’environnement `PORT` ; `HOST` vaut aussi `127.0.0.1`.
  - **Reverse proxy** : adresse du serveur en amont (HTTP ou HTTPS) vers lequel les requêtes sont transmises.

## Compte SSH/SFTP

Chaque site web dispose de son propre compte système. Laissez le mot de passe vide pour que le panneau en génère un de manière aléatoire, ou saisissez le vôtre (de 12 à 64 caractères, sans espace, guillemet ni accent grave).

:::caution
Le mot de passe s'affiche **une seule fois**, sur la page de résultat qui suit immédiatement la création. Le panneau ne le conserve nulle part : copiez-le et enregistrez-le tout de suite.
:::

## Après la création

Cliquez sur **Créer et appliquer**. Le panneau effectue alors les opérations suivantes :

1. Création du compte système (s'il n'existe pas encore).
2. Création du répertoire personnel et du répertoire web (`htdocs`, ou celui que vous avez indiqué).
3. Génération de la configuration Nginx et application immédiate (`nginx -t` est exécuté avant le rechargement).
4. Pour PHP : création d'un pool PHP-FPM dédié au site web.
5. Pour Node.js/Python/Go : création d'un service systemd dédié, qui démarre automatiquement avec le serveur.

En cas de problème (par exemple, le nom est déjà pris ou la version de PHP n'est pas installée), le panneau affiche l'erreur directement dans le formulaire et ne crée rien.

## Déployer un exécutable Go ou Linux

Depuis Mini Panel 1.3.8, choisissez ce type pour une application HTTP compilée ; le panel ne compile pas le code source.

1. Compilez le fichier pour l’architecture Linux du serveur (amd64 pour x86-64, arm64 pour ARM64). Téléversez-le à la racine du site via le gestionnaire de fichiers et donnez au compte du site le droit de l’exécuter, par exemple `0700`.
2. Ouvrez la vue d’ensemble et cliquez sur Appliquer pour démarrer le service. En cas d’échec, consultez les journaux de l’application. Pointez le domaine vers le serveur et émettez un certificat dans l’onglet SSL.

Le panel exécute le binaire sous systemd avec le compte du site, à la racine et sans arguments en ligne de commande. Nginx transmet HTTP à un port TCP attribué automatiquement (pas de socket Unix).

## Étapes suivantes

- Ouvrez le nouveau site web pour voir son [onglet Vue d'ensemble](/websites/overview-tab/).
- Pour les sites PHP, vous pouvez installer WordPress ou un framework PHP directement depuis l'onglet Vue d'ensemble. Voir [WordPress](/websites/wordpress/).
- Ajoutez un certificat [SSL](/websites/ssl/) une fois que le DNS du domaine pointe vers ce serveur.
