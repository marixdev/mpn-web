---
title: Introdução
description: "O que é o Mini Panel: um painel de controle leve para VPS, em um único binário Go, para sites, bancos de dados, e-mail, SSL e backups."
---

## Suporte e limites de 1.5.0

- RAM mínima de 256 MiB; 512 MiB recomendados. Em 256 MiB: sites estáticos, proxy reverso, PHP e CLI SQLite; gerenciamento de bancos, serviços pesados e apps em segundo plano ficam ocultos. 128 MiB sem suporte oficial.
- Alpine Linux 3.25 (amd64/arm64) usa OpenRC e pacotes musl nativos. HTTPS do painel fixo em 2610; publicação web (80/443) ativa por padrão, SSH/SFTP separado. MySQL e PageSpeed indisponíveis no Alpine; MariaDB, PostgreSQL e Valkey (protocolo Redis) no perfil completo.

O Mini Panel (`mpn`) é um painel de administração de servidor web escrito em Go e distribuído como um único binário. Ele foi feito para VPS de baixa especificação (a partir de 256 MiB de RAM), sem exigir contêineres nem um runtime Go separado.

## O que o Mini Panel gerencia

- **Sites**: PHP, Node.js, Python, Go / binário Linux, estáticos e proxy reverso. Cada tipo tem sua própria aba de configurações.
- **Bancos de dados**: MariaDB, MySQL ou PostgreSQL, com uma conta dedicada para cada banco e acesso pelo navegador via phpMyAdmin ou Adminer.
- **Redis / Memcached**: Redis e Memcached com sockets privados, usuários de site separados e limites de memória configuráveis.
- **E-mail**: Postfix + Dovecot + OpenDKIM, com webmail por domínio.
- **SSL**: Let's Encrypt com renovação automática, ou seu próprio certificado.
- **Backups**: backups automáticos noturnos, mantendo os 7 mais recentes, com cópia externa para Google Drive, S3, Backblaze B2, SFTP, WebDAV ou FTP.
- **Firewall**: usa nftables e mantém abertas as portas do SSH e do painel nas regras padrão.
- **Segurança**: ModSecurity e fail2ban, além de varreduras YARA opcionais que reportam PHP e JavaScript suspeitos sem excluir arquivos.
- **Monitoramento**: CPU, memória, disco e rede em tempo real.

## Para que serve o Mini Panel

O Mini Panel é para quem administra por conta própria uma ou algumas VPS pequenas e quer hospedar sites, bancos de dados e e-mail nelas sem digitar comandos a cada tarefa. O painel cuida do trabalho do dia a dia: criar sites, emitir certificados SSL, fazer backups, abrir portas do firewall e ler logs.

O Mini Panel foi projetado para usar pouca memória. O painel em si não precisa de MySQL nem de PHP. A instalação exige uma VPS com pelo menos 256 MiB de RAM. A necessidade real de memória depende dos sites e serviços que você executa.

## Visão geral da arquitetura

O painel é dividido em duas partes separadas:

1. **`mpn-web`**: roda sem privilégios de root e serve apenas a interface HTTP(S).
2. **`mpn-root`** (helper): roda como root e executa os comandos reais do sistema (criar sites, instalar serviços...).

Para operações privilegiadas do sistema, a interface web envia um `ctl.Request` ao helper root. A separação de privilégios reduz a superfície de ataque do processo web.

## Próximos passos

- [Instalar](/install/) na sua VPS.
- [Configuração inicial](/setup/) para criar a conta de administrador.
