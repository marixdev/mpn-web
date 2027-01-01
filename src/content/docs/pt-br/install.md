---
title: Instalação
description: "Instale o Mini Panel em uma VPS Debian, Ubuntu, AlmaLinux ou Rocky Linux com um único comando e depois atualize-o no próprio local."
---

## Suporte e limites de 1.5.0

- RAM mínima de 256 MiB; 512 MiB recomendados. Em 256 MiB: sites estáticos, proxy reverso, PHP e CLI SQLite; gerenciamento de bancos, serviços pesados e apps em segundo plano ficam ocultos. 128 MiB sem suporte oficial.
- Alpine Linux 3.25 (amd64/arm64) usa OpenRC e pacotes musl nativos. HTTPS do painel fixo em 2610; publicação web (80/443) ativa por padrão, SSH/SFTP separado. MySQL indisponível no Alpine; MariaDB, PostgreSQL e Valkey (protocolo Redis) no perfil completo.
- Correção da detecção de RAM no systemd: limites por processo não ocultam mais recursos indevidamente.

Os sites são públicos por padrão em IPv4 e IPv6 (80/443); libere essas portas no firewall do provedor.
- Nginx 1.30.9 em todas as famílias. PageSpeed no Debian/Ubuntu, EL e Alpine amd64/arm64 com o perfil de memória completo (512 MiB nominais ou mais); ModSecurity com OWASP CRS nas três famílias; instalado automaticamente ao ativar no perfil completo do Alpine. Mantenha SELinux enforcing.

Alpine permite desinstalar o Mini Panel pela página de atualização ou com `mpn uninstall`, com backup opcional dos sites antes da remoção. Exporte e-mail e DNS separadamente.

## Requisitos

- Uma VPS com Debian 12/13, Ubuntu 22.04/24.04/26.04, ou AlmaLinux, Rocky Linux, CentOS Stream 9/10; arquitetura x86_64 ou arm64 (aarch64). Alpine Linux 3.25 (OpenRC, amd64/arm64).
- Pelo menos 256 MiB de RAM.
- Acesso root (ou `sudo`).
- Um endereço IP público; um nome de domínio é opcional e pode ser adicionado depois.

## Instalação

Acesse a VPS via SSH como root e execute:

```bash
curl -fsSL https://mpanel.biz/install.sh | sh
```

O instalador irá:

1. Verificar o sistema operacional e a arquitetura, e parar se não forem compatíveis.
2. Baixar o programa `mpn` da [última versão no GitHub](https://github.com/marixdev/mini-panel/releases/latest) e verificá-lo. O `SHA256SUMS` só é considerado confiável depois que sua assinatura minisign é verificada com a chave da versão (usando `openssl`, sem baixar nada adicional); em seguida, o programa deve corresponder ao seu SHA-256. Uma assinatura ausente ou incorreta, ou uma divergência, interrompe o instalador e nada é instalado.
3. Nginx 1.30.9 em todas as famílias. PageSpeed no Debian/Ubuntu, EL e Alpine amd64/arm64 com o perfil de memória completo (512 MiB nominais ou mais); ModSecurity com OWASP CRS nas três famílias; instalado automaticamente ao ativar no perfil completo do Alpine. Mantenha SELinux enforcing.
4. Instalar o painel como dois serviços, `mpn-web` (sem privilégios, escutando apenas em um socket Unix que somente o Nginx pode abrir) e `mpn-root` (o auxiliar privilegiado), com um certificado TLS autoassinado para que o painel sirva HTTPS desde o início.
5. Exibir as instruções e o **link de configuração**, no formato `https://<your-ip>:2610/setup?t=…`. O link contém uma chave de uso único para criar a conta de administrador.

A instalação leva alguns minutos, dependendo da velocidade da rede.

O instalador verifica a assinatura minisign de SHA256SUMS e o checksum do programa. PHP, Node.js e bancos são opcionais. PHP 5.6, 7.0–7.4, 8.0–8.5 e Node.js 18/20/22/24/26; versões antigas só por compatibilidade. Visão geral do site → extensões PHP: alternância por site; ionCube preparado se compatível e desligado até ativação. Módulos embutidos ou indisponíveis não podem ser alternados.

<span id="installation-statistics"></span>

## Estatísticas de instalação

Depois que uma **instalação nova é concluída com sucesso**, o `install.sh` envia um relatório HTTPS para `https://mpanel.biz/api/installations`, para que a página inicial possa mostrar quantas vezes o Mini Panel foi instalado. O instalador exibe um aviso antes de enviá-lo. Atualizações, novas execuções e instalações com falha não são contabilizadas.

- **Enviado:** um identificador unidirecional, sua origem (`hardware`, `machine` ou `random`), a versão do painel e a plataforma de VPS detectada (ou `unknown`).
- **Não enviado:** o link de configuração, credenciais, nome do host, domínios, arquivos dos sites, conteúdo de bancos de dados, o UUID bruto do hardware ou o `/etc/machine-id`.
- **Contado uma vez:** o identificador é salvo em `/var/lib/mpn/install-statistics/` (somente root), de modo que um servidor é contado uma única vez, mesmo que seu IP mude.
- **Privacidade:** IPs brutos não são armazenados nem registrados em log. Um hash com chave é mantido para limitação de taxa e excluído após 48 horas.
- **Sem impacto na instalação:** a requisição espera no máximo três segundos. Se falhar, a instalação ainda é concluída. Não há telemetria recorrente nem serviço em segundo plano.

O total é uma estimativa das instalações registradas, não de usuários ou servidores únicos: reinstalar ou clonar um sistema operacional pode alterar ou duplicar o identificador.

### Opções

| Variável | Significado |
|---|---|
| `MPN_VERSION` | Instala uma versão fixa, como `1.0.0`. O padrão é a versão mais recente. |
| `MPN_PANEL_PORT` | Porta HTTPS do painel. O padrão é `2610`. Alpine: 2610. |

Exemplo:

```bash
curl -fsSL https://mpanel.biz/install.sh | MPN_VERSION=1.0.0 sh
```

Para ler o instalador antes de executá-lo:

```bash
curl -fsSLO https://mpanel.biz/install.sh
less install.sh
sh install.sh
```

O instalador não instala um programa que não consiga verificar. Para conferir a assinatura você mesmo, baixe `SHA256SUMS` e `SHA256SUMS.minisig` da versão e execute o [minisign](https://jedisct1.github.io/minisign/) com a chave da versão:

```bash
minisign -Vm SHA256SUMS -P RWR/zqnM9qPM+hqG8NyZykVj+a3YkFsV4sFO2zhtHGAcaTPA145/bH07
```

O comentário confiável de uma assinatura válida é `mpn <version>`. Esta chave é a mesma que o `mpn update` usa.

## AlmaLinux, Rocky Linux e CentOS Stream

Nesses sistemas, o Mini Panel faz algumas coisas de forma diferente do Debian e do Ubuntu:

- O Nginx 1.30.9 vem do repositório nginx.org e é travado com `dnf versionlock`, de modo que o `dnf upgrade` não o altera.
- O PHP 7.4 e posteriores vêm do repositório Remi (que precisa do EPEL, o qual o instalador ativa). O PHP 7.0 a 7.3 e o módulo ModSecurity são compilados pelo projeto e verificados por SHA-256.
- O MariaDB vem de rpm.mariadb.org e o MySQL de repo.mysql.com. A versão 10 tem apenas o MySQL 8.4, porque o repo.mysql.com não publica o MySQL 8.0 para ela.
- **O SELinux permanece ativado.** O painel rotula as pastas dos sites, os logs, os sockets do PHP-FPM e suas próprias portas, portanto não é necessário desativar o SELinux.
- **O firewalld é desativado.** O painel gerencia o firewall com nftables na página [Firewall](/firewall/).
- O PHP 7.0 a 7.3 na versão 10 não possui a extensão `intl`.

## Após a instalação

1. Abra o link de configuração exibido pelo instalador e crie a conta de administrador. Consulte [Configuração inicial](/setup/).
2. Vá até a página [Serviços](/services/) para instalar PHP, Node.js e um banco de dados conforme necessário.
3. [Adicione um site](/websites/add/), aponte seu domínio para o IP do servidor e depois ative o [SSL](/websites/ssl/).

Se o provedor da sua VPS tiver um firewall próprio, abra as portas TCP 80 e 443 e a porta do painel (2610 por padrão).

:::caution
O instalador **não** cria uma conta de administrador. A página de configuração só abre com o link que contém a chave, portanto quem conhece o endereço do painel ainda não consegue criar a conta. Mantenha o link só para você e crie a conta imediatamente. Se o perder, entre via SSH e execute `mpn web setup-link`.
:::

## Atualização

A partir da 1.2.0, você atualiza dentro do painel: clique em **Atualizar** no menu principal, depois em **Verificar atualizações** e em seguida em **Atualizar**. Em um terminal, execute:

```bash
mpn update -apply
```

O painel só instala uma versão quando sua assinatura corresponde à chave embutida no programa, de modo que um arquivo alterado no caminho é recusado. O programa em execução é mantido como `/usr/local/bin/mpn.prev` e restaurado se o painel não responder após a atualização. O painel reinicia durante a atualização; recarregue a página após cerca de um minuto.

Um servidor na versão 1.1.x ou anterior ainda não possui este comando: execute o comando de instalação mais uma vez. O instalador baixa a versão mais recente, substitui os programas `mpn` e `mpn-cloud` e executa `mpn panel migrate` para atualizar a configuração. Sites, bancos de dados e a conta de administrador são mantidos.

## Desinstalação

A partir da 1.2.7, abra a página **Atualizar** e escolha **Desinstalar**. Selecione um modo e digite o nome do host do servidor para confirmar:

- **Backup primeiro:** faz backup de todos os sites em `/root/mpn-backups-<time>`, junto com a chave de assinatura de backup, antes de remover o painel e seus componentes gerenciados. Um backup com falha interrompe a desinstalação antes da exclusão.
- **Excluir tudo:** remove o painel e seus componentes gerenciados sem criar esses backups.

Esta é uma remoção em todo o servidor, não a remoção de um único site ou serviço. Copie backups importantes para fora da VPS antes. O painel fica indisponível durante a remoção.

Para inspecionar o plano via SSH sem alterar nada:

```sh
sudo mpn uninstall -mode backup
```

Somente depois de revisar o plano, execute-o adicionando `-confirm YOUR_HOSTNAME -apply`, substituindo `YOUR_HOSTNAME` pelo nome de host real do servidor. O modo `all` ignora a etapa de backup.
