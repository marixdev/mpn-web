---
title: Adicionar um site
description: Crie um novo site, escolha o tipo e as configurações básicas.
---

## Suporte e limites de 1.5.0

- RAM mínima de 256 MiB; 512 MiB recomendados. Em 256 MiB: sites estáticos, proxy reverso, PHP e CLI SQLite; gerenciamento de bancos, serviços pesados e apps em segundo plano ficam ocultos. 128 MiB sem suporte oficial.
- Alpine Linux 3.25 (amd64/arm64) usa OpenRC e pacotes musl nativos. HTTPS do painel fixo em 2610; publicação web (80/443) ativa por padrão, SSH/SFTP separado. MySQL e PageSpeed indisponíveis no Alpine; MariaDB, PostgreSQL e Valkey (protocolo Redis) no perfil completo.
- PHP 5.6, 7.0–7.4, 8.0–8.5 e Node.js 18/20/22/24/26; versões antigas só por compatibilidade. Visão geral do site → extensões PHP: alternância por site; ionCube preparado se compatível e desligado até ativação. Módulos embutidos ou indisponíveis não podem ser alternados.

Na página [Sites](/websites/), role até o formulário **Adicionar site** no final, ou acesse diretamente `/sites/new`.

![Adicionar um site — PHP, Node.js, Python, Go, Estático, Proxy reverso](../../../../assets/screenshots/pt-BR/sites-new.png)

## Campos a preencher

- **Nome**: letras minúsculas, números e hifens, com até 31 caracteres. Ele também se torna o nome da conta do sistema (SSH/SFTP) e o nome do diretório home.
- **Tipo**: PHP, Node.js, Python, Go / binário Linux, Estático ou Proxy reverso. Veja os detalhes de cada tipo na [Visão geral de sites](/websites/).
- **Domínio**: um domínio, por exemplo `example.com`. Configure o `www` e domínios adicionais depois, na aba Visão geral.
- Campos específicos de cada tipo:
  - **PHP**: versão do PHP (somente as versões já instaladas em [Serviços](/services/) aparecem na lista).
  - **Node.js**: versão do Node.js, arquivo de entrada (por exemplo, `server.js`).
  - **Python**: versão do Python, arquivo de entrada ou módulo (`-m myapp`).
  - **Go / binário Linux**: Caminho do executável relativo à raiz, por exemplo `app`. O aplicativo deve escutar em `127.0.0.1` na porta da variável de ambiente `PORT`; `HOST` também é definido como `127.0.0.1`.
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
5. Para Node.js/Python/Go: criar um serviço systemd dedicado, que inicia automaticamente com o servidor.

Se algo estiver errado (por exemplo, o nome já está em uso ou a versão do PHP não está instalada), o painel exibe o erro diretamente no formulário e não cria nada.

## Implantar um executável Go ou Linux

Desde o Mini Panel 1.3.8, escolha este tipo para um aplicativo HTTP compilado; o painel não compila o código-fonte.

1. Compile o executável para a arquitetura Linux do servidor (amd64 para x86-64, arm64 para ARM64). Envie-o à raiz do site pelo gerenciador de arquivos e conceda permissão de execução à conta do site, por exemplo `0700`.
2. Abra a visão geral e clique em Aplicar para iniciar o serviço. Se falhar, verifique Logs → Aplicativo. Aponte o domínio ao servidor e emita um certificado na aba SSL.

O painel executa o binário pelo systemd como a conta do site, na raiz e sem argumentos de linha de comando. O Nginx encaminha HTTP a uma porta TCP atribuída automaticamente (não a um socket Unix).

## Próximos passos

- Abra o novo site para ver a [aba Visão geral](/websites/overview-tab/).
- Para sites PHP, você pode instalar o WordPress ou um framework PHP diretamente pela aba Visão geral. Veja [WordPress](/websites/wordpress/).
- Adicione [SSL](/websites/ssl/) depois que o DNS do domínio apontar para este servidor.
