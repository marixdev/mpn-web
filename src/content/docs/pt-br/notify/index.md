---
title: Alertas no Telegram
description: Receba uma mensagem no Telegram quando um servidor ou um site tiver um problema, para uma máquina ou para várias.
---

![A página do Telegram](../../../../assets/screenshots/en/notify.png)

O Mini Panel pode enviar uma mensagem no Telegram quando algo dá errado: um serviço para, um site não responde, o disco enche ou alguém entra a partir de um endereço novo. Um painel é o **hub**. Ele guarda o bot, recebe os relatórios dos seus outros servidores (os **agentes**) e envia as mensagens de todos eles para um único chat.

Os alertas rodam em um serviço próprio, o `mpn-notify`, e por isso continuam funcionando enquanto o painel reinicia ou atualiza.

## Configurar o hub

1. No Telegram, envie `/newbot` para o [@BotFather](https://t.me/BotFather) e siga as instruções. Ele fornece um token.
2. Abra **Telegram** no menu do painel. Em **Esta máquina é o hub**, cole o token, dê um nome à máquina e escolha o idioma das mensagens.
3. Envie `/start` para o seu bot. Para um grupo, adicione o bot ao grupo e envie `/start` lá.
4. Recarregue a página, escolha o chat e clique em **Enviar os alertas para este chat**. Uma mensagem de teste chega.

Com apenas um servidor, isso é tudo o que você precisa.

## Adicionar mais servidores

1. No hub, em **Adicionar uma máquina**, digite um nome para o novo servidor e o endereço do painel do hub, da forma como o outro servidor o acessa (por exemplo `https://203.0.113.10:2610`). Clique em **Gerar um código de pareamento**.
2. Copie o código. Ele é mostrado uma única vez, funciona uma única vez e expira após 1 hora.
3. No outro servidor, abra **Telegram**, cole o código em **Esta máquina reporta a um hub** e clique em **Conectar**.

O agente envia relatórios a cada minuto. O código contém a impressão digital do certificado do hub, então um certificado autoassinado funciona e nenhum outro servidor consegue se passar pelo hub. O outro servidor precisa alcançar a porta do painel do hub por HTTPS.

A página do hub lista todas as máquinas com CPU, memória, disco, versão e último relatório. **Remover a máquina** revoga a chave dela.

## O que é reportado

| Tipo | Quando |
| --- | --- |
| Recursos | CPU ou memória acima do limite por vários minutos seguidos (padrão: 90% por 5 minutos), disco acima do limite (padrão: 90%) |
| Serviços | nginx, PHP-FPM, o banco de dados, o e-mail ou o fail2ban param |
| Sites | um site não responde através do nginx, verificado a cada 2 minutos |
| Segurança | um login a partir de um novo endereço IP, muitas tentativas de login que falharam, o fail2ban bane um endereço |
| Operações | um backup falha ou tem sucesso, um certificado está perto de expirar ou falha ao renovar, uma nova versão do Mini Panel |
| Mudanças importantes | as entradas marcadas como Importante no [registro de atividades](/pt-br/activity/) |

Um problema precisa ser detectado em duas verificações seguidas antes de ser enviado, então uma oscilação curta não é reportada. Você recebe uma mensagem quando o problema começa, um lembrete a cada 30 minutos enquanto ele durar e uma mensagem quando ele termina.

Os limites e os tipos são definidos uma vez no hub, em **O que é reportado**. Cada máquina pode ter regras próprias: clique em **Editar** ao lado dela.

## Quando uma máquina fica em silêncio

- Um agente que não reporta há **3 minutos** é informado como perdido, e novamente quando volta.
- Quando o próprio hub está fora do ar, cada agente percebe após 3 minutos e envia seus alertas diretamente ao Telegram, com o bot que o hub compartilhou. Quando o hub volta a responder, o agente avisa uma vez.

## Comandos do bot

Envie `/status` ao bot no chat escolhido para receber um resumo de todas as máquinas. O bot responde apenas a esse chat.

## Desativar os alertas

Em **Desativar os alertas**, digite `off` e confirme. No hub, o bot para de enviar e os relatórios dos agentes falham; a lista de agentes é mantida. Em um agente, ele para de reportar; remova-o no hub.

O token é armazenado apenas em `/etc/mpn/notify.json`, legível pelo root. Os agentes mantêm uma cópia para envio direto quando o hub está fora do ar.
