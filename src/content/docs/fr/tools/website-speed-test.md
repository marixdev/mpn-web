---
title: Test de vitesse du site
description: Test de vitesse du site · Mini Panel v1.3.6
---

![Test de vitesse du site](../../../../assets/screenshots/fr/website-speed-test.webp)

Ouvrez Website Speed Test dans le menu principal, choisissez le domaine et le mode mobile ou ordinateur, puis lancez le test. Il affiche le statut HTTP, le temps DNS, le TTFB (temps jusqu’au premier octet), le temps total et les octets reçus. Ce n’est pas le chargement complet du navigateur. CheckHost fournit des résultats régionaux.

## PageSpeed Insights

Un administrateur active PageSpeed Insights API dans Google Cloud Console, crée une clé dans Credentials, la limite à cette API et l’enregistre dans le panneau. PageSpeed Insights affiche les scores Lighthouse (performance, accessibilité, bonnes pratiques, SEO) et les métriques disponibles LCP, CLS, TBT, INP, FCP et Speed Index. Une valeur absente ne vaut pas zéro. Export CSV ou HTML après le test.

- [Google Cloud Console](https://console.cloud.google.com/apis/library/pagespeedonline.googleapis.com)
- [Credentials](https://console.cloud.google.com/apis/credentials)
