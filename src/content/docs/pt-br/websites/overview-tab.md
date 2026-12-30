---
title: Aba Visão geral
description: Status, configurações de PHP/Node.js/Python/Go e opções de um site.
---

Abra um site na página [Sites](/websites/) para acessar a aba **Visão geral**, a aba padrão da página de detalhes do site.

## Alterar o tipo de site

A partir do Mini Panel 1.3.9, administradores podem alternar entre PHP, Node.js, Python, Go, Estático e Proxy reverso em **Visão geral → Alterar tipo de site**. Selecione o tipo, clique em **Configurar**, preencha os campos e confirme.

Instale o runtime e prepare os arquivos antes da alteração. Salve e redefina configurações personalizadas do Nginx. O domínio, TLS, a conta, os arquivos, os bancos e os backups são preservados. Se ocorrer um erro, o painel tenta restaurar a configuração anterior. Ao sair do tipo Estático, a implantação automática é pausada.

## Informações de status

- **Status**: Em execução / Parado (para Node.js, Python e Go. Sites PHP e estáticos estão sempre "em execução", pois são servidos pelo nginx/PHP-FPM compartilhado).
- **Uso de disco**: tamanho total do diretório home do site. Para diretórios muito grandes, o painel mostra "grande demais para medir rapidamente" para que a página não trave.
- **Certificado SSL**: dias restantes, ou "Sem certificado".
- **Último backup**: horário do backup bem-sucedido mais recente.

## Configurações por tipo de site

### PHP

- **Versão do PHP**: alterne rapidamente entre as versões instaladas.
- **Configurações comuns**: `memory_limit`, `max_execution_time`, `upload_max_filesize` e similares. O painel limita cada site às configurações de PHP compatíveis.
- **Outras configurações**: opções menos comuns do php.ini, ocultas por padrão.

### Node.js

- **Versão do Node.js**
- **Arquivo de entrada**: caminho relativo à raiz do documento, por exemplo `server.js` ou `dist/index.js`.
- **Porta da aplicação**: deixe vazio e a aplicação escutará no socket Unix `/run/mpn-app/<website>/app.sock`, que apenas o Nginx consegue acessar (o padrão para novos sites desde a 1.2.0). O caminho está na variável de ambiente `SOCKET`, e `PORT` contém o mesmo caminho, de modo que `server.listen(process.env.PORT)` do Node.js continua funcionando. Informe um número de porta e a aplicação escutará em `127.0.0.1` na porta `PORT`. No AlmaLinux, Rocky Linux e CentOS Stream, as aplicações sempre usam uma porta.
- **RAM máxima**: uma aplicação que excede esse limite é interrompida e reiniciada automaticamente.

### Python

- **Versão do Python**
- **Arquivo de entrada**: um caminho, ou `-m module_name`. A aplicação roda no virtualenv do próprio site (`~/venv`).
- **Porta da aplicação**: igual ao Node.js, vazio significa um socket Unix. Uma aplicação Python lê o caminho em `SOCKET`, por exemplo `gunicorn --bind unix:$SOCKET app:app`.

### Go / binário Linux

- Caminho do executável relativo à raiz, por exemplo `app`. O aplicativo deve escutar em `127.0.0.1` na porta da variável de ambiente `PORT`; `HOST` também é definido como `127.0.0.1`.
- O painel executa o binário pelo systemd como a conta do site, na raiz e sem argumentos de linha de comando. O Nginx encaminha HTTP a uma porta TCP atribuída automaticamente (não a um socket Unix).
- A porta atual aparece na visão geral. Você pode alterar o caminho do executável e a RAM máxima; a conta do site precisa conseguir executar o novo arquivo.

### Proxy reverso

- **Endereço upstream**: o endereço HTTP/HTTPS para o qual o Nginx encaminha as requisições.

## Raiz do documento

O padrão é `htdocs`. Você pode alterar para um subdiretório, por exemplo `public` para Laravel. O painel cria o diretório caso ele não exista.

## Aplicando alterações

Clique em **Salvar configurações**. O painel reconstrói a configuração e a valida antes de carregá-la. Se a validação falhar (por exemplo, `nginx -t` relata um erro), o painel **mantém a configuração em execução** e mostra o erro detalhado, de modo que o site não é interrompido.

## Excluindo um site

A seção **Excluir site** fica na parte inferior da aba e exige digitar o nome do site para confirmar. Por padrão, ela apenas remove a configuração e cancela o registro do site no painel. Marque "Excluir também a conta de sistema, o diretório home e todos os arquivos" para remover tudo.

## Redis e Memcached por site

A partir da 1.2.7, instale primeiro o **Redis** ou o **Memcached** na página **Serviços**. Em seguida, abra a aba **Visão geral** de um site e ative o cache de que ele precisa. Escolha um valor de memória entre **16 e 2048 MB**; o formulário usa **64 MB** por padrão. O painel exibe o caminho do socket para a aplicação usar. Sua aplicação ou plugin deve ser configurado para se conectar a esse socket; ativar um cache não configura automaticamente o cache da aplicação.

Cada site executa sua própria instância, sob sua própria conta de sistema, em um socket Unix privado. Essas são instâncias separadas, não um cache compartilhado exposto em uma porta TCP pública.

Os processos de cache pertencem ao mesmo `mpn-bg.slice` dos workers em segundo plano do site. Por isso, a memória deles conta para o orçamento combinado de serviços em segundo plano (40% da RAM do servidor por padrão), em vez de oferecer uma cota adicional. MariaDB/MySQL, PostgreSQL e PHP-FPM continuam fora desse conjunto. Consulte [Serviços em segundo plano](/websites/background/) antes de dimensionar caches em um VPS pequeno.

Desative um cache na mesma aba Visão geral quando o site não precisar mais dele.

## WHOIS e vencimento do domínio

Abra WHOIS ao lado do botão para abrir o site. Se o registro fornecer uma data de vencimento, o painel mostra os dias restantes e fixa um aviso a partir de 30 dias. Ative os alertas de site no Telegram para receber lembretes com 30, 7 e 1 dias de antecedência e no vencimento.

## Compatibilidade do ionCube (1.5.0)

Mini Panel 1.5.0 mostra a disponibilidade na seleção do PHP e nas extensões PHP da visão geral do site. A ativação exige verificação de compatibilidade. A tabela descreve a validação da versão candidata, não uma garantia do fornecedor. Mantenha SELinux enforcing; Alpine continua experimental.

PHP continua disponível sem ionCube. Selecione uma versão compatível se seu aplicativo precisar. O carregador compatível está ausente ou falhou na verificação de execução.

| Sistema operacional | Arquitetura | Verificado (PHP) | Condicional / a verificar (PHP) | Indisponível (PHP) |
| --- | --- | --- | --- | --- |
| Debian 12/13; Ubuntu 22.04/24.04/26.04 | amd64 / arm64 | 5.6, 7.0–7.4, 8.1–8.2 | 8.3–8.5 | 8.0 |
| EL 9/10 (AlmaLinux, Rocky Linux, CentOS Stream) | amd64 | 5.6, 7.0–7.4, 8.1–8.2, 8.4 | 8.3, 8.5 | 8.0 |
| EL 9 | arm64 | 8.1–8.2 | 8.3–8.5 | 5.6, 7.0–7.4, 8.0 |
| EL 10 | arm64 | — | 8.1–8.5 | 5.6, 7.0–7.4, 8.0 |
| Alpine Linux (experimental) | amd64 | 7.1–7.4, 8.1–8.5 | — | 5.6, 7.0, 8.0 |
| Alpine Linux (experimental) | arm64 | — | — | 5.6, 7.0–7.4, 8.0–8.5 |

- Não há carregador compatível com PHP 8.0 no pacote.
- Não há carregador compatível com Alpine ARM64 (musl) no pacote.
- Não há carregador Alpine compatível com PHP 5.6 ou 7.0 no pacote.
- O carregador ARM64 antigo é incompatível com SELinux enforcing no EL9/10.

