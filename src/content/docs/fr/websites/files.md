---
title: Fichiers
description: "Gérez les fichiers d'un site web dans le navigateur : envoi, modification, compression, permissions, couper, copier et coller."
---

L'onglet **Fichiers** est le gestionnaire de fichiers du site web. Chaque action s'exécute sous le compte système du site web via SFTP. Elle ne peut donc toucher qu'aux fichiers de ce site et dispose exactement des permissions de ce compte.

![L'onglet Fichiers affichant le répertoire htdocs](../../../../assets/screenshots/fr/site-files.png)

## Prérequis

L'onglet Fichiers nécessite que la connexion SSH/SFTP soit activée pour le site web, voir [SSH/SFTP](/websites/ssh/). Si le panneau indique qu'il ne peut pas se connecter avec le compte du site web, ouvrez la carte SSH/SFTP et vérifiez la clé du panneau.

## Navigation

- La barre de chemin en haut affiche le répertoire ouvert. Cliquez sur une partie du chemin pour y revenir, ou cliquez sur **Remonter d'un niveau**.
- Cliquez sur le nom d'un répertoire pour l'ouvrir. Cliquez sur le nom d'un fichier texte pour le modifier.
- **Filtrer par nom** masque les entrées qui ne correspondent pas à votre saisie.
- Cliquez sur l'en-tête de colonne **Nom**, **Taille** ou **Modifié** pour trier.

Chaque répertoire affiche jusqu'à 5 000 entrées. S'il y en a davantage, le panneau l'indique ; utilisez le [Terminal](/websites/terminal/) ou SFTP pour toutes les voir.

## Création et envoi

- **Nouveau fichier** et **Nouveau répertoire** créent une entrée dans le répertoire ouvert.
- **Envoyer** ouvre un sélecteur de fichiers. Vous pouvez aussi glisser des fichiers sur la page. Une barre de progression s'affiche pendant l'envoi. Cochez **Écraser les fichiers existants** pour remplacer les fichiers portant le même nom.

Chaque envoi peut atteindre 1 Go.

## Sélection de plusieurs entrées

Cochez la case à gauche de chaque ligne, ou la case de l'en-tête du tableau pour tout sélectionner. Lorsque des entrées sont sélectionnées, une barre d'outils apparaît avec **Couper**, **Copier**, **Compresser la sélection**, **Modifier les permissions** et **Supprimer**. Cliquez sur **Effacer la sélection** pour annuler.

## Menu du clic droit

Faites un clic droit sur une entrée pour ouvrir son menu. Le menu dépend de l'entrée : les fichiers proposent **Télécharger** (les fichiers texte proposent aussi **Modifier**, les fichiers ZIP proposent aussi **Extraire**), les répertoires proposent **Ouvrir**. Faites un clic droit dans une zone vide pour **Envoyer**, **Nouveau fichier**, **Nouveau répertoire**, **Actualiser** et **Coller**.

![Menu du clic droit sur index.html](../../../../assets/screenshots/en/site-files-menu.png)

## Couper, copier et coller

1. Sélectionnez une ou plusieurs entrées, puis choisissez **Couper** ou **Copier** (depuis la barre d'outils, le menu du clic droit ou un raccourci).
2. Ouvrez le répertoire cible. Une barre au-dessus du tableau indique combien d'entrées attendent d'être collées.
3. Cliquez sur **Coller N entrées ici**, ou faites un clic droit sur un répertoire et choisissez **Coller** pour coller dedans.

![La barre de collage et le menu du clic droit sur un répertoire](../../../../assets/screenshots/en/site-files-paste.png)

**Couper** déplace les entrées, **Copier** en fait des copies. Cliquez sur **Annuler** dans la barre de collage pour les abandonner. La liste d'attente n'existe que dans l'onglet du navigateur ouvert et ne fonctionne qu'au sein du même site web.

Un répertoire ne peut pas être collé dans lui-même ni dans l'un de ses sous-répertoires. Si une erreur survient en cours de route, le panneau indique combien de fichiers et de répertoires il a traités avant l'erreur.

## Modification des fichiers

Choisissez **Modifier** pour ouvrir le fichier dans un éditeur avec coloration syntaxique. Appuyez sur **Ctrl+S** pour enregistrer. Le panneau n'ouvre que les fichiers texte de moins de 2 Mo.

Si le fichier a été modifié ailleurs après son ouverture, le panneau ne l'écrase pas immédiatement et vous en informe. Vos modifications restent sur la page ; enregistrez à nouveau pour écraser.

## Compression et extraction

- **Compresser** (ou **Compresser la sélection**) crée un fichier ZIP dans le répertoire ouvert. Vous choisissez son nom.
- **Extraire** décompresse un fichier ZIP dans le répertoire ouvert. Cochez **Écraser lors de l'extraction** pour remplacer les fichiers existants.

Le panneau ignore les liens et les fichiers spéciaux contenus dans un ZIP, et refuse les fichiers ZIP qui écriraient en dehors du répertoire cible.

## Modification des permissions

Sélectionnez un ou plusieurs fichiers ou dossiers, puis appuyez sur **F8** pour ouvrir **Modifier les permissions** (chmod). Vérifiez la sélection et confirmez dans la boîte de dialogue.

**Modifier les permissions** ouvre une boîte de dialogue avec neuf cases (permissions de lecture, d'écriture et d'exécution pour le propriétaire, le groupe et les autres) ou un champ octal tel que `644`. Pour les répertoires, vous pouvez appliquer la modification à leur contenu de façon récursive, en choisissant les fichiers uniquement, les répertoires uniquement ou les deux. Valeurs courantes : fichiers `644`, répertoires `755`.

Si le compte du site web n'appartient pas au groupe d'un répertoire, le système peut supprimer son bit setgid lors d'un changement de permissions. Le panneau vous le signale lorsque cela se produit.

## Raccourcis clavier

Les raccourcis ne fonctionnent que lorsque vous ne saisissez pas de texte dans un champ.

| Touche | Action |
|---|---|
| **F2** | Renommer l'entrée sélectionnée |
| **F8** | Ouvrir la boîte de dialogue des permissions (chmod) pour les éléments sélectionnés |
| **Suppr** | Supprimer les entrées sélectionnées |
| **Ctrl+X** | Couper |
| **Ctrl+C** | Copier (lorsqu'aucun texte n'est sélectionné sur la page) |
| **Ctrl+V** | Coller dans le répertoire ouvert |
| **Échap** | Fermer le menu, effacer la sélection |

:::caution
La suppression est irréversible. Un répertoire supprimé disparaît avec tout son contenu. Faites une [sauvegarde](/websites/backups/) avant de supprimer quoi que ce soit d'important.
:::
