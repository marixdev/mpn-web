---
title: Services
description: Démarrez, arrêtez, rechargez et installez les composants gérés par Mini Panel.
---

![The Services page](../../../../assets/screenshots/en/services.png)

La page **Services** liste ce que Mini Panel gère sur le serveur. Les composants installés peuvent être démarrés, arrêtés ou rechargés directement ici. Les composants qui ne sont pas installés peuvent l'être en un clic.

## Groupes de services

- **Services en arrière-plan** : les programmes du serveur web, de sécurité et du serveur de messagerie. La suite de messagerie et fail2ban s'installent depuis leurs propres pages.
- **Serveurs de bases de données** : MariaDB ou MySQL (l'un des deux), avec PostgreSQL en option à leurs côtés. Choisissez la version avant l'installation.
- **Versions de PHP** : installez-en d'autres lorsqu'un site web en a besoin. Une version ne s'exécute que lorsqu'un site web l'utilise, donc une version fraîchement installée apparaît comme arrêtée.
- **Versions de Node.js** : installées dans `/opt/node`. Un site Node choisit sa version à la création ou dans ses paramètres.
- **Outils** : phpMyAdmin, ouvert depuis le bouton de l'onglet [Bases de données](/fr/websites/databases/) de chaque site web. Depuis la version 1.2.0, l'installation de MariaDB ou MySQL installe également phpMyAdmin.

## États et actions

États : **Non installé**, **Installé**, **En cours d'exécution**, **Arrêté**, **Échec**.

- **Recharger** : relit la configuration sans interrompre les connexions existantes.
- **Redémarrer** : arrête puis démarre à nouveau.
- **Arrêter** : les sites web qui utilisent le service ne fonctionneront pas correctement tant qu'il n'aura pas été redémarré. Le panneau demande une confirmation.
- **Installer** : peut prendre quelques minutes, ne fermez donc pas la page.
- **Supprimer** : voir ci-dessous.

Le panneau, SSH et le pare-feu ne figurent pas dans cette liste, car les arrêter couperait votre accès.

## PostgreSQL et mise en cache (1.2.7)

Installez PostgreSQL 17 ou 18 depuis les dépôts PGDG, à côté de MariaDB ou MySQL. Adminer est installé avec PostgreSQL ; phpMyAdmin est installé avec MariaDB/MySQL. Ouvrez l'un ou l'autre depuis l'onglet [Bases de données](/fr/websites/databases/) du site web.

Installez Redis ou Memcached ici, puis activez une instance distincte pour chaque site web depuis son onglet [Vue d'ensemble](/fr/websites/overview-tab/). Les paquets seuls n'activent pas la mise en cache pour tous les sites web.

### PHP ancien avec MySQL 8

L'installation de PHP 7.3 ou d'une version antérieure active le plugin de mot de passe hérité de MySQL dans `99-mpn_legacy.cnf` et redémarre MySQL. Si le démarrage échoue, le panneau supprime ce fichier et redémarre MySQL. Les utilisateurs de bases de données existants conservent leur authentification plus robuste jusqu'à la réinitialisation de leur mot de passe depuis l'onglet Bases de données ou avec `mpn db passwd` ; cette réinitialisation les fait passer au plugin hérité. N'utilisez cette voie de compatibilité que pour les applications qui en ont besoin.

## Suppression de services

Les versions de PHP et de Node.js, fail2ban, Redis, Memcached et PostgreSQL peuvent être supprimés depuis cette page lorsqu'ils ne sont pas utilisés. Saisissez le nom pour confirmer. Faites migrer les sites web hors d'un runtime utilisé, désactivez leurs instances de cache ou supprimez leurs bases de données PostgreSQL avant de supprimer le composant correspondant.

phpMyAdmin et Adminer n'ont pas de bouton Supprimer distinct ; ils appartiennent à leur serveur de bases de données. MariaDB, MySQL et les services de messagerie ne peuvent pas être supprimés ici. La suppression complète du panneau est une opération distincte : voir [Désinstallation](/install/#uninstalling). Les suppressions sont enregistrées dans le [journal d'activité](/fr/activity/).
