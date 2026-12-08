---
title: Registro de atividades
description: Veja quem fez o quê no painel, de qual endereço IP e com qual resultado.
---

![The Activity page](../../../../assets/screenshots/en/activity.png)

A página **Atividade** registra o que foi feito por meio do painel: logins, sites criados ou removidos, arquivos alterados, bancos de dados, SSL, backups, firewall e alterações de segurança. Cada entrada mostra o horário, o endereço IP, o site e se a ação foi bem-sucedida. As entradas mais recentes aparecem primeiro.

Cada site também tem uma aba **Atividade** com apenas as entradas daquele site.

## Filtros

- **Site**, **Tipo** e **Endereço IP** restringem a lista.
- **De** e **Até** selecionam um intervalo de datas.
- **Exportar CSV** baixa até as 1000 entradas mais recentes que correspondem ao filtro.

As entradas marcadas como **Importante** são alterações difíceis de desfazer, como excluir um site ou um banco de dados, alterar uma senha, desativar o firewall ou remover um serviço. Com os [alertas do Telegram](/pt-br/notify/) ativados, elas também são enviadas ao Telegram.

## O que é registrado

- As entradas são mantidas por **90 dias**.
- Senhas, chaves, certificados, conteúdo de arquivos e o que é digitado no terminal **nunca** são gravados. O terminal registra apenas que uma sessão foi aberta.
- Somente o processo root do painel grava o registro, de modo que ninguém pode alterar ou excluir entradas por meio do painel.
- O trabalho que o painel faz por conta própria, como o backup noturno, mostra **system** como endereço IP.
