---
title: Usuários
description: Crie contas do painel para outras pessoas e escolha quais sites cada uma pode visualizar, gerenciar ou controlar totalmente.
---

![The Users page](../../../../assets/screenshots/en/users.png)

A página **Usuários** cria as contas que outras pessoas usam para entrar no painel. Cada usuário vê apenas os sites atribuídos a ele e, em cada site, faz somente o que a sua função permite. A conta de administrador criada na [configuração inicial](/pt-br/setup/) não aparece nesta lista e sempre tem acesso total.

## Funções

Cada site atribuído a um usuário tem uma de três funções. Cada função inclui tudo o que a anterior pode fazer.

| Função | O que o usuário pode fazer nesse site |
|---|---|
| **Visualizar** | Vê as páginas, os arquivos, os backups, os logs e a atividade do site. Não altera nada. |
| **Gerenciar** | Também altera arquivos, bancos de dados, tarefas cron, [serviços em segundo plano](/pt-br/websites/background/), WordPress e e-mail. |
| **Total** | Também altera SSL, o vHost e o SSH, abre o terminal e restaura backups. |

As páginas de todo o servidor, como Firewall, Serviços, Segurança, Usuários e Atualização, ficam restritas ao administrador.

## Adicionar um usuário

1. Abra **Adicionar um usuário**.
2. Informe um **Nome de usuário**: letras minúsculas, números, `-` e `_`, começando com uma letra.
3. Digite a **Senha** duas vezes. Ela deve ter pelo menos 12 caracteres.
4. Clique em **Adicionar usuário**.

O selo no canto superior direito mostra quantos usuários existem e o máximo permitido.

## Alterar um usuário

Clique em **Configurações** na linha do usuário.

- **Sites e funções**: escolha **Sem acesso**, **Visualizar**, **Gerenciar** ou **Total** para cada site e clique em **Salvar sites**.
- **Login**: **Definir nova senha** atribui uma nova senha ao usuário.
- **Acesso**: **Desativar** impede o usuário de entrar sem remover a conta. **Permitir navegador de banco de dados** permite que o usuário abra o navegador de banco de dados dos seus sites. Desativar essa opção encerra as sessões do usuário no painel. Uma janela do navegador de banco de dados que já esteja aberta continua funcionando até que o login temporário do banco de dados expire, 30 minutos após a abertura.
- **Remover usuário**: digite o nome do usuário para confirmar e clique em **Remover usuário**.

O que cada usuário faz é registrado no [registro de atividades](/pt-br/activity/) com o nome dele.
