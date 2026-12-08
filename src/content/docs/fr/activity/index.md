---
title: Journal d'activité
description: Voyez qui a fait quoi dans le panneau, depuis quelle adresse IP et avec quel résultat.
---

![La page Activité](../../../../assets/screenshots/en/activity.png)

La page **Activité** enregistre ce qui a été fait via le panneau : connexions, sites web créés ou supprimés, fichiers modifiés, bases de données, SSL, sauvegardes, modifications du pare-feu et de la sécurité. Chaque entrée indique l'heure, l'adresse IP, le site web et si l'action a réussi. Les entrées les plus récentes apparaissent en premier.

Chaque site web dispose aussi d'un onglet **Activité** qui ne contient que les entrées de ce site.

## Filtres

- **Site web**, **Type** et **Adresse IP** permettent de restreindre la liste.
- **Du** et **Au** permettent de choisir une plage de dates.
- **Exporter en CSV** télécharge jusqu'aux 1000 entrées les plus récentes correspondant au filtre.

Les entrées marquées **Important** correspondent à des modifications difficiles à annuler, comme la suppression d'un site web ou d'une base de données, le changement d'un mot de passe, la désactivation du pare-feu ou la suppression d'un service. Lorsque les [alertes Telegram](/fr/notify/) sont activées, ces entrées sont aussi envoyées sur Telegram.

## Ce qui est enregistré

- Les entrées sont conservées pendant **90 jours**.
- Les mots de passe, les clés, les certificats, le contenu des fichiers et ce qui est saisi dans le terminal ne sont **jamais** écrits. Pour le terminal, seule l'ouverture d'une session est enregistrée.
- Seul le processus root du panneau écrit dans le journal : personne ne peut donc modifier ou supprimer des entrées via le panneau.
- Les tâches que le panneau effectue de lui-même, comme la sauvegarde nocturne, affichent **system** comme adresse IP.
