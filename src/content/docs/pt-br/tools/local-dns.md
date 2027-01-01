---
title: DNS local
description: Gerencie zonas DNS autoritativas com BIND9 e conecte um VPS secundário.
---

## Suporte e limites de 1.5.0

- Backups incluem snapshots SQLite consistentes com WAL; restauração não sobrescreve ID existente. No Alpine, DNS Agent usa OpenRC separado; DNS autoritativo requer TCP e UDP 53.

O DNS local está disponível desde o Mini Panel **1.4.0** e vem desativado por padrão. Como administrador, abra **DNS → Local DNS** para servir DNS autoritativo com BIND9 no seu VPS. Para zonas que permanecem hospedadas na Cloudflare, use **DNS → Cloudflare**. [Cloudflare DNS](/pt-br/tools/cloudflare-dns/).

## Configurar o servidor primário

**Requisitos do sistema (a partir da v1.4.1):** o servidor DNS primário é compatível com Debian e Ubuntu (APT), além de AlmaLinux, Rocky Linux, CentOS Stream e RHEL (DNF). O Mini Panel instala os pacotes nativos do BIND9 e configura o serviço com rótulos SELinux nos sistemas RPM. Na v1.4.0, sistemas RPM são compatíveis apenas como DNS Agents secundários; atualize antes de usá-los como primários.

![DNS local](../../../../assets/screenshots/pt-BR/local-dns.webp)

1. Clique em **Iniciar DNS local**. O Mini Panel instala o BIND9 nos sistemas APT e DNF compatíveis quando necessário. Se outro serviço utiliza a porta 53, transfira-o antes de ativar o DNS local.
2. Escolha **Criar zona → Zona primária**, informe o domínio e o servidor de nomes e abra **Gerenciar** para adicionar registros. Use `@` para o próprio domínio ou um nome como `www` para um subdomínio.
3. Libere a porta 53 de entrada em UDP e TCP no firewall do servidor e no firewall do provedor.

## Instalar o DNS Agent em um VPS secundário separado

![DNS local — DNS Agent](../../../../assets/screenshots/pt-BR/local-dns-agents.webp)

1. No primário, abra **DNS → Local DNS → Servidores secundários**. Informe o IP, a conta SSH root e a senha do VPS secundário e clique em **Install and connect** (Instalar e conectar).
2. Compare a impressão digital SSH exibida com a obtida independentemente no console do VPS secundário. Confirme apenas se forem iguais e mantenha a página aberta para acompanhar o progresso.
3. O primário deve alcançar a porta TCP 22 do secundário. A conta SSH root deve permitir login por senha. Se o IP SSH de saída do primário não for adequado para a transferência de zona, abra **IP do servidor primário** e informe o endereço acessível pelo secundário.
4. Quando o agente estiver ativo, abra a zona primária e **Servidores de nomes e transferência de zona**. Informe o servidor de nomes secundário, selecione o IP salvo, salve e clique em **Verificar sincronização**. Números de série SOA iguais indicam a mesma revisão da zona.

O VPS secundário só precisa do DNS Agent independente, não da interface web do Mini Panel. Há suporte a Debian, Ubuntu e sistemas Enterprise Linux com DNF. **Criar zona → Zona secundária** configura a máquina que executa o Mini Panel para receber uma zona; para outro VPS, use **Servidores secundários**.

Se você utiliza chaves SSH ou o login root por senha está desativado, abra **Manual setup** (Configuração manual). Baixe o agente da [versão 1.4.1](https://github.com/marixdev/mini-panel/releases/tag/v1.4.1), verifique seu checksum com o manifesto assinado e siga o [guia de registro manual](https://github.com/marixdev/mini-panel/blob/v1.4.1/docs/local-dns.md#add-a-secondary-server-with-the-dns-agent).

## Delegar o domínio

Teste diretamente os dois servidores de nomes por UDP e TCP antes de alterar a delegação no registrador. Se estiverem dentro do domínio delegado, crie registros glue no registrador. Registros salvos no Mini Panel atualizam o DNS local; o DNS público continua usando os servidores já delegados.
