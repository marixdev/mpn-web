---
title: Logs
description: Veja e pesquise os logs de acesso, erro e aplicação de um site.
---

A aba **Logs** mostra as últimas linhas dos logs do site, com as mais recentes no final. Ela é somente leitura: nada pode ser editado ou excluído aqui.

## Tipos de log

Escolha um no canto superior direito:

- **Access**: todas as requisições enviadas ao site.
- **Error**: erros do Nginx.
- **Application**: apenas para sites Node.js e Python, lido do serviço systemd do site.

## Pesquisa e número de linhas

- **Search** filtra as linhas que contêm o texto informado (até 100 caracteres).
- **Lines** define quantas das últimas linhas serão exibidas.
- Clique em **Show** para aplicar.

Acima da caixa de log você vê o caminho do arquivo, seu tamanho, o número de linhas correspondentes e um selo **Truncated** quando o resultado é muito longo. Se o arquivo ainda não existir, o painel mostra o caminho que foi procurado.

## Rotação de logs

Os logs antigos são rotacionados diariamente e 14 cópias são mantidas.

:::tip
Quando um site retornar erro 500 ou 502, abra primeiro o log **Error** e depois o **Application** (para Node.js e Python) para encontrar a causa.
:::
