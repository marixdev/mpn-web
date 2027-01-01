---
title: SSH/SFTP
description: Ative o login SSH/SFTP, redefina a senha e restaure a chave do painel.
---

:::note
O perfil completo Alpine (512 MiB nominais ou mais) suporta o gerenciador WordPress e aplicativos PHP com um clique em Nginx ou Apache híbrido, com PHP nativo ou compilado conforme os mínimos (WordPress ≥7.4; Laravel/Yii ≥8.2; CodeIgniter/CakePHP ≥8.2; phpBB ≥7.2). PHP 8.1/8.2 usam intl verificado quando necessário. Recomenda-se 1 GiB para Composer. PHP antigo é apenas para compatibilidade; as verificações de segurança não são ignoradas. SSH/SFTP é habilitado por site.
:::

SSH/SFTP é um card na aba [Visão geral](/websites/overview-tab/), não uma aba própria. O endereço antigo `/sites/<name>/ssh` continua funcionando e redireciona para a Visão geral.

Use-o para enviar arquivos e gerenciar o site pela linha de comando ou por um software SFTP.

## Detalhes de conexão

O card mostra **Host**, **Port**, **Account** e **State** (On / Off). Clique em um campo para copiar o valor dele.

## Ativando o login

Clique em **Enable login**. O painel gera uma senha aleatória e a mostra **apenas uma vez** na página de resultado. O painel não a armazena em lugar nenhum, então copie-a imediatamente.

## Redefinindo a senha

**Reset password** faz a senha antiga deixar de funcionar imediatamente. O software SFTP e qualquer pessoa que use a conta precisam informar a nova senha, que também é mostrada apenas uma vez.

## Desativando o login

**Disable login** bloqueia a senha=[REDACTED_PASSWORD] conta não poderá mais entrar por SSH ou SFTP. O site continua funcionando. Ativar o login novamente cria uma nova senha.

Enquanto o login estiver desativado, o [Terminal](/websites/terminal/) e o gerenciador de arquivos do painel também ficam indisponíveis.

## A chave do painel

O terminal e o gerenciador de arquivos entram com uma chave separada, portanto não precisam da senha acima. A chave mostra um de três estados:

- **Can sign in**: normal.
- **Cannot sign in, restore it**: clique em **Restore key** e o painel reinstala a chave.
- **Not checked**.
