---
title: Connexion
description: Connectez-vous au panneau, y compris avec l'authentification à deux facteurs.
---

Une fois que vous avez un [compte](/fr/setup/), ouvrez `https://<vps-ip>:2610/login`.

![Page de connexion avec les champs nom d'utilisateur et mot de passe](../../../assets/screenshots/en/login.png)

## Connexion classique

Saisissez votre nom d'utilisateur et votre mot de passe, puis cliquez sur **Se connecter**.

Après trop de tentatives échouées, le panneau bloque temporairement les tentatives de connexion depuis votre adresse IP pendant quelques dizaines de secondes. Il s'agit d'une protection intégrée contre les attaques par devinette de mot de passe, qui rend inutile une jail fail2ban distincte pour la page de connexion elle-même (fail2ban reste utilisé sur la [page Sécurité](/fr/security/) pour SSH).

## Connexion avec l'authentification à deux facteurs (2FA)

Si vous avez activé la 2FA dans les [paramètres du compte](/fr/account-settings/), après avoir saisi le bon mot de passe, le panneau affiche une étape supplémentaire qui demande le code à 6 chiffres de votre application d'authentification (Google Authenticator, Authy...).

Cette étape est limitée dans le temps : si vous attendez trop longtemps ou saisissez un mauvais code trop de fois, la session de connexion expire et vous devrez ressaisir votre mot de passe depuis le début.

## Mot de passe oublié

Mini Panel n'a pas de procédure de « mot de passe oublié » par e-mail, car le panneau n'a pas besoin d'un serveur de messagerie. Pour réinitialiser votre mot de passe si vous êtes bloqué, connectez-vous en SSH au VPS en tant que root et exécutez :

```bash
mpn web passwd
```

Cette commande demande un nom d'utilisateur et un nouveau mot de passe directement dans le terminal, puis écrase le compte existant.
