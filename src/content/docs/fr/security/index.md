---
title: Sécurité
description: Le certificat SSL du panneau lui-même, le pare-feu applicatif web ModSecurity avec les règles OWASP, fail2ban et les adresses des visiteurs derrière Cloudflare.
---

![La page Sécurité](../../../../assets/screenshots/fr/security.png)

La page **Sécurité** couvre : le certificat SSL du panneau lui-même, le blocage des attaques contre les sites web (ModSecurity avec les règles OWASP), le bannissement automatique des adresses qui devinent des mots de passe (fail2ban) et l'analyse antimalware optionnelle avec YARA.

## Certificat SSL du panneau

La première carte indique quel certificat le panneau utilise. Une nouvelle installation utilise un certificat **auto-signé**, donc les navigateurs avertissent que la connexion n'est pas sécurisée lorsque vous ouvrez le panneau par son adresse IP. Émettez un certificat pour un domaine afin de supprimer cet avertissement.

Le panneau (port 2610) et phpMyAdmin (port 2611) partagent un même certificat. L'émettre une seule fois supprime donc l'avertissement sur les deux ports.

| Source | Signification |
|---|---|
| **Auto-signé** | Le choix par défaut. Les navigateurs avertissent ; ne l'utilisez que tant que vous n'avez pas de domaine |
| **Let's Encrypt** | Gratuit, renouvelé automatiquement 30 jours avant l'expiration (avec le même minuteur que les certificats des sites web) |
| **Certificat personnalisé** | Un certificat acheté ou obtenu ailleurs. Il n'est pas renouvelé automatiquement |

Une fois un certificat installé, la carte affiche le domaine, la source et les adresses d'accès. Un avertissement apparaît si le certificat **ne couvre pas** le domaine utilisé.

### Émettre avec Let's Encrypt

1. Choisissez un domaine distinct pour le panneau, par exemple `panel.example.com`. N'utilisez pas le nom d'un site web : le panneau le refuse.
2. Faites pointer l'enregistrement **A** du domaine vers l'adresse IP du serveur. La carte indique l'IP à utiliser.
3. Ouvrez le port 80 sur Internet, y compris dans le pare-feu de votre hébergeur de VPS.
4. Saisissez le domaine et cliquez sur **Émettre le certificat**.

Le panneau vérifie d'abord le DNS. Si le domaine ne pointe pas encore vers le serveur, il signale le problème au lieu d'envoyer une demande qui serait rejetée. Pour la vérification, le panneau ouvre un bloc serveur Nginx sur le port 80 uniquement pour le domaine du panneau. Il répond au défi Let's Encrypt et envoie les autres requêtes vers le port du panneau. Ce flux de travail du panneau n'émet des certificats que pour des noms de domaine.

### Coller un certificat personnalisé

Saisissez le domaine, puis les champs **Certificat**, **Clé privée** et **Chaîne intermédiaire** (facultatif), comme dans [l'onglet SSL d'un site web](/websites/ssl/). Le certificat doit couvrir le domaine ci-dessus. Pour un certificat d'origine Cloudflare ou une autorité de certification privée, cochez l'option permettant d'installer le certificat même si les navigateurs ne font pas confiance à la chaîne.

:::caution
Un certificat personnalisé n'est pas renouvelé automatiquement. Collez-en un nouveau avant son expiration.
:::

### Adresses d'accès

Une fois qu'un certificat correspond au domaine, la carte liste les adresses qui fonctionnent :

- Panneau : `https://domain:2610`, phpMyAdmin : `https://domain:2611`.
- Avec un certificat Let's Encrypt ou personnalisé qui correspond au nom, Nginx sert aussi le domaine sur le port 443 : le panneau à `https://domain` et phpMyAdmin à `https://domain/pma/`. Ouvrir le panneau par son IP utilise toujours les deux ports ci-dessus.

:::note
Une session de connexion est liée à l'adresse sur laquelle elle a été créée. Après avoir changé le certificat, ouvrez le panneau avec le nouveau domaine et reconnectez-vous.
:::

### Revenir à l'auto-signé

Ouvrez **Revenir au certificat auto-signé** et cliquez sur **Utiliser le certificat auto-signé**. Le panneau cesse de répondre sur ce domaine et n'est plus accessible que par adresse IP avec le certificat auto-signé.

## Pare-feu applicatif web

Il inspecte chaque requête envoyée à un site web afin de bloquer les injections SQL, le XSS, les lectures de fichiers non autorisées, l'exécution de commandes à distance et les scanners. Il s'applique à tous les sites web. Le panneau et phpMyAdmin en sont exemptés.

| Mode | Signification |
|---|---|
| **Désactivé** | Aucune inspection, aucun paquet installé |
| **Détection seule** | Journalise les requêtes que les règles bloqueraient, mais les laisse passer |
| **Blocage** | Bloque les requêtes fautives et renvoie 403 |

:::tip
Utilisez **Détection seule** pendant quelques jours avant de passer à **Blocage**, afin de vérifier qu'aucun plugin ni code personnalisé n'est bloqué par erreur.
:::

La première fois, le panneau installe `libnginx-mod-http-modsecurity` et `modsecurity-crs`. Le jeu de règles utilise environ 30 à 60 Mo de RAM. Les requêtes interceptées sont écrites dans `/var/log/mpn/modsec_audit.log` (conservé 7 jours). Les requêtes réellement bloquées sont aussi écrites dans `/var/log/mpn/sites/<website>/error.log`.

Sur Alpine 3.25 (AMD64/ARM64), ModSecurity avec OWASP CRS est disponible avec le profil complet (512 MiB nominaux ou plus). Activer la détection ou le blocage dans Sécurité installe automatiquement le module natif vérifié de Nginx 1.30.9. Désactiver décharge le module ; il est masqué à 256 MiB. Journal Alpine : `/var/log/mpn-modsec/audit.log`.

## Adresses des visiteurs derrière Cloudflare

Lorsque les sites web passent par le proxy Cloudflare, Nginx ne voit que les adresses de Cloudflare. Activez la carte **Adresses des visiteurs derrière Cloudflare** pour que les journaux, fail2ban et le pare-feu voient la véritable adresse du visiteur. Depuis un terminal : `mpn security cloudflare -on -apply`.

Nginx prend l'adresse dans l'en-tête `CF-Connecting-IP` uniquement pour les connexions provenant des réseaux publiés par Cloudflare ; l'en-tête envoyé par toute autre source est ignoré. Désactivé par défaut.

## fail2ban

Il bannit une adresse IP après plusieurs échecs de connexion SSH ou au panneau, et après de nombreuses requêtes bloquées par les règles OWASP. Un bannissement dure 1 heure.

- **Adresses jamais bloquées** : une IP ou un réseau par ligne. Votre IP actuelle est toujours ajoutée lorsque vous l'activez.
- **Jails** : SSH, Connexion au panneau, Bloqué par les règles OWASP. Le tableau affiche les échecs, les adresses actuellement bannies et le total des bannissements.
- **Débannir** : lève immédiatement le bannissement d'une adresse.

## Analyse antimalware avec YARA

Depuis la version 1.2.7, **Sécurité → Analyse antimalware** peut analyser le PHP et le JavaScript des sites web à la recherche de motifs associés aux webshells, aux portes dérobées et aux mineurs Node.js. Activez-la pour installer YARA et activer les analyses nocturnes ; **Analyser maintenant** lance une vérification immédiate. La page affiche les résultats par site web, et un résultat peut être ignoré après examen.

La tâche nocturne s'exécute avec une faible priorité CPU et disque, limitée à 25 % d'un cœur de CPU. Elle ne lit normalement que les fichiers nouveaux ou modifiés, ignore `node_modules` et `vendor`, et ignore les fichiers de plus de 2 Mo. Ces exclusions signifient qu'elle n'inspecte pas tous les fichiers. Un résultat doit être examiné ; un résultat vierge ne prouve pas qu'un site web est exempt de malware. L'analyseur se contente de signaler : il ne met en quarantaine, ne supprime et ne modifie aucun fichier du site web.

Commandes SSH (à exécuter en tant que root) :

```sh
mpn scan status
mpn scan enable -apply
mpn scan run -all -apply
mpn scan run -site example-com -full -apply
mpn scan disable -apply
```

Pour ignorer un résultat examiné, utilisez `mpn scan ignore -site example-com -file path/to/file.php -apply`. Le chemin est relatif à la racine du document de ce site web.
