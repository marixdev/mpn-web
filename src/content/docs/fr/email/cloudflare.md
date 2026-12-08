---
title: Ajouter le DNS via Cloudflare
description: Laissez le panneau ajouter à votre place les enregistrements DNS d'un domaine de messagerie dans Cloudflare.
---

Si le domaine de messagerie utilise les serveurs de noms de Cloudflare, le panneau peut ajouter pour vous les enregistrements DNS (MX, SPF, DKIM, DMARC), ce qui vous évite de les copier à la main. Le bouton **Ajouter le DNS via Cloudflare** se trouve à côté du domaine sur la page [E-mail](/fr/email/) ou dans l'onglet E-mail du site web.

## Créer un jeton d'API

1. Ouvrez la page des jetons d'API de Cloudflare.
2. Choisissez **Create Token** et utilisez le modèle **Edit zone DNS**.
3. Sous **Zone Resources**, sélectionnez la zone du domaine. Autorisations requises : **Zone · DNS · Edit** et **Zone · Zone · Read**.
4. Créez le jeton, copiez-le, collez-le dans le champ **Jeton d'API** du panneau, puis cliquez sur **Ajouter les enregistrements**.

Le jeton est utilisé pour cette seule exécution et n'est **pas stocké** sur le serveur. Supprimez ensuite le jeton dans Cloudflare.

## Résultat pour chaque enregistrement

- **Ajouté**
- **Existe déjà** : laissé tel quel.
- **Diffère de l'enregistrement existant** : un autre enregistrement occupe cet emplacement, et le panneau ne l'écrase ni ne le supprime. Vérifiez-le et modifiez-le dans Cloudflare si vous souhaitez le changer.
- **Erreur**

Si le nom du serveur de messagerie n'a pas d'enregistrement A et que la machine dispose d'une adresse IP publique, le panneau ajoute également un enregistrement A **sans le proxy de Cloudflare**, car le courrier ne passe pas par le proxy.

## Erreurs courantes

| Message | Que faire |
|---|---|
| Cloudflare a rejeté le jeton | Vérifiez que le jeton a été copié en entier |
| Le jeton n'a pas l'autorisation | Il faut Zone · DNS · Edit et Zone · Zone · Read |
| Aucune zone trouvée pour ce domaine | Sélectionnez la bonne zone lors de la création du jeton |
| Cloudflare limite le débit | Réessayez dans une minute |
