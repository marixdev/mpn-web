---
title: Serviços em segundo plano
description: Mantenha em execução o programa de longa duração de um site, como um worker de fila ou um agendador, sob o systemd e com a conta do próprio site.
---

![A aba Background](../../../../assets/screenshots/en/site-background.png)

A aba **Background** adiciona programas que o systemd mantém em execução para o site, como um worker de fila (`php artisan queue:work`), um agendador ou um pequeno servidor Node.js. Use o [Cron](/pt-br/websites/cron/) para tarefas que rodam em um horário agendado e depois terminam.

O programa é executado com a conta do próprio site, nunca como root. Se ele parar, o systemd o inicia novamente.

## Adicionando um serviço

1. Informe um **Nome** para o serviço.
2. Defina o **Limite de memória**: `0` para o padrão deste servidor (veja [Cota de memória](#memory-share)), ou um valor entre 32 e 4096 MB.
3. Informe os **Argumentos**. O primeiro argumento é o script, relativo à pasta do site. O painel adiciona o runtime na frente: PHP, Node.js ou o Python do site. Por exemplo, em um site Laravel, `artisan queue:work --tries=3` executa `php artisan queue:work --tries=3`.
4. Deixe marcada a opção **Iniciar agora e manter em execução** para iniciá-lo imediatamente.
5. Clique em **Adicionar**.

Coloque entre aspas um argumento que contenha espaços. Caracteres de shell como `` ; | & $ ` ( ) { } < > `` não são permitidos, pois os argumentos vão direto para o programa, sem passar por um shell.

Usuários com o papel **Manage** ou **Full** no site podem adicionar e alterar seus serviços em segundo plano. Veja [Usuários](/pt-br/users/).

## Cota de memória

Todos os serviços em segundo plano de todos os sites compartilham uma única slice do systemd, `mpn-bg.slice`. Por padrão, o limite de memória combinado é de 40% da RAM do servidor. Esse é um limite único para o servidor inteiro, e não 40% por site ou por serviço.

**MariaDB/MySQL, PHP-FPM, nginx, o painel e os principais processos web Node.js/Python ficam fora dessa slice.** Os 40% são um limite máximo, não memória alocada antecipadamente. Os 60% restantes não são reservados nem garantidos para os outros serviços. Um servidor de 1 GB ainda pode ficar sem memória se a carga combinada precisar de mais do que ele tem.

Um serviço com **Limite de memória** igual a `0` usa o padrão do servidor: um quarto do limite compartilhado, com mínimo de 32 MB. A aba mostra isso como "(padrão)". Um limite explícito por serviço não substitui o limite combinado. Antes de o limite rígido combinado ser atingido, o `MemoryHigh` aplica pressão de memória; se a memória não puder ser recuperada no limite rígido, o kernel pode encerrar processos dentro da slice. O systemd pode reiniciá-los conforme a política de reinício do serviço.

As configurações de buffer e de conexões do banco de dados, os workers sob demanda do PHP-FPM e o número máximo de processos filhos são configurados separadamente. Essas configurações não são um limite rígido para o total de memória usado pelo banco de dados e pelo PHP. Os alertas do Telegram informam problemas, mas não impõem um limite de memória nem evitam uma situação de falta de memória.

### Consultando e alterando o limite

Via SSH, como root, mostre a cota atual:

```sh
mpn bg limit
```

Por exemplo, para reduzir o limite combinado para 20% da RAM do servidor:

```sh
mpn bg limit -percent 20 -apply
```

O intervalo aceito é de 10 a 90%. O exemplo não é uma recomendação validada para todo servidor de 1 GB. Escolha o limite com base na memória necessária para o sistema operacional, os sites, o banco de dados e outros serviços sob uma carga de trabalho representativa; um limite menor pode interromper um worker que precise de mais memória.

### Atualizando serviços existentes

Após atualizar para a versão 1.2.6, regenere os serviços escritos por uma versão anterior para que passem a fazer parte da slice e recebam os limites aplicáveis:

```sh
mpn bg sync -all -apply
```

Sem `-apply`, o comando apenas exibe o plano e não altera nada. Serviços com um limite de memória explícito mantêm essa configuração e também ficam sujeitos ao limite compartilhado.

A partir da versão 1.2.7, as instâncias de Redis e Memcached por site também pertencem a esse conjunto. A memória delas conta para o mesmo limite combinado; o PostgreSQL, assim como o MariaDB/MySQL e o PHP-FPM, fica fora dele.
