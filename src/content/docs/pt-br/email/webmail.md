---
title: Webmail
description: Leia e envie e-mails no navegador, pela página de E-mail ou no endereço /webmail/ do próprio site.
---

O Webmail permite ler e enviar e-mails no navegador. Faça login com o endereço de e-mail completo e a senha da caixa de correio.

## Webmail do servidor

Na página [E-mail](/pt-br/email/), a seção **Web mail** ativa ou desativa o webmail para a máquina inteira. Trata-se de um pequeno programa Go separado, que escuta em uma porta ao lado da porta do painel e compartilha o certificado do painel.

- O programa é encerrado após 15 minutos sem uso e reiniciado quando alguém o abre, portanto não consome RAM enquanto está ocioso.
- Na primeira vez, o painel baixa o programa e verifica seu checksum antes de instalá-lo.
- O painel adiciona uma regra de firewall para a porta do webmail quando o firewall do painel está ativado.
- O painel precisa estar instalado nesta máquina, porque o webmail usa a porta e o certificado dele.

## Webmail no domínio de um site

O cartão **Webmail neste domínio**, na aba Visão geral do site, ativa o webmail no endereço `/webmail/` do próprio site, sem domínio nem certificado extras. Ele também funciona com domínios extras.

Requisitos:

- O servidor de e-mail e o webmail estão ativados na página E-mail.
- O site tem [SSL](/pt-br/websites/ssl/), porque senhas não devem ser digitadas em uma conexão sem criptografia.
- Se o site usa um [vHost personalizado](/pt-br/websites/vhost/), o painel não pode adicioná-lo por você. Adicione o bloco `/webmail/` ao vHost manualmente.

:::caution
O webmail compartilha a origem com o site. Se o site tiver uma vulnerabilidade de execução de código, quem estiver com o webmail aberto ali pode ter seus e-mails lidos. Ative-o apenas em sites em que você confia.
:::

## Idioma

O Webmail é um programa separado, portanto ainda não acompanha a troca de idioma do painel.
