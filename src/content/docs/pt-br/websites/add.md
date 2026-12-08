---
title: Adicionar um site
description: Crie um novo site, escolha o tipo e as configurações básicas.
---

Na página [Sites](/pt-br/websites/), role até o formulário **Adicionar site** no final, ou acesse diretamente `/sites/new`.

![Formulário de adicionar site com os campos nome, tipo e domínio](../../../../assets/screenshots/en/sites-new.png)

## Campos a preencher

- **Nome**: letras minúsculas, números e hifens, com até 31 caracteres. Ele também se torna o nome da conta do sistema (SSH/SFTP) e o nome do diretório home.
- **Tipo**: PHP, Node.js, Python, Estático ou Proxy reverso. Veja os detalhes de cada tipo na [Visão geral de sites](/pt-br/websites/).
- **Domínio**: um domínio, por exemplo `example.com`. Configure o `www` e domínios adicionais depois, na aba Visão geral.
- Campos específicos de cada tipo:
  - **PHP**: versão do PHP (somente as versões já instaladas em [Serviços](/pt-br/services/) aparecem na lista).
  - **Node.js**: versão do Node.js, arquivo de entrada (por exemplo, `server.js`).
  - **Python**: versão do Python, arquivo de entrada ou módulo (`-m myapp`).
  - **Proxy reverso**: endereço do upstream (HTTP ou HTTPS) para o qual as requisições serão encaminhadas.

## Conta SSH/SFTP

Cada site recebe sua própria conta de sistema. Deixe a senha em branco para que o painel gere uma aleatoriamente, ou digite a sua (de 12 a 64 caracteres, sem espaços em branco, aspas ou crases).

:::caution
A senha aparece **somente uma vez**, na página de resultado logo após a criação. O painel não a armazena em nenhum lugar. Copie e salve a senha imediatamente.
:::

## Após a criação

Clique em **Criar e aplicar**. O painel irá:

1. Criar a conta do sistema (se ainda não existir).
2. Criar o diretório home e o diretório web (`htdocs`, ou o diretório que você especificou).
3. Gerar a configuração do Nginx e aplicá-la imediatamente (o `nginx -t` é executado antes do reload).
4. Para PHP: provisionar um pool PHP-FPM dedicado para o site.
5. Para Node.js/Python: criar um serviço systemd dedicado, que inicia automaticamente com o servidor.

Se algo estiver errado (por exemplo, o nome já está em uso ou a versão do PHP não está instalada), o painel exibe o erro diretamente no formulário e não cria nada.

## Próximos passos

- Abra o novo site para ver a [aba Visão geral](/pt-br/websites/overview-tab/).
- Para sites PHP, você pode instalar o WordPress ou um framework PHP diretamente pela aba Visão geral. Veja [WordPress](/pt-br/websites/wordpress/).
- Adicione [SSL](/pt-br/websites/ssl/) depois que o DNS do domínio apontar para este servidor.
