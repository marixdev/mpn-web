---
title: SSL
description: Emita um certificado Let's Encrypt, instale seu próprio certificado, gere uma CSR e ative o redirecionamento para HTTPS.
---

A aba **SSL** de um site mostra o status do certificado e permite emitir, substituir ou remover o certificado.

## Status atual

Quando o site já tem HTTPS, o topo da aba mostra:

- **Origem**: Let's Encrypt ou um certificado personalizado.
- **Emissor** e **Nomes** (os domínios que o certificado cobre).
- **Data de expiração** e dias restantes. Com menos de 30 dias, aparece o selo "Expira em breve".
- Um aviso se o certificado **não cobre** o domínio principal, ou se a cadeia do certificado **não é confiável para os navegadores**.

Os certificados Let's Encrypt são renovados automaticamente. Os certificados personalizados não são, então cole um novo antes que o antigo expire.

## Obter um certificado Let's Encrypt

1. Aponte o registro **A** do domínio para o endereço IP do servidor (a aba mostra o domínio e o IP a usar).
2. Clique em **Emitir Let's Encrypt**.

O painel verifica o DNS primeiro. Se o registro estiver errado, ele informa o problema em vez de enviar uma solicitação que seria rejeitada (o que evita atingir os limites de novas tentativas do Let's Encrypt).

## Colar seu próprio certificado

Use esta opção quando você comprou um certificado em outro lugar. Preencha três campos:

- **Certificado**: começa com `-----BEGIN CERTIFICATE-----`.
- **Chave privada**: começa com `-----BEGIN PRIVATE KEY-----`. Deixe em branco se o certificado foi assinado a partir de uma CSR gerada pelo painel.
- **Cadeia intermediária** (opcional).

O painel rejeita o certificado se a chave não corresponder ou se a cadeia não for confiável. Para um certificado de origem da Cloudflare ou uma CA privada, marque **Instalar mesmo que a cadeia não seja confiável para os navegadores**.

## Gerar uma CSR para comprar um certificado

Abra **Ainda não tem um certificado? Gere uma solicitação (CSR) para comprar um**, escolha o algoritmo (ECDSA ou RSA) e gere. O painel cria a chave privada e a mantém no servidor, de modo que a chave nunca sai dele. Entregue a CSR ao vendedor do certificado. Quando tiver o certificado, cole-o no campo **Certificado** e deixe **Chave privada** em branco.

## Redirecionar HTTP para HTTPS

Depois que um certificado é instalado, a seção **Redirecionamento** pode enviar os visitantes de `http://` para `https://`. Recomendado. Quando desativado, o site continua abrindo por `http://`.

## Remover o SSL

**Remover SSL** devolve o site ao HTTP e exclui o certificado e a chave privada do servidor. Um certificado personalizado colado precisa ser colado novamente se você quiser reutilizá-lo.

:::note
Se o site usa um [vHost personalizado](/pt-br/websites/vhost/), o painel se recusa a ativar ou remover o SSL até que você restaure o vHost para o padrão.
:::
