---
title: Cron
description: "Planifiez des commandes récurrentes pour un site web avec des tâches cron exécutées sous le compte Linux propre au site."
---

L'onglet **Cron** gère les tâches planifiées d'un site web. Chaque tâche s'exécute sous le compte système du site web, ce qui l'empêche d'accéder aux fichiers d'un autre site web.

## Liste des tâches

Le tableau affiche chaque tâche sur quatre colonnes :

- **Exécution** : la planification sous forme lisible, accompagnée de l'expression cron brute lorsqu'elle diffère.
- **Commande** : la commande qui sera exécutée.
- **État** : Activée ou Désactivée.
- **Actions** : **Mettre en pause** / **Reprendre** et **Supprimer**.

La mise en pause conserve la tâche mais l'empêche de s'exécuter, ce qui est pratique pour une désactivation temporaire.

## Ajouter une tâche

1. Dans **Exécution**, choisissez une planification prédéfinie (par défaut, tous les jours à 3 h).
2. Pour une planification personnalisée, remplissez **Ou une planification personnalisée** avec cinq champs séparés par des espaces : `minute heure jour mois jour_de_la_semaine`, par exemple `*/10 8-18 * * 1-5`. Lorsque ce champ est renseigné, il remplace la planification prédéfinie située à gauche.
3. Saisissez la **Commande**, puis cliquez sur **Ajouter**.

Chaque site web dispose d'un nombre maximal de tâches, affiché à côté du bouton Ajouter.

## Écrire la commande

- La commande s'exécute via `/bin/sh`, avec le répertoire personnel du site web comme répertoire de travail.
- Utilisez des chemins complets, par exemple `php8.4 /home/<website-name>/htdocs/cron.php`.
- La sortie est ignorée. Pour la conserver, ajoutez `>> ~/cron.log 2>&1` à la fin de la commande.

:::tip
Pour WordPress, désactivez le `WP_CRON` intégré et appelez `wp-cron.php` depuis cette page selon une planification fixe, afin que les tâches planifiées ne dépendent pas de la fréquentation du site.
:::
