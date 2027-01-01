---
title: Configurações da conta
description: Altere a senha do administrador e ative a autenticação em dois fatores (2FA).
---

## Suporte e limites de 1.5.0

- Configurações de conta: TOTP só no login ou nas ações sensíveis escolhidas, alteráveis depois. Papéis delegados não são reutilizados após recriação. Configuração nginx bruta só para administrador global. Tickets do navegador de BD têm escopo e expiração.

![The account settings page](../../../assets/screenshots/pt-BR/settings.png)

Abra o menu **Conta** no topo e escolha **Configurações**. Esta página gerencia a senha e a autenticação em dois fatores da conta de administrador.

## Alterando a senha

Informe a **Senha atual**, depois a **Nova senha** duas vezes e clique em **Alterar senha**. A nova senha deve ser diferente da atual e ter entre o comprimento mínimo exibido na página e 256 caracteres. Após a alteração, os outros navegadores conectados com a senha antiga são desconectados.

## Autenticação em dois fatores (2FA)

Além da senha, o login também exige um código de 6 dígitos de um aplicativo autenticador no seu celular, como Google Authenticator, Microsoft Authenticator ou Authy.

### Ativando o 2FA

1. Clique em **Ativar 2FA**.
2. Escaneie o QR code com o aplicativo autenticador ou digite a **Chave manual** no aplicativo.
3. Digite o código de 6 dígitos exibido e clique em **Confirmar e ativar**.

No próximo login, informe sua senha e depois o código de seis dígitos. Após muitas tentativas incorretas, você precisará fazer login novamente desde o início.

### Desativando o 2FA

Isso exige a senha e o código atual, para que alguém que obtenha sua sessão ainda não consiga desativá-lo.

### Recuperando o acesso sem o autenticador

Conecte-se ao servidor via SSH e execute o comando exibido na página Configurações para desativar o 2FA. Depois, faça login apenas com a senha.

## Atualizando o painel

A atualização tem uma página própria: clique em **Atualizar** no menu principal. Ela mostra a versão em execução. Clique em **Verificar atualizações**; quando houver uma nova versão, clique em **Atualizar**. Consulte [Instalação › Atualizando](/install/#updating) para saber como o painel verifica a assinatura e volta ao programa antigo.
