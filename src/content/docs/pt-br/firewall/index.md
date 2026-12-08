---
title: Firewall
description: Controle o tráfego de entrada e bloqueie endereços IP individuais ou redes.
---

![The Firewall page](../../../../assets/screenshots/pt-BR/firewall.png)

A página **Firewall** bloqueia todas as conexões ao servidor, exceto as que você permitir. O painel usa nftables.

## Sempre aberto

A porta **SSH** e a porta do **painel** (com o phpMyAdmin) estão sempre abertas e não podem ser excluídas, então você não corre o risco de se trancar para fora. Elas são lidas do sshd e do nginx toda vez que as regras são carregadas, de modo que uma porta SSH diferente de 22 definida pelo seu provedor fica aberta desde o início.

## Portas de serviço

O cartão **Portas de serviço** move o SSH, o painel, o phpMyAdmin ou o webmail para outra porta. Informe a nova porta ao lado do serviço e clique em **Alterar**. As regras do firewall e as jails do fail2ban acompanham a mudança.

O SSH e o painel mudam em duas etapas, para que uma porta errada nunca deixe você de fora:

1. A nova porta é aberta ao lado da antiga. As duas funcionam.
2. Teste a nova porta. No SSH, abra uma nova sessão SSH nela; as sessões que já estão abertas continuam abertas. No painel, clique em **Abrir o painel na porta …**.
3. Feche a porta antiga: **Funciona, fechar …** para o SSH, **Fechar porta …** na página do painel aberta na nova porta. **Cancelar, manter a porta antiga** volta atrás.

Se nada for feito em 10 minutos, apenas a porta antiga é restaurada.

O phpMyAdmin e o webmail mudam em uma única etapa. Mover o painel mantém as portas deles. Uma porta de webmail definida enquanto o webmail está desativado é usada quando ele for ativado. Pelo domínio do painel (`/pma/`, `/webmail/`), a porta não importa.

| Serviço | Portas permitidas |
|---|---|
| SSH | 1 a 65535 |
| Painel, phpMyAdmin, webmail | 1024 a 65535 |

Portas usadas por sites (80, 443), e-mail, MySQL, PHP-FPM, outro serviço, um site Node.js ou Python, ou qualquer outro programa são recusadas.

:::caution
Se o seu provedor tiver um firewall próprio (grupo de segurança, firewall em nuvem), abra a nova porta nele antes de fazer a alteração. O painel não consegue alterar esse firewall.
:::

O mesmo funciona pelo SSH, o que é útil se o painel não puder ser acessado:

```sh
mpn port status
mpn port set -service ssh -port 2222 -apply
mpn port finish -service ssh -apply     # or: mpn port cancel -service ssh -apply
```

A porta SSH é alterada em `/etc/ssh/sshd_config.d/00-mpn-port.conf`. As linhas `Port` em outros arquivos são comentadas, e os arquivos originais são mantidos em `/var/backups/mpn-ssh-port`. Se o `sshd -t` rejeitar o resultado, todos os arquivos são restaurados. Uma configuração cujo `ListenAddress` indica a própria porta não é alterada; altere essa manualmente.

## Ativando o firewall

Clique em **Ativar firewall**. Na primeira vez, o painel instala o nftables, se estiver ausente, e abre as portas 80 e 443 (sites), além das portas do SSH e do painel. O servidor continua acessando a Internet normalmente.

**Desativar firewall** mantém as regras e apenas deixa de aplicá-las. Se a máquina executa o ufw, desative-o primeiro: dois firewalls juntos tornam as regras imprevisíveis. No AlmaLinux, Rocky Linux e CentOS Stream, o instalador já desativou o firewalld.

## Adicionando uma regra

| Campo | Significado |
|---|---|
| **Ação** | Permitir ou Bloquear |
| **Protocolo** | TCP, UDP ou ambos |
| **Porta** | Uma porta (`443`), um intervalo (`8000-8100`) ou em branco para todas as portas |
| **Endereço de origem** | Um IP (`203.0.113.7`) ou uma rede (`203.0.113.0/24`); em branco para todos os endereços |
| **Observação** | Opcional |

Há um número máximo de regras, exibido ao lado do botão de adicionar.

## Bloquear um endereço

A seção **Bloquear um endereço** bloqueia um IP ou uma rede em todo o servidor, por exemplo um endereço que tenta adivinhar senhas.

:::note
A página mostra o seu endereço IP atual. Uma regra que bloquearia esse endereço no SSH ou no painel é rejeitada.
:::
