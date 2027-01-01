---
title: Journaux
description: Consultez et recherchez les journaux d'accès, d'erreurs et d'application d'un site web.
---

:::note
Les services systemd en arrière-plan, les vHosts bruts et les instructions de journaux systemd concernent Debian/Ubuntu et EL, pas Alpine. Sur Alpine, utiliser les journaux disponibles du site. Seuls les administrateurs globaux peuvent modifier les vHosts bruts.
:::

L'onglet **Journaux** affiche les dernières lignes des journaux du site web, les plus récentes en bas. Il est en lecture seule : rien ne peut être modifié ni supprimé ici.

## Types de journaux

Choisissez-en un en haut à droite :

- **Accès** : chaque requête envoyée au site web.
- **Erreurs** : les erreurs Nginx.
- **Application** : uniquement pour les sites Node.js et Python, lu depuis le service systemd du site web.

## Recherche et nombre de lignes

- **Recherche** filtre les lignes contenant le texte saisi (100 caractères maximum).
- **Lignes** définit combien des dernières lignes afficher.
- Cliquez sur **Afficher** pour appliquer.

Au-dessus de la zone de journal, vous voyez le chemin du fichier, sa taille, le nombre de lignes correspondantes, ainsi qu'un badge **Tronqué** lorsque le résultat est trop long. Si le fichier n'existe pas encore, le panneau affiche le chemin qu'il a cherché.

## Rotation des journaux

Les anciens journaux sont archivés chaque jour et 14 copies sont conservées.

:::tip
Lorsqu'un site web renvoie une erreur 500 ou 502, ouvrez d'abord le journal **Erreurs**, puis **Application** (pour Node.js et Python) afin de trouver la cause.
:::
