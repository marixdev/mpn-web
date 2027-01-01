---
title: Services d'arrière-plan
description: Maintenez le programme de longue durée d'un site web, tel qu'un worker de file d'attente ou un planificateur, en cours d'exécution sous systemd avec le compte propre du site.
---

:::note
Les services systemd en arrière-plan, les vHosts bruts et les instructions de journaux systemd concernent Debian/Ubuntu et EL, pas Alpine. Sur Alpine, utiliser les journaux disponibles du site. Seuls les administrateurs globaux peuvent modifier les vHosts bruts.
:::

![L'onglet Arrière-plan](../../../../assets/screenshots/fr/site-background.png)

L'onglet **Arrière-plan** ajoute des programmes que systemd maintient en cours d'exécution pour le site web, comme un worker de file d'attente (`php artisan queue:work`), un planificateur ou un petit serveur Node.js. Utilisez [Cron](/websites/cron/) pour les tâches qui s'exécutent selon un calendrier puis s'arrêtent.

Le programme s'exécute avec le compte propre du site web, jamais en root. S'il s'arrête, systemd le relance.

## Ajouter un service

1. Saisissez un **Nom** pour le service.
2. Définissez la **Limite de mémoire** : `0` pour la valeur par défaut de ce serveur (voir [Part de mémoire](#memory-share)), ou une valeur comprise entre 32 et 4096 Mo.
3. Saisissez les **Arguments**. Le premier argument est le script, relatif au dossier du site web. Le panneau ajoute l'environnement d'exécution devant : PHP, Node.js ou le python du site web. Par exemple, sur un site Laravel, `artisan queue:work --tries=3` exécute `php artisan queue:work --tries=3`.
4. Laissez cochée l'option **Le démarrer maintenant et le maintenir en cours d'exécution** pour le démarrer immédiatement.
5. Cliquez sur **Ajouter**.

Placez entre guillemets un argument qui contient des espaces. Les caractères de shell tels que `` ; | & $ ` ( ) { } < > `` ne sont pas autorisés, car les arguments sont transmis directement au programme, sans shell.

Les utilisateurs ayant le rôle **Gérer** ou **Complet** sur le site web peuvent ajouter et modifier ses services d'arrière-plan. Voir [Utilisateurs](/users/).

## Part de mémoire

Tous les services d'arrière-plan de tous les sites web partagent une même slice systemd, `mpn-bg.slice`. Par défaut, sa limite de mémoire combinée est de 40 % de la RAM du serveur. Il s'agit d'une limite unique pour l'ensemble du serveur, et non de 40 % par site web ou par service.

**MariaDB/MySQL, PHP-FPM, nginx, le panneau et les principaux processus web Node.js/Python s'exécutent en dehors de cette slice.** Les 40 % constituent une limite supérieure, et non de la mémoire allouée à l'avance. Les 60 % restants ne sont ni réservés ni garantis pour les autres services. Un serveur de 1 Go peut quand même manquer de mémoire si la charge de travail combinée demande plus que ce dont il dispose.

Un service dont la **Limite de mémoire** est définie à `0` utilise la valeur par défaut du serveur : un quart de la limite partagée, avec un minimum de 32 Mo. L'onglet l'affiche sous la forme « (par défaut) ». Une limite explicite par service ne remplace pas la limite combinée. Avant que la limite stricte combinée ne soit atteinte, `MemoryHigh` applique une pression mémoire ; si la mémoire ne peut pas être récupérée à la limite stricte, le noyau peut terminer des processus à l'intérieur de la slice. systemd peut les redémarrer selon la politique de redémarrage du service.

Les paramètres de tampon et de connexions de la base de données, les workers à la demande de PHP-FPM et son nombre maximal de processus enfants sont configurés séparément. Ces paramètres ne constituent pas une limite stricte sur la mémoire totale utilisée par la base de données et PHP. Les alertes Telegram signalent les problèmes ; elles n'imposent pas de limite de mémoire et n'empêchent pas un épuisement de la mémoire.

### Consulter et modifier la limite

En SSH, en root, affichez la part actuelle :

```sh
mpn bg limit
```

Par exemple, pour abaisser la limite combinée à 20 % de la RAM du serveur :

```sh
mpn bg limit -percent 20 -apply
```

La plage acceptée est de 10 à 90 %. Cet exemple n'est pas une recommandation validée pour tous les serveurs de 1 Go. Choisissez la limite en fonction de la mémoire nécessaire au système d'exploitation, aux sites web, à la base de données et aux autres services sous une charge de travail représentative ; une limite trop basse peut arrêter un worker qui a besoin de plus de mémoire.

### Mettre à jour les services existants

Après la mise à jour vers la version 1.2.6, régénérez les services écrits par une version plus ancienne afin qu'ils rejoignent la slice et reçoivent les limites applicables :

```sh
mpn bg sync -all -apply
```

Sans `-apply`, la commande affiche uniquement le plan et ne modifie rien. Les services dotés d'une limite de mémoire explicite conservent ce réglage et sont également soumis à la limite partagée.

À partir de la version 1.2.7, les instances Redis et Memcached propres à chaque site appartiennent aussi à ce pool. Leur mémoire est comptabilisée dans le même plafond combiné ; PostgreSQL, comme MariaDB/MySQL et PHP-FPM, en est exclu.
