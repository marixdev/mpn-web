---
title: Cron
description: "Agende comandos recorrentes para um site com tarefas cron executadas na conta Linux do próprio site."
---

A aba **Cron** gerencia as tarefas agendadas de um site. Cada tarefa é executada como a conta de sistema do próprio site, portanto não consegue acessar os arquivos de outro site.

## Lista de tarefas

A tabela mostra cada tarefa em quatro colunas:

- **Execução**: o agendamento em formato legível, junto com a expressão cron original quando ela for diferente.
- **Comando**: o comando que será executado.
- **Estado**: Ativada ou Desativada.
- **Ações**: **Pausar** / **Retomar** e **Excluir**.

Pausar mantém a tarefa, mas impede que ela seja executada, o que é útil para um desligamento temporário.

## Adicionando uma tarefa

1. Em **Execução**, escolha um agendamento predefinido (o padrão é 3h da manhã todos os dias).
2. Para um agendamento personalizado, preencha **Ou um agendamento personalizado** com cinco campos separados por espaços: `minuto hora dia mês dia-da-semana`, por exemplo `*/10 8-18 * * 1-5`. Quando este campo estiver preenchido, ele substitui o agendamento predefinido à esquerda.
3. Digite o **Comando** e clique em **Adicionar**.

Cada site tem um número máximo de tarefas, exibido ao lado do botão Adicionar.

## Escrevendo o comando

- O comando é executado por meio de `/bin/sh`, com o diretório home do site como diretório de trabalho.
- Use caminhos completos, por exemplo `php8.4 /home/<website-name>/htdocs/cron.php`.
- A saída é descartada. Para mantê-la, acrescente `>> ~/cron.log 2>&1` ao comando.

:::tip
No WordPress, desative o `WP_CRON` integrado e chame o `wp-cron.php` por aqui em um agendamento fixo, para que as tarefas agendadas não dependam do tráfego de visitantes.
:::
