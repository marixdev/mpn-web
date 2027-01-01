---
title: SSH/SFTP
description: Activez la connexion SSH/SFTP, réinitialisez le mot de passe et restaurez la clé du panneau.
---

:::note
Sur Alpine, le profil mémoire complet (512 MiB nominaux ou plus) prend en charge le gestionnaire WordPress et les applications PHP en un clic (WordPress, Laravel, CodeIgniter, CakePHP, Yii, phpBB) avec PHP natif 8.3–8.5 et Nginx. 1 GiB est recommandé pour les applications Composer. Ces installateurs ne prennent pas en charge les anciennes versions PHP compilées depuis les sources ni Apache hybride. SSH/SFTP s’active séparément par site.
:::

SSH/SFTP est une carte de l'onglet [Vue d'ensemble](/websites/overview-tab/), et non un onglet à part entière. L'ancienne adresse `/sites/<name>/ssh` fonctionne toujours et redirige vers la vue d'ensemble.

Utilisez-la pour téléverser des fichiers et gérer le site web depuis la ligne de commande ou un logiciel SFTP.

## Informations de connexion

La carte affiche **Hôte**, **Port**, **Compte** et **État** (Activé / Désactivé). Cliquez sur un champ pour copier sa valeur.

## Activer la connexion

Cliquez sur **Activer la connexion**. Le panneau génère un mot de passe aléatoire et l'affiche **une seule fois** sur la page de résultat. Le panneau ne le stocke nulle part, copiez-le donc immédiatement.

## Réinitialiser le mot de passe

**Réinitialiser le mot de passe** empêche immédiatement l'ancien mot de passe de fonctionner. Les logiciels SFTP et toute personne utilisant le compte doivent saisir le nouveau, qui n'est lui aussi affiché qu'une seule fois.

## Désactiver la connexion

**Désactiver la connexion** verrouille le mot de passe=[REDACTED_PASSWORD] ; le compte ne peut plus se connecter via SSH ou SFTP. Le site web continue de fonctionner. Réactiver la connexion crée un nouveau mot de passe.

Tant que la connexion est désactivée, le [Terminal](/websites/terminal/) et le gestionnaire de fichiers du panneau sont également indisponibles.

## La clé du panneau

Le terminal et le gestionnaire de fichiers se connectent avec une clé distincte, ils n'ont donc pas besoin du mot de passe ci-dessus. La clé affiche l'un des trois états suivants :

- **Connexion possible** : normal.
- **Connexion impossible, restaurez-la** : cliquez sur **Restaurer la clé** et le panneau réinstalle la clé.
- **Non vérifiée**.
