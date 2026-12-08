---
title: Entrando no painel
description: Entre no painel, inclusive com autenticação de dois fatores.
---

Depois de ter uma [conta](/pt-br/setup/), abra `https://<vps-ip>:2610/login`.

![Página de login com campos de usuário e senha](../../../assets/screenshots/en/login.png)

## Login normal

Informe seu nome de usuário e sua senha e clique em **Sign in**.

Após muitas tentativas malsucedidas, o painel bloqueia temporariamente novas tentativas de login a partir do seu endereço IP por algumas dezenas de segundos. É uma proteção integrada contra adivinhação de senhas, sem necessidade de uma jail separada do fail2ban para a própria página de login (o fail2ban continua sendo usado na [página de Segurança](/pt-br/security/) para o SSH).

## Entrando com autenticação de dois fatores (2FA)

Se você ativou a 2FA em [Configurações da conta](/pt-br/account-settings/), depois de informar a senha correta o painel mostra uma etapa extra pedindo o código de 6 dígitos do seu aplicativo autenticador (Google Authenticator, Authy...).

Essa etapa tem limite de tempo: se você demorar demais ou digitar o código errado muitas vezes, a sessão de login expira e será necessário informar a senha novamente desde o início.

## Esqueci a senha

O Mini Panel não tem um fluxo de "esqueci a senha" por e-mail, já que o painel não exige um servidor de e-mail. Para redefinir sua senha caso você esteja sem acesso, conecte-se por SSH à VPS como root e execute:

```bash
mpn web passwd
```

O comando solicita diretamente no terminal um nome de usuário e uma nova senha, sobrescrevendo a conta existente.
