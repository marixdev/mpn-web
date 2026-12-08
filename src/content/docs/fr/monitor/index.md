---
title: Surveillance
description: Surveillez le processeur, la mémoire, les disques, le réseau et les services du serveur.
---

![The Monitoring page](../../../../assets/screenshots/en/monitor.png)

La page **Surveillance** affiche l'état du processeur, de la mémoire, des disques et du réseau. Les métriques sont échantillonnées toutes les 30 secondes. Le panneau conserve des échantillons détaillés pour les dernières 24 heures et garde jusqu'à 30 jours d'historique. Un panneau fraîchement installé a besoin de quelques minutes pour collecter deux échantillons avant l'affichage des graphiques.

## Plage de temps

Choisissez **1 heure**, **6 heures**, **24 heures**, **7 jours** ou **30 jours** pour modifier la plage des graphiques. Chaque graphique peut aussi être affiché sous forme de tableau.

Les dernières 24 heures conservent le niveau de détail d'origine, avec un échantillonnage toutes les 30 secondes. L'historique plus ancien est compacté en moyennes de 5 minutes afin de réduire l'utilisation du stockage. Par conséquent, les brefs pics dans les données plus anciennes peuvent être lissés.

## Métriques

- **Processeur** : utilisation du CPU et nombre de cœurs.
- **Mémoire** : mémoire utilisée, hors cache système récupérable, plus le swap.
- **Charge moyenne** : charge sur 1 minute comparée au nombre de cœurs. Une charge égale au nombre de cœurs correspond à une charge complète. Libellés : Normale, Assez élevée, Surchargée.
- **Temps de fonctionnement** : depuis le dernier démarrage.
- **Disque** : utilisation par partition. Les libellés **Se remplit** et **Presque plein** avertissent à l'avance.
- **Réseau** : vitesse de réception et d'envoi sur les interfaces réseau physiques.
- **Services** : En cours d'exécution, Arrêté ou En échec. Gérez-les dans [Services](/fr/services/).
