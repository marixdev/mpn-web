---
title: Paramètres du compte
description: Modifier le mot de passe administrateur et activer l'authentification à deux facteurs (2FA).
---

## Support et limites de 1.5.0

- Paramètres du compte : TOTP à la connexion uniquement ou pour les actions sensibles choisies, modifiable. Les droits délégués ne sont pas réutilisés après recréation. Configuration nginx brute réservée aux administrateurs globaux ; tickets de navigateur de BD limités et expirants.

![The account settings page](../../../assets/screenshots/fr/settings.png)

Ouvrez le menu **Compte** en haut, puis choisissez **Paramètres**. Cette page permet de gérer le mot de passe du compte administrateur et l'authentification à deux facteurs.

## Modifier le mot de passe

Saisissez le **Mot de passe actuel**, puis le **Nouveau mot de passe** deux fois, et cliquez sur **Modifier le mot de passe**. Le nouveau mot de passe doit être différent de l'actuel et compter entre la longueur minimale indiquée sur la page et 256 caractères. Après la modification, les autres navigateurs connectés avec l'ancien mot de passe sont déconnectés.

## Authentification à deux facteurs (2FA)

En plus du mot de passe, la connexion exige un code à 6 chiffres généré par une application d'authentification sur votre téléphone, comme Google Authenticator, Microsoft Authenticator ou Authy.

### Activer la 2FA

1. Cliquez sur **Activer la 2FA**.
2. Scannez le code QR avec l'application d'authentification, ou saisissez la **Clé manuelle** dans l'application.
3. Saisissez le code à 6 chiffres qui s'affiche alors et cliquez sur **Confirmer et activer**.

À la prochaine connexion, saisissez votre mot de passe, puis le code à six chiffres. Après trop de tentatives erronées, vous devez vous reconnecter depuis le début.

### Désactiver la 2FA

Cette action exige à la fois le mot de passe et le code actuel, afin qu'une personne qui s'empare de votre session ne puisse pas la désactiver.

### Retrouver l'accès sans votre application d'authentification

Connectez-vous au serveur en SSH et exécutez la commande affichée sur la page Paramètres pour désactiver la 2FA, puis connectez-vous avec le mot de passe seul.

## Mettre à jour le panneau

La mise à jour dispose de sa propre page : cliquez sur **Mise à jour** dans le menu principal. Elle affiche la version en cours d'exécution. Cliquez sur **Rechercher des mises à jour** ; lorsqu'une nouvelle version est disponible, cliquez sur **Mettre à jour**. Consultez [Installation › Mise à jour](/install/#updating) pour savoir comment le panneau vérifie la signature et revient à l'ancien programme.
