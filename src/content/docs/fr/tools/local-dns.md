---
title: DNS local
description: Gérez des zones DNS faisant autorité avec BIND9 et associez un VPS secondaire.
---

## Support et limites de 1.5.0

- Sauvegardes avec instantanés SQLite cohérents via WAL ; restauration sans écraser un ID existant. Sur Alpine, agent DNS séparé sous OpenRC ; DNS autoritatif exige TCP et UDP 53.

Le DNS local est disponible depuis Mini Panel **1.4.0** et désactivé par défaut. En tant qu’administrateur, ouvrez **DNS → Local DNS** pour fournir un DNS faisant autorité avec BIND9 sur votre VPS. Pour les zones restant hébergées sur Cloudflare, utilisez **DNS → Cloudflare**. [Cloudflare DNS](/fr/tools/cloudflare-dns/).

## Configurer le serveur primaire

**Configuration requise (à partir de v1.4.1) :** le serveur DNS primaire prend en charge Debian et Ubuntu (APT), ainsi qu’AlmaLinux, Rocky Linux, CentOS Stream et RHEL (DNF). Mini Panel installe les paquets BIND9 natifs et configure le service avec les contextes SELinux sur les systèmes RPM. En v1.4.0, ces systèmes sont pris en charge uniquement comme agents DNS secondaires ; effectuez la mise à jour avant de les utiliser comme serveur primaire.

![DNS local](../../../../assets/screenshots/fr/local-dns.webp)

1. Cliquez sur **Démarrer le DNS local**. Mini Panel installe BIND9 sur les systèmes APT et DNF pris en charge si nécessaire. Si un autre service utilise le port 53, déplacez-le avant d’activer le DNS local.
2. Choisissez **Créer une zone → Zone primaire**, renseignez le domaine et le serveur de noms, puis ouvrez **Gérer** pour ajouter des enregistrements. Utilisez `@` pour le domaine lui-même ou `www`, par exemple, pour un sous-domaine.
3. Autorisez le port 53 entrant en UDP et TCP dans le pare-feu du serveur et celui de l’hébergeur.

## Installer le DNS Agent sur un VPS secondaire

![DNS local — DNS Agent](../../../../assets/screenshots/fr/local-dns-agents.webp)

1. Sur le primaire, ouvrez **DNS → Local DNS → Serveurs secondaires**. Saisissez l’IP, le compte SSH root et le mot de passe du VPS secondaire, puis cliquez sur **Install and connect** (Installer et connecter).
2. Comparez l’empreinte SSH affichée avec celle obtenue indépendamment dans la console du VPS secondaire. Confirmez uniquement si elles correspondent et gardez la page ouverte pour suivre la progression.
3. Le primaire doit pouvoir atteindre le port TCP 22 du secondaire. Le compte SSH root doit autoriser la connexion par mot de passe. Si l’IP SSH sortante du primaire ne convient pas au transfert de zone, ouvrez **IP du serveur primaire** et saisissez l’adresse accessible depuis le secondaire.
4. Une fois l’agent actif, ouvrez la zone primaire puis **Serveurs de noms et transfert de zone**. Renseignez le serveur de noms secondaire, sélectionnez son IP enregistrée, enregistrez puis cliquez sur **Vérifier la synchronisation**. Des numéros de série SOA identiques indiquent la même version de zone.

Le VPS secondaire nécessite uniquement le DNS Agent autonome, sans interface web Mini Panel. Debian, Ubuntu et les systèmes Enterprise Linux utilisant DNF sont pris en charge. **Créer une zone → Zone secondaire** configure la machine où Mini Panel est exécuté pour recevoir une zone ; pour un autre VPS, utilisez **Serveurs secondaires**.

Si vous utilisez des clés SSH ou si l’accès root par mot de passe est désactivé, ouvrez **Manual setup** (Configuration manuelle). Téléchargez l’agent de la [version 1.4.1](https://github.com/marixdev/mini-panel/releases/tag/v1.4.1), vérifiez sa somme de contrôle avec le manifeste signé puis suivez le [guide d’association manuelle](https://github.com/marixdev/mini-panel/blob/v1.4.1/docs/local-dns.md#add-a-secondary-server-with-the-dns-agent).

## Déléguer le domaine

Testez directement les deux serveurs de noms en UDP et TCP avant de modifier la délégation chez le bureau d’enregistrement. Si les serveurs de noms se trouvent dans le domaine délégué, créez des enregistrements glue chez le registraire. Les enregistrements sauvegardés dans Mini Panel mettent à jour le DNS local ; le DNS public utilise les serveurs déjà délégués.
