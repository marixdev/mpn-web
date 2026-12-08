---
title: vHost personalizado
description: Veja e edite manualmente a configuração Nginx de um site.
---

A aba **vHost** mostra a configuração completa do Nginx do site e permite reescrevê-la quando você precisa de regras de reescrita, cabeçalhos ou locations especiais.

## Padrão e personalizado

O selo no topo da aba mostra o estado:

- **Default**: configuração gerada pelo painel. As alterações nas abas [Visão geral](/pt-br/websites/overview-tab/) e [SSL](/pt-br/websites/ssl/) a atualizam automaticamente.
- **Custom**: depois que você salva um conteúdo diferente do que o painel gera.

## Editando a configuração

1. Edite o texto no campo **Configuration**.
2. Clique em salvar.

O painel valida com `nginx -t` antes de aplicar. Se o Nginx relatar um erro, **a configuração em execução é mantida** e o erro detalhado aparece na página. O tamanho máximo é exibido abaixo do campo.

:::caution
Se o site tiver SSL, mantenha o bloco `location /.well-known/acme-challenge/` para que o certificado Let's Encrypt possa ser renovado.
:::

## Limites de uma configuração escrita manualmente

O Nginx abre os arquivos de log como root antes de mudar para a conta do worker, por isso o painel verifica mais a fundo uma configuração escrita manualmente (a partir da 1.2.0):

- `access_log` e `error_log` só podem gravar em um arquivo em `/var/log/mpn/sites/<website>/` (ou `off`, `stderr`, `syslog:`).
- Diretivas que leem outros arquivos ou afetam a máquina inteira são recusadas: `include` (exceto os arquivos de parâmetros do Nginx e do painel), `load_module`, `ssl_certificate` fora das pastas de certificados do site, `*_temp_path`, `*_cache_path`, `user`, `pid` e semelhantes.

O painel indica a linha que recusa. Um site cuja configuração manual existente viole esses limites relata um erro na próxima aplicação até que você corrija essa linha.

## Enquanto uma configuração personalizada está ativa

Estas alterações **não são aplicadas automaticamente** a uma configuração escrita manualmente, e o painel as recusa até que você volte ao padrão:

- alterar o domínio,
- ativar ou remover o SSL,
- alterar o redirecionamento HTTPS.

A renovação do Let's Encrypt continua funcionando.

## Redefinindo para o padrão

Enquanto o vHost estiver personalizado, uma seção **Reset to default configuration** aparece na parte inferior da aba. O botão dela descarta a configuração escrita manualmente e deixa o painel gerá-la novamente. Seu texto personalizado é perdido, então copie-o para outro lugar antes, se ainda precisar dele.
