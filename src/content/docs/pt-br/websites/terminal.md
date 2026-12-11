---
title: Terminal
description: Uma linha de comando no navegador, autenticada como a própria conta do site.
---

A aba **Terminal** abre uma sessão de linha de comando no navegador, autenticada como a conta de sistema do próprio site. A sessão tem apenas as permissões dessa conta e não pode acessar outros sites.

## Requisitos

O terminal precisa que o login por SSH/SFTP esteja ativado para o site, veja [SSH/SFTP](/websites/ssh/). Se estiver desativado, a aba mostra um aviso com um link para a Visão geral, onde você pode ativá-lo.

## Estados da sessão

- **Conectando…** e depois **Conectado**.
- **Sessão encerrada**: você digitou `exit` ou a sessão foi fechada.
- **Não foi possível conectar**: normalmente a chave do painel está corrompida. Abra o cartão SSH/SFTP na Visão geral e clique em **Restaurar chave**.

O terminal e o gerenciador de arquivos se conectam por SSH ao próprio servidor, na porta em que o sshd escuta. Uma porta diferente de 22, definida pelo seu provedor ou alterada em [Firewall › Service ports](/firewall/#service-ports), é detectada automaticamente.

O número de terminais abertos ao mesmo tempo é limitado. Se o painel informar que há terminais demais, feche as sessões mais antigas e tente novamente.

## Comandos salvos e histórico

Salve um comando de uma linha por conta do painel e site. Insira, revise e pressione Enter. Administradores podem consultar data e hora UTC, usuário e comando enviado ao Bash por até 72 horas. Entradas em prompts de programas em execução ficam fora do histórico.
