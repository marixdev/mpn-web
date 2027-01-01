---
title: Visão geral dos sites
description: Veja seus sites e saiba quais tipos de site o Mini Panel suporta.
---

## Suporte e limites de 1.5.0

- RAM mínima de 256 MiB; 512 MiB recomendados. Em 256 MiB: sites estáticos, proxy reverso, PHP e CLI SQLite; gerenciamento de bancos, serviços pesados e apps em segundo plano ficam ocultos. 128 MiB sem suporte oficial.
- Alpine Linux 3.25 (amd64/arm64) usa OpenRC e pacotes musl nativos. HTTPS do painel fixo em 2610; publicação web (80/443) ativa por padrão, SSH/SFTP separado. MySQL e PageSpeed indisponíveis no Alpine; MariaDB, PostgreSQL e Valkey (protocolo Redis) no perfil completo.
- PHP 5.6, 7.0–7.4, 8.0–8.5 e Node.js 18/20/22/24/26; versões antigas só por compatibilidade. Visão geral do site → extensões PHP: alternância por site; ionCube preparado se compatível e desligado até ativação. Módulos embutidos ou indisponíveis não podem ser alternados.

A página **Sites** é a página principal do painel. Ela lista todos os sites que estão em execução no servidor.

![Página de lista de sites com um site PHP em execução, demo-com](../../../../assets/screenshots/pt-BR/websites.png)

## Informações exibidas para cada site

- **Nome**: o nome de sistema do site (usado como nome da conta SSH/SFTP e nome do diretório home).
- **Tipo**: PHP, Node.js, Python, Go / binário Linux, Estático ou Proxy reverso.
- **Domínio**: o domínio principal; domínios adicionais são agrupados em "+N outros domínios".
- **Detalhes**: a versão do runtime (PHP 8.4, Node 22...) ou o endereço de upstream (no caso de proxy reverso).
- **SSL**: indica se há um certificado TLS instalado.

## Tipos de site

| Tipo | Usado para | Document root padrão |
|---|---|---|
| **PHP** | WordPress, Laravel, código PHP personalizado | `htdocs` (ou `public` ao usar um framework PHP) |
| **Node.js** | Aplicações Node de longa execução (Express, Next.js...) | o diretório escolhido na criação |
| **Python** | Flask, Django, FastAPI, executados em seu próprio virtualenv | o diretório escolhido na criação |
| **Go / binário Linux** | Execute um aplicativo HTTP compilado para Linux, em Go ou outra linguagem, como serviço do site. | o diretório escolhido na criação |
| **Estático** | HTML/CSS/JS simples, sem processamento no servidor | `htdocs` |
| **Proxy reverso** | Encaminha requisições para outro endereço (uma aplicação em outro host/porta) | não se aplica |

Cada tipo tem abas de configuração diferentes na página de detalhes do site. Veja [Adicionar um site](/websites/add/) e [Aba Visão geral](/websites/overview-tab/).

## O que você pode fazer aqui

- [Adicionar um novo site](/websites/add/)
- Clique no nome de um site para abrir a página de detalhes, com as abas: Visão geral, Bancos de dados, Backups e outras. As configurações de SSH/SFTP ficam em Visão geral.
- **Aplicar**: recarrega a configuração do Nginx do site (útil após uma edição manual, ou se a configuração em execução parecer fora de sincronia com as configurações salvas).
- **Remover**: exclui o site do servidor (com uma etapa de confirmação antes da exclusão).

## Gerenciar processos Node.js existentes com o PM2

Em um site Node.js, abra **PM2**. Informe o caminho absoluto do executável do PM2 e, se você usa um diretório personalizado, o `PM2_HOME` do usuário Linux do site. Clique em **Listar processos**. O painel mostra os processos cujos diretórios de trabalho estão dentro do site e permite iniciar, parar ou reiniciar cada um deles.

Mantenha o upstream do Nginx existente ao adotar uma aplicação. Se o systemd já inicia a aplicação, planeje a transição para que apenas um gerenciador de processos a inicie.

## Implantar um site estático a partir do CI

No Debian ou Ubuntu, abra **Implantação** em um site estático com HTTPS público e uma configuração do Nginx gerada pelo painel. Ative as implantações, depois copie a URL exibida e o token de uso único para a configuração do seu CI como `DEPLOY_URL` e `DEPLOY_TOKEN`. Armazene o token como um segredo.

Depois do build, compacte em ZIP o conteúdo do diretório de saída, com `index.html` na raiz. Os limites são 64 MiB compactado e 256 MiB extraído.

```bash
(cd dist && zip -qr ../website.zip .)
digest="$(sha256sum website.zip | cut -d ' ' -f 1)"
curl --fail-with-body --silent --show-error \
  -H "Authorization: Bearer ${DEPLOY_TOKEN}" \
  -H "X-Artifact-SHA256: ${digest}" \
  --data-binary @website.zip "${DEPLOY_URL}"
```

Use a mesma aba para reverter para o build anterior ou rotacionar o token.

## Ferramentas do site

- No Cloudflare DNS, conecte um token com Zone Read e DNS Edit para as zonas que deseja administrar.
- O Website Speed Test mede a resposta HTTP a partir do servidor do painel. Selecione o domínio e o dispositivo. Use CheckHost para locais adicionais e PageSpeed Insights com uma chave de API do Google para ver o Lighthouse. Exporte o relatório em CSV ou HTML.
