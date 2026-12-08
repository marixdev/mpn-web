---
title: Adicionando DNS pelo Cloudflare
description: Deixe o painel adicionar ao Cloudflare os registros DNS de um domínio de e-mail para você.
---

Se o domínio de e-mail usa os servidores de nomes do Cloudflare, o painel pode adicionar os registros DNS (MX, SPF, DKIM, DMARC) para você, sem que precise copiá-los manualmente. O botão **Add DNS through Cloudflare** fica ao lado do domínio na página [E-mail](/pt-br/email/) ou na aba E-mail do site.

## Criar um token de API

1. Abra a página de tokens de API do Cloudflare.
2. Escolha **Create Token** e use o modelo **Edit zone DNS**.
3. Em **Zone Resources**, selecione a zona do domínio. Permissões necessárias: **Zone · DNS · Edit** e **Zone · Zone · Read**.
4. Crie o token, copie-o, cole-o no campo **API token** do painel e clique em **Add records**.

O token é usado apenas nesta execução e **não é armazenado** no servidor. Depois, exclua o token no Cloudflare.

## Resultado de cada registro

- **Added**
- **Already exists**: mantido como está.
- **Differs from the existing record**: outro registro ocupa este lugar, e o painel não o sobrescreve nem o exclui. Verifique e edite-o no Cloudflare se quiser alterá-lo.
- **Error**

Se o nome do servidor de e-mail não tiver um registro A e a máquina tiver um IP público, o painel também adiciona um registro A **sem o proxy do Cloudflare**, já que o e-mail não passa pelo proxy.

## Erros comuns

| Mensagem | O que fazer |
|---|---|
| Cloudflare rejected the token | Verifique se o token inteiro foi copiado |
| Token lacks permission | Precisa de Zone · DNS · Edit e Zone · Zone · Read |
| No zone found for this domain | Selecione a zona correta ao criar o token |
| Cloudflare is rate limiting | Tente novamente após um minuto |
