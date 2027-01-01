---
title: Serviços
description: Inicie, pare, recarregue e instale os componentes gerenciados pelo Mini Panel.
---

## Suporte e limites de 1.5.0

- RAM mínima de 256 MiB; 512 MiB recomendados. Em 256 MiB: sites estáticos, proxy reverso, PHP e CLI SQLite; gerenciamento de bancos, serviços pesados e apps em segundo plano ficam ocultos. 128 MiB sem suporte oficial.
- Alpine Linux 3.25 (amd64/arm64) usa OpenRC e pacotes musl nativos. HTTPS do painel fixo em 2610; publicação web (80/443) ativa por padrão, SSH/SFTP separado. MySQL indisponível no Alpine; MariaDB, PostgreSQL e Valkey (protocolo Redis) no perfil completo.
- Nginx 1.30.9 em todas as famílias. PageSpeed no Debian/Ubuntu, EL e Alpine amd64/arm64 com o perfil de memória completo (512 MiB nominais ou mais); ModSecurity opcional. Mantenha SELinux enforcing.
- PHP 5.6, 7.0–7.4, 8.0–8.5 e Node.js 18/20/22/24/26; versões antigas só por compatibilidade. Visão geral do site → extensões PHP: alternância por site; ionCube preparado se compatível e desligado até ativação. Módulos embutidos ou indisponíveis não podem ser alternados.
- SQLite opcional, sem daemon. Instale em Serviços; no perfil completo, Site → Bancos de dados cria, exclui e gerencia arquivos privados fora da raiz web. Editar linhas/tabelas, importar/exportar JSON, CSV e SQL INSERT literal (100 linhas / 64 KiB por importação, exportação paginada). Sem SQL arbitrário ou dump completo; use backups assinados para recuperação integral.

![A página Serviços](../../../../assets/screenshots/pt-BR/services.png)

A página **Serviços** lista o que o Mini Panel gerencia no servidor. Os componentes instalados podem ser iniciados, parados ou recarregados aqui mesmo. Os componentes que não estão instalados podem ser instalados com um único botão.

## Grupos de serviços

- **Serviços em segundo plano**: os programas de servidor web, segurança e servidor de e-mail. A suíte de e-mail e o fail2ban são instalados a partir de suas próprias páginas.
- **Servidores de banco de dados**: MariaDB ou MySQL (um dos dois), com PostgreSQL opcional ao lado deles. Escolha a versão antes de instalar.
- **Versões do PHP**: instale mais versões quando um site precisar delas. Uma versão só fica em execução quando um site a utiliza, portanto uma versão recém-instalada aparece como parada.
- **Versões do Node.js**: instaladas em `/opt/node`. Um site Node escolhe sua versão na criação ou nas configurações do site.
- **Ferramentas**: phpMyAdmin, aberto pelo botão na aba [Bancos de dados](/websites/databases/) de cada site. A partir da versão 1.2.0, instalar o MariaDB ou o MySQL também instala o phpMyAdmin.

## Estados e ações

Estados: **Não instalado**, **Instalado**, **Em execução**, **Parado**, **Com falha**.

- **Recarregar**: relê a configuração sem derrubar as conexões existentes.
- **Reiniciar**: para e inicia novamente.
- **Parar**: os sites que usam o serviço não funcionarão corretamente até que ele seja iniciado de novo. O painel pede confirmação.
- **Instalar**: pode levar alguns minutos, então não feche a página.
- **Remover**: veja abaixo.

O painel, o SSH e o firewall não aparecem nesta lista, porque pará-los cortaria o seu acesso.

## PostgreSQL e cache (1.2.7)

Instale o PostgreSQL 17 ou 18 a partir dos repositórios PGDG, junto com o MariaDB ou o MySQL. O Adminer é instalado com o PostgreSQL; o phpMyAdmin é instalado com o MariaDB/MySQL. Abra qualquer um deles pela aba [Bancos de dados](/websites/databases/) do site.

Instale o Redis ou o Memcached aqui e, em seguida, ative uma instância separada para cada site na aba [Visão geral](/websites/overview-tab/) dele. Os pacotes sozinhos não ativam o cache para todos os sites.

### PHP antigo com MySQL 8

Instalar o PHP 7.3 ou anterior ativa o plugin de senha legado do MySQL em `99-mpn_legacy.cnf` e reinicia o MySQL. Se a inicialização falhar, o painel remove esse arquivo e inicia o MySQL novamente. Os usuários de banco de dados existentes mantêm a autenticação mais forte até que a senha deles seja redefinida na aba Bancos de dados ou com `mpn db passwd`; essa redefinição os move para o plugin legado. Use este caminho de compatibilidade apenas para aplicações que precisem dele.

## Removendo serviços

As versões do PHP e do Node.js, o fail2ban, o Redis, o Memcached e o PostgreSQL podem ser removidos desta página quando não estiverem em uso. Digite o nome para confirmar. Mova os sites para fora de um runtime em uso, desative as instâncias de cache deles ou remova os bancos de dados PostgreSQL antes de remover o componente correspondente.

O phpMyAdmin e o Adminer não têm um botão Remover separado; eles pertencem ao seu servidor de banco de dados. O MariaDB, o MySQL e os serviços de e-mail não podem ser removidos aqui. Remover o painel inteiro é uma operação separada: veja [Desinstalação](/install/#uninstalling). As remoções são registradas no [log de atividades](/activity/).
