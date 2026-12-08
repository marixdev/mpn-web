---
title: E-mail
description: Seu próprio servidor de e-mail com Postfix, Dovecot e OpenDKIM; domínios, caixas de e-mail e aliases.
---

![The panel's Email page](../../../../assets/screenshots/en/email.png)

A página **Email** gerencia o servidor de e-mail de todo o servidor: ele recebe e envia e-mails para os domínios dos seus sites, e as caixas de e-mail são lidas via IMAP. O servidor de e-mail só é instalado quando você o ativa.

## Ativando o servidor de e-mail

Quando ativado, o painel instala o Postfix (recebimento e envio), o Dovecot (caixas de e-mail, IMAP) e o OpenDKIM (assinatura). Esses três serviços usam cerca de 40 a 80 MB de RAM. Desativá-lo interrompe os serviços e mantém as caixas de e-mail e as chaves DKIM.

1. Informe o **Mail server name** (nome do servidor de e-mail), por exemplo `mail.example.com`.
2. Aponte o registro **A** dele para o IP do servidor e defina o **PTR** (DNS reverso) do IP com o mesmo nome no seu provedor de hospedagem.
3. Clique em **Enable mail server**.

O painel abre as portas de e-mail no firewall se o firewall do painel estiver ativado. Muitos provedores de VPS bloqueiam a porta 25 de saída. Peça a eles que a liberem se os e-mails não forem enviados.

Se o Exim, o Sendmail ou o OpenSMTPD estiver ocupando a porta 25 na máquina, remova-o primeiro.

## Certificado TLS

O certificado inicial é autoassinado, portanto os aplicativos de e-mail exibirão avisos. Clique em **Get Let's Encrypt certificate** para o nome do servidor de e-mail antes do uso real. Ele exige que o registro A esteja correto e que o Nginx esteja em execução na porta 80. O painel o renova automaticamente.

## Domínios de e-mail

Adicione um domínio em **Mail domains**. O painel cria uma chave DKIM e mostra os registros DNS a adicionar (MX, SPF, DKIM, DMARC). O DMARC começa em modo de monitoramento (`p=none`).

Se o domínio usa o Cloudflare, consulte [Adding DNS through Cloudflare](/pt-br/email/cloudflare/).

## Caixas de e-mail e aliases

Você também pode gerenciar caixas de e-mail e aliases na aba **Email** de cada site.

- **Mailboxes**: nome, uma senha de 10 a 128 caracteres (o painel armazena apenas um hash) e um tamanho máximo opcional.
- **Aliases**: o e-mail enviado para um alias é encaminhado para até 20 endereços de destino, incluindo endereços em outros domínios.
- Excluir um domínio remove do painel todas as suas caixas de e-mail e aliases. Marque a caixa extra para também excluir do disco os e-mails armazenados.

### Criar caixas de e-mail a partir de um arquivo

Na aba **Email** do site, o formulário de nova caixa de e-mail começa com uma senha aleatória editável. Para criação em massa, envie um único arquivo CSV UTF-8, Excel `.xlsx` ou TXT UTF-8 com até 50 caixas de e-mail e tamanho máximo de 256 KiB. Use `address,password,quota_mb` no CSV ou na primeira planilha do Excel, ou um endereço por linha no TXT. Use nomes locais ou endereços completos no domínio de e-mail do site. Deixe as senhas em branco para gerá-las e copie as senhas geradas dos resultados antes de sair da página.

## Configurações do cliente de e-mail

- **Entrada (IMAP)**: o nome do seu servidor de e-mail, porta 993 (SSL/TLS).
- **Saída (SMTP)**: porta 465 (SSL/TLS) ou 587 (STARTTLS).
- O nome de usuário é o endereço de e-mail completo.

Próximo: [Webmail](/pt-br/email/webmail/).
