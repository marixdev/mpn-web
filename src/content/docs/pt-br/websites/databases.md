---
title: Bancos de dados
description: Crie e exclua bancos de dados, altere senhas de bancos de dados e abra o phpMyAdmin ou o Adminer.
---

## Suporte e limites de 1.5.0

- SQLite opcional, sem daemon. Instale em Serviços; no perfil completo, Site → Bancos de dados cria, exclui e gerencia arquivos privados fora da raiz web. Editar linhas/tabelas, importar/exportar JSON, CSV e SQL INSERT literal (100 linhas / 64 KiB por importação, exportação paginada). Sem SQL arbitrário ou dump completo; use backups assinados para recuperação integral.
- Backups incluem snapshots SQLite consistentes com WAL; restauração não sobrescreve ID existente. No Alpine, DNS Agent usa OpenRC separado; DNS autoritativo requer TCP e UDP 53.

A aba **Bancos de dados** gerencia os bancos de dados de um site. Cada banco de dados tem seu próprio usuário, que acessa somente esse banco.

## Lista

A tabela lista cada **Banco de dados e usuário** (ambos compartilham o mesmo nome) com as ações **phpMyAdmin / Adminer**, **Alterar senha** e **Excluir**.

## Adicionando um banco de dados

O campo **Nome (opcional)**:

- Em branco: usa o nome do site, com `-` trocado por `_`.
- Um sufixo como `shop`: resulta em `<website-name>_shop`.
- Apenas letras minúsculas de a a z, dígitos e sublinhados. O nome tem no máximo 32 caracteres, incluindo o prefixo do site.

Clique em **Adicionar banco de dados**. A senha é exibida **uma única vez**, logo após a criação. O sistema não a armazena, então salve-a.

## Alterando a senha

A senha atual deixa de funcionar imediatamente. O arquivo de configuração do site (`wp-config.php`, `.env`...) precisa ser atualizado com a nova senha. A nova senha também é exibida apenas uma vez.

## Excluindo

Isso exclui o banco de dados com todos os seus dados e o respectivo usuário, e **não pode ser desfeito**. Faça um [backup](/websites/backups/) antes se os dados forem importantes.

## phpMyAdmin

Clique em **phpMyAdmin** para abrir uma sessão de administração em uma nova aba. O login usa uma conta temporária com direitos apenas sobre esse banco de dados, que expira após 30 minutos ou quando você sai do phpMyAdmin. A senha real do banco de dados não é alterada e não é armazenada em lugar nenhum.

## PostgreSQL e gerenciamento pelo navegador

A partir da versão 1.2.7, instale o **PostgreSQL 17 ou 18** em **Serviços**. Ele vem dos repositórios PGDG e pode coexistir com o MariaDB ou o MySQL. O PostgreSQL escuta apenas em endereços de loopback e usa autenticação por senha SCRAM.

Ao adicionar um banco de dados, escolha o servidor dele. A escolha fica armazenada com esse banco de dados e não pode ser alterada depois; mover dados entre mecanismos exige uma migração de dados separada. A aba Bancos de dados mostra o servidor de cada banco de dados.

- **MariaDB / MySQL:** abra o **phpMyAdmin**.
- **PostgreSQL:** abra o **Adminer**, instalado junto com o PostgreSQL. O formulário de login independente do Adminer está desativado.

Ambos os botões abrem uma nova aba usando uma conta temporária restrita ao banco de dados selecionado. Ela expira após 30 minutos ou ao sair. Use as credenciais normais do banco de dados do site na sua aplicação, não esta conta temporária do navegador.

O novo tema **Harbor** do phpMyAdmin e a estilização correspondente do painel do Adminer oferecem os modos claro e escuro. Em um servidor existente, execute `sudo mpn panel migrate -apply` para instalar ou atualizar o tema do phpMyAdmin.

Os backups do PostgreSQL usam `pg_dump`; as restaurações usam `psql`. Consulte [Backups](/websites/backups/).
