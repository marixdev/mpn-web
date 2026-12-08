---
title: Configuration initiale
description: Créez le premier compte administrateur du panneau.
---

Après l'[installation](/fr/install/), ouvrez le **lien de configuration** affiché par l'installateur, sous la forme `https://<vps-ip>:2610/setup?t=…`. Ce lien contient une clé à usage unique. Si vous ouvrez `/setup` sans la clé, la page indique qu'elle est verrouillée, ce qui empêche une personne connaissant l'adresse du panneau de créer le compte.

Si vous avez perdu le lien, connectez-vous au serveur en SSH et exécutez la commande ci-dessous pour l'afficher de nouveau. Le message de connexion SSH l'affiche également tant que le compte n'existe pas.

```bash
mpn web setup-link
```

![Page de configuration initiale avec le formulaire de création du nom d'utilisateur et du mot de passe administrateur](../../../assets/screenshots/en/setup.png)

## Création du compte

Remplissez le formulaire :

- **Nom d'utilisateur** : lettres minuscules, chiffres, traits d'union et tirets bas uniquement, en commençant par une lettre.
- **Mot de passe** : au moins 12 caractères. Une phrase secrète convient bien, par exemple `purple-horse-jumps-the-fence`.
- **Confirmer le mot de passe** : doit être identique au mot de passe ci-dessus.

Cliquez sur **Create account and sign in**. Le panneau enregistre le compte dans `/var/lib/mpn-web/account.json` (géré directement par le panneau, sans l'assistant root) et vous redirige aussitôt vers la page principale.

:::caution[Un seul compte]
Mini Panel prend en charge un seul compte administrateur et n'a pas de rôles par utilisateur. Protégez le compte avec l'[authentification à deux facteurs](/fr/account-settings/).
:::

## Après la création du compte

- La clé de configuration est supprimée et `/setup` ne s'ouvre plus. Désormais, vous vous connectez via la [page de connexion](/fr/login/) habituelle.
- Activez dès maintenant l'[authentification à deux facteurs (2FA)](/fr/account-settings/), surtout si le panneau est exposé sur une adresse IP publique sans restriction pare-feu sur les personnes pouvant y accéder.
