---
title: Aperçu des sites web
description: Consultez vos sites web et découvrez les types de sites pris en charge par Mini Panel.
---

## Support et limites de 1.5.0

- 256 Mio de RAM au minimum ; 512 Mio recommandés. À 256 Mio, sites statiques, proxy inverse, PHP et CLI SQLite ; gestion des bases, services lourds et applications en arrière-plan masqués. 128 Mio non pris en charge officiellement.
- Alpine Linux 3.25 (amd64/arm64) utilise OpenRC et des paquets musl natifs. HTTPS du panneau sur 2610 fixe ; publication web (80/443) activée par défaut, SSH/SFTP distinct. MySQL et PageSpeed absents sur Alpine ; MariaDB, PostgreSQL et Valkey (protocole Redis) sur le profil complet.
- PHP 5.6, 7.0–7.4, 8.0–8.5 et Node.js 18/20/22/24/26 ; anciennes versions pour compatibilité uniquement. Vue d’ensemble → extensions PHP : réglages par site ; ionCube préparé si compatible, désactivé jusqu’à activation. Modules intégrés ou indisponibles non commutables.

La page **Sites web** est la page principale du panneau : elle liste tous les sites web actuellement en cours d'exécution sur le serveur.

![Page de liste des sites web avec un site PHP en cours d'exécution, demo-com](../../../../assets/screenshots/fr/websites.png)

## Informations affichées pour chaque site web

- **Nom** : le nom système du site web (utilisé comme nom de compte SSH/SFTP et nom du répertoire personnel).
- **Type** : PHP, Node.js, Python, Go / binaire Linux, Statique ou Proxy inverse.
- **Domaine** : le domaine principal ; les domaines supplémentaires sont regroupés sous « +N autres domaines ».
- **Détails** : la version du runtime (PHP 8.4, Node 22...) ou l'adresse en amont (pour le proxy inverse).
- **SSL** : indique si un certificat TLS est installé.

## Types de sites web

| Type | Utilisation | Racine de documents par défaut |
|---|---|---|
| **PHP** | WordPress, Laravel, code PHP personnalisé | `htdocs` (ou `public` avec un framework PHP) |
| **Node.js** | Applications Node de longue durée (Express, Next.js...) | le répertoire choisi à la création |
| **Python** | Flask, Django, FastAPI, exécutés dans leur propre virtualenv | le répertoire choisi à la création |
| **Go / binaire Linux** | Exécuter une application HTTP compilée pour Linux, en Go ou dans un autre langage, comme service du site. | le répertoire choisi à la création |
| **Statique** | HTML/CSS/JS simple, sans traitement côté serveur | `htdocs` |
| **Proxy inverse** | Transmet les requêtes à une autre adresse (une application exécutée sur un autre hôte ou port) | non applicable |

Chaque type propose des onglets de paramètres différents lorsque vous ouvrez la page de détail d'un site web. Voir [Ajouter un site web](/websites/add/) et [Onglet Aperçu](/websites/overview-tab/).

## Ce que vous pouvez faire ici

- [Ajouter un nouveau site web](/websites/add/)
- Cliquez sur le nom d'un site web pour ouvrir sa page de détail, avec les onglets : Aperçu, Bases de données, Sauvegardes, et d'autres. Les paramètres SSH/SFTP se trouvent dans Aperçu.
- **Appliquer** : recharge la configuration Nginx du site web (utile après une modification manuelle, ou si la configuration en cours semble désynchronisée des paramètres enregistrés).
- **Supprimer** : supprime le site web du serveur (avec une étape de confirmation avant l'action).

## Gérer des processus Node.js existants avec PM2

Sur un site web Node.js, ouvrez **PM2**. Saisissez le chemin absolu de l'exécutable PM2 et, si vous utilisez un répertoire personnalisé, la valeur de `PM2_HOME` de l'utilisateur Linux du site web. Cliquez sur **Lister les processus**. Le panneau affiche les processus dont le répertoire de travail se trouve à l'intérieur du site et permet de démarrer, d'arrêter ou de redémarrer chacun d'eux.

Conservez l'upstream Nginx existant lors de la reprise d'une application. Si systemd démarre déjà l'application, prévoyez la transition afin qu'un seul gestionnaire de processus la démarre.

## Déployer un site web statique depuis un CI

Sur Debian ou Ubuntu, ouvrez **Déploiement** sur un site statique disposant d'un HTTPS public et d'une configuration Nginx générée par le panneau. Activez les déploiements, puis copiez l'URL affichée et le jeton à usage unique dans la configuration de votre CI sous les noms `DEPLOY_URL` et `DEPLOY_TOKEN`. Stockez le jeton comme un secret.

Après la compilation, compressez en ZIP le contenu du répertoire de sortie, avec `index.html` à la racine. Les limites sont de 64 Mio compressés et de 256 Mio extraits.

```bash
(cd dist && zip -qr ../website.zip .)
digest="$(sha256sum website.zip | cut -d ' ' -f 1)"
curl --fail-with-body --silent --show-error \
  -H "Authorization: Bearer ${DEPLOY_TOKEN}" \
  -H "X-Artifact-SHA256: ${digest}" \
  --data-binary @website.zip "${DEPLOY_URL}"
```

Utilisez le même onglet pour revenir à la compilation précédente ou renouveler le jeton.

## Outils du site web

- Dans Cloudflare DNS, connectez un jeton disposant de Zone Read et DNS Edit pour les zones à gérer.
- Website Speed Test mesure la réponse HTTP depuis le serveur du panneau. Sélectionnez le domaine et l’appareil. CheckHost ajoute des points de mesure et PageSpeed Insights ajoute Lighthouse avec une clé API Google. Exportez le rapport en CSV ou HTML.
