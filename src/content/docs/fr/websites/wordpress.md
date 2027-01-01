---
title: Applications WordPress et PHP
description: Installez WordPress ou un framework PHP, gérez les extensions, les thèmes et les mises à jour.
---

:::note
Le profil complet Alpine (512 MiB nominaux ou plus) prend en charge le gestionnaire WordPress et les applications PHP en un clic sur Nginx ou Apache hybride, avec PHP natif ou compilé selon les minima (WordPress ≥7.4; Laravel/Yii ≥8.2; CodeIgniter/CakePHP ≥8.1; phpBB ≥7.2). PHP 8.1/8.2 utilisent un module intl vérifié au besoin. 1 GiB est recommandé pour Composer. Les anciennes versions PHP servent à la compatibilité ; les contrôles de sécurité restent actifs. SSH/SFTP s’active séparément par site.
:::

## Installer une application

Pour un site web PHP, lors de sa création ([Ajouter un site web](/websites/add/)) ou plus tard depuis l'onglet Aperçu, vous pouvez choisir une application que le panneau téléchargera et configurera :

| Code | Racine du site | Notes |
|---|---|---|
| **WordPress** | `htdocs` | Ajoute un onglet **WordPress** pour la gestion |
| **Laravel** | `public` | Crée `.env` et une base de données |
| **CodeIgniter 4** | `public` | Crée `.env` et une base de données |
| **CakePHP** | `webroot` | |
| **Yii 2** | `web` | Fonctionne en mode production |
| **phpBB** | `htdocs` | Forum. Crée une base de données ; vous terminez l'installation dans l'installateur de phpBB (voir ci-dessous) |

Chacune nécessite une version minimale de PHP. Si le site web utilise une version plus ancienne, le panneau vous le signale et vous changez la version dans l'onglet Aperçu.

- Le répertoire web doit être **vide**. Le panneau n'écrase jamais vos fichiers.
- Le code est téléchargé depuis sa source officielle et vérifié par somme de contrôle.
- Pour WordPress, saisissez le titre, le nom de l'administrateur, l'adresse e-mail et la langue. Le mot de passe administrateur est généré aléatoirement et affiché **une seule fois** sur la page de résultat. L'installation prend de une à quelques minutes.
- Si l'installation échoue, le panneau supprime ce qu'il a téléchargé, le site web reste en place, et vous pouvez réessayer depuis l'onglet Aperçu.

Choisissez « Vide, je téléverserai mon propre code » pour téléverser le code vous-même via SFTP ou l'onglet Fichiers.

## phpBB

Le panneau télécharge phpBB 3.3.19 depuis phpbb.com, vérifie son SHA-256, crée une base de données et écrit une configuration nginx adaptée à phpBB : URL propres via `app.php`, PATH_INFO, et accès refusé aux visiteurs pour les dossiers `config`, `cache`, `files`, `includes`, `store` et `vendor`.

phpBB se configure dans son propre installateur, le panneau s'arrête donc une étape plus tôt que pour WordPress :

1. La page de résultat affiche le nom de la base de données, l'utilisateur et le mot de passe. Conservez-les.
2. Ouvrez `http://your-domain/install/`. À l'étape de la base de données, choisissez **MySQL avec MySQLi**, serveur `localhost`, port vide, ainsi que le nom, l'utilisateur et le mot de passe indiqués sur la page de résultat.
3. Terminez l'installateur et créez l'administrateur.

Dans la minute qui suit la création de l'administrateur, le panneau supprime l'emplacement `/install/` de nginx et efface le dossier `install`. D'ici là, l'onglet Aperçu affiche un lien vers l'installateur.

## Onglet WordPress

Disponible uniquement pour les sites web sur lesquels le panneau a installé WordPress. Le panneau exécute WP-CLI sous le compte propre du site web, de sorte que les fichiers conservent toujours le bon propriétaire. [Sauvegardez](/websites/backups/) avant de mettre à jour.

- **Version**, adresse et lien **Ouvrir wp-admin**. Lorsqu'une version plus récente existe, un bouton **Mettre à jour vers x.y.z** apparaît.
- **Installer une extension ou un thème** : recherchez sur wordpress.org et cliquez sur **Installer**, ou saisissez un nom de paquet (slug) tel que `contact-form-7`. L'installation se fait uniquement depuis wordpress.org.
- **Extensions** et **Thèmes** installés : consultez la version et l'état, puis **Activer / Désactiver / Mettre à jour / Supprimer**. La suppression efface également les fichiers de l'élément.
