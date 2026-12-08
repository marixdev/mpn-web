---
title: Configuração inicial
description: Crie a primeira conta de administrador do painel.
---

Depois de [instalar](/pt-br/install/), abra o **link de configuração** exibido pelo instalador, no formato `https://<vps-ip>:2610/setup?t=…`. O link contém uma chave de uso único. Se for aberto sem a chave, `/setup` informa que está bloqueado, de modo que quem conhece o endereço do painel não consegue criar a conta.

Se você perdeu o link, entre no servidor por SSH e execute o comando abaixo para exibi-lo novamente. A mensagem de login do SSH também o mostra até que a conta exista.

```bash
mpn web setup-link
```

![Página de configuração inicial com o formulário para criar o nome de usuário e a senha do administrador](../../../assets/screenshots/en/setup.png)

## Criando a conta

Preencha o formulário:

- **Nome de usuário**: apenas letras minúsculas, números e hifens/sublinhados, começando com uma letra.
- **Senha**: pelo menos 12 caracteres. Uma frase-senha funciona bem, por exemplo `purple-horse-jumps-the-fence`.
- **Confirmar senha**: deve ser igual à senha acima.

Clique em **Create account and sign in**. O painel salva a conta em `/var/lib/mpn-web/account.json` (gerenciado diretamente pelo painel, sem o helper root) e leva você direto para a página principal.

:::caution[Apenas uma conta]
O Mini Panel oferece suporte a uma conta de administrador e não tem papéis por usuário. Proteja a conta com [autenticação em dois fatores](/pt-br/account-settings/).
:::

## Depois de criar a conta

- A chave de configuração é excluída e `/setup` deixa de abrir; a partir de agora, você entra pela [página de login](/pt-br/login/) normal.
- Você deve ativar a [autenticação em dois fatores (2FA)](/pt-br/account-settings/) imediatamente, principalmente se o painel estiver exposto em um IP público sem restrições de firewall sobre quem pode acessá-lo.
