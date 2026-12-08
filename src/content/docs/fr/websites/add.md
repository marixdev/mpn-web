---
title: Ajouter un site web
description: Créez un nouveau site web, choisissez son type et ses paramètres de base.
---

Depuis la page [Sites web](/fr/websites/), faites défiler jusqu'au formulaire **Ajouter un site web** en bas de page, ou accédez directement à `/sites/new`.

![Formulaire d'ajout de site web avec les champs nom, type et domaine](../../../../assets/screenshots/en/sites-new.png)

## Champs à remplir

- **Nom** : lettres minuscules, chiffres et tirets, 31 caractères maximum. Ce nom devient aussi le nom du compte système (SSH/SFTP) et celui du répertoire personnel.
- **Type** : PHP, Node.js, Python, Statique ou Reverse proxy. Consultez le détail de chaque type dans la [Vue d'ensemble des sites web](/fr/websites/).
- **Domaine** : un seul domaine, par exemple `example.com`. Configurez `www` et les domaines supplémentaires ensuite, dans l'onglet Vue d'ensemble.
- Champs propres à chaque type :
  - **PHP** : version de PHP (seules les versions déjà installées via [Services](/fr/services/) sont proposées).
  - **Node.js** : version de Node.js, fichier d'entrée (par exemple `server.js`).
  - **Python** : version de Python, fichier d'entrée ou module (`-m myapp`).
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
5. Pour Node.js/Python : création d'un service systemd dédié, qui démarre automatiquement avec le serveur.

En cas de problème (par exemple, le nom est déjà pris ou la version de PHP n'est pas installée), le panneau affiche l'erreur directement dans le formulaire et ne crée rien.

## Étapes suivantes

- Ouvrez le nouveau site web pour voir son [onglet Vue d'ensemble](/fr/websites/overview-tab/).
- Pour les sites PHP, vous pouvez installer WordPress ou un framework PHP directement depuis l'onglet Vue d'ensemble. Voir [WordPress](/fr/websites/wordpress/).
- Ajoutez un certificat [SSL](/fr/websites/ssl/) une fois que le DNS du domaine pointe vers ce serveur.
