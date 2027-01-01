---
title: Segurança
description: O certificado SSL do próprio painel, o firewall de aplicações web ModSecurity com as regras OWASP, o fail2ban e os endereços dos visitantes atrás do Cloudflare.
---

![A página Segurança](../../../../assets/screenshots/pt-BR/security.png)

A página **Segurança** abrange: o certificado SSL do próprio painel, o bloqueio de ataques a sites (ModSecurity com as regras OWASP), o banimento automático de endereços que tentam adivinhar senhas (fail2ban) e a verificação opcional de malware com YARA.

## Certificado SSL do painel

O primeiro cartão mostra qual certificado o painel usa. Uma instalação nova usa um certificado **autoassinado**, por isso os navegadores avisam que a conexão não é segura quando você abre o painel pelo endereço IP. Emita um certificado para um domínio para remover o aviso.

O painel (porta 2610) e o phpMyAdmin (porta 2611) compartilham um único certificado, então emiti-lo uma vez remove o aviso nas duas portas.

| Origem | Significado |
|---|---|
| **Autoassinado** | O padrão. Os navegadores exibem aviso; use apenas até ter um domínio |
| **Let's Encrypt** | Gratuito, renovado automaticamente 30 dias antes de vencer (com o mesmo temporizador dos certificados dos sites) |
| **Certificado personalizado** | Um certificado que você comprou ou obteve em outro lugar. Não é renovado automaticamente |

Depois que um certificado é instalado, o cartão mostra o domínio, a origem e os endereços de acesso. Um aviso aparece se o certificado **não cobre** o domínio em uso.

### Emitir com Let's Encrypt

1. Escolha um domínio separado para o painel, por exemplo `panel.example.com`. Não use o nome de um site, pois o painel recusa.
2. Aponte o registro **A** do domínio para o endereço IP do servidor. O cartão mostra o IP a ser usado.
3. Abra a porta 80 para a Internet, inclusive no firewall do seu provedor de VPS.
4. Informe o domínio e clique em **Emitir certificado**.

O painel verifica o DNS primeiro. Se o domínio ainda não aponta para o servidor, ele informa o problema em vez de enviar uma solicitação que seria rejeitada. Para a verificação, o painel abre um bloco de servidor do Nginx na porta 80 apenas para o domínio do painel. Esse bloco responde ao desafio do Let's Encrypt e encaminha as demais requisições para a porta do painel. Esse fluxo do painel emite certificados apenas para nomes de domínio.

### Colar um certificado personalizado

Informe o domínio e, em seguida, os campos **Certificado**, **Chave privada** e **Cadeia intermediária** (opcional), da mesma forma que na [aba SSL de um site](/websites/ssl/). O certificado deve cobrir o domínio informado acima. Para um certificado de origem do Cloudflare ou uma CA privada, marque a opção de instalar mesmo que os navegadores não confiem na cadeia.

:::caution
Um certificado personalizado não é renovado automaticamente. Cole um novo antes que ele expire.
:::

### Endereços de acesso

Quando um certificado corresponde ao domínio, o cartão lista os endereços que funcionam:

- Painel: `https://domain:2610`, phpMyAdmin: `https://domain:2611`.
- Com um certificado Let's Encrypt ou personalizado que corresponda ao nome, o Nginx também atende o domínio na porta 443: o painel em `https://domain` e o phpMyAdmin em `https://domain/pma/`. Abrir o painel pelo IP continua usando as duas portas acima.

:::note
Uma sessão de login está vinculada ao endereço em que foi criada. Depois de alterar o certificado, abra o painel usando o novo domínio e faça login novamente.
:::

### Voltar ao autoassinado

Abra **Voltar ao certificado autoassinado** e clique em **Usar certificado autoassinado**. O painel deixa de responder nesse domínio e passa a ser acessível apenas pelo endereço IP, com o certificado autoassinado.

## Firewall de aplicações web

Ele inspeciona todas as requisições enviadas a um site para bloquear injeção de SQL, XSS, leitura não autorizada de arquivos, execução remota de comandos e scanners. Aplica-se a todos os sites. O painel e o phpMyAdmin ficam isentos.

| Modo | Significado |
|---|---|
| **Desativado** | Sem inspeção e sem pacote instalado |
| **Somente detectar** | Registra as requisições que as regras bloqueariam, mas as deixa passar |
| **Bloquear** | Bloqueia as requisições que violam as regras e retorna 403 |

:::tip
Use **Somente detectar** por alguns dias antes de mudar para **Bloquear**, para ver se algum plugin ou código personalizado é bloqueado por engano.
:::

Na primeira vez, o painel instala `libnginx-mod-http-modsecurity` e `modsecurity-crs`. O conjunto de regras usa cerca de 30 a 60 MB de RAM. As requisições detectadas vão para `/var/log/mpn/modsec_audit.log` (mantido por 7 dias). As requisições efetivamente bloqueadas também são gravadas em `/var/log/mpn/sites/<website>/error.log`.

No Alpine 3.25 (AMD64/ARM64), ModSecurity com OWASP CRS está disponível no perfil completo (512 MiB nominais ou mais). Selecione detecção ou bloqueio em Segurança para instalar automaticamente o módulo nativo verificado do Nginx 1.30.9. Desativar descarrega o módulo; fica oculto em 256 MiB. Log de auditoria Alpine: `/var/log/mpn-modsec/audit.log`.

## Endereços dos visitantes atrás do Cloudflare

Quando os sites passam pelo proxy do Cloudflare, o Nginx vê apenas os endereços do Cloudflare. Ative o cartão **Endereços dos visitantes atrás do Cloudflare** para que os logs, o fail2ban e o firewall vejam o endereço real do visitante. Em um terminal: `mpn security cloudflare -on -apply`.

O Nginx obtém o endereço do cabeçalho `CF-Connecting-IP` somente em conexões vindas das redes publicadas pelo Cloudflare; o cabeçalho enviado por qualquer outra origem é ignorado. Desativado por padrão.

## fail2ban

Ele bane um endereço IP após repetidos logins incorretos por SSH ou no painel, e após muitas requisições bloqueadas pelas regras OWASP. Um banimento dura 1 hora.

- **Endereços nunca bloqueados**: um IP ou rede por linha. Seu IP atual é sempre adicionado quando você ativa o recurso.
- **Jails**: SSH, Login do painel, Bloqueados pelas regras OWASP. A tabela mostra as falhas, os endereços banidos no momento e o total de banidos.
- **Remover banimento**: suspende imediatamente o banimento de um endereço.

## Verificação de malware com YARA

A partir da versão 1.2.7, **Segurança → Verificação de malware** pode examinar os arquivos PHP e JavaScript dos sites em busca de padrões associados a webshells, backdoors e mineradores em Node.js. Ative para instalar o YARA e habilitar verificações noturnas; **Verificar agora** executa uma checagem imediata. A página mostra os achados por site, e um achado pode ser ignorado após a revisão.

A tarefa noturna roda com baixa prioridade de CPU e disco, limitada a 25% de um núcleo de CPU. Normalmente lê apenas arquivos novos ou alterados, ignora `node_modules` e `vendor` e ignora arquivos maiores que 2 MB. Essas exclusões significam que nem todos os arquivos são inspecionados. Um achado exige investigação; um resultado limpo não prova que um site está livre de malware. O verificador apenas informa: ele não coloca em quarentena, não exclui nem modifica arquivos do site.

Comandos SSH (execute como root):

```sh
mpn scan status
mpn scan enable -apply
mpn scan run -all -apply
mpn scan run -site example-com -full -apply
mpn scan disable -apply
```

Para ignorar um achado já revisado, use `mpn scan ignore -site example-com -file path/to/file.php -apply`. O caminho é relativo à raiz de documentos desse site.
