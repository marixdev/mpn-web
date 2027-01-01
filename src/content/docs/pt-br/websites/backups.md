---
title: Backups
description: Backups noturnos e manuais, quantas cópias são mantidas, como restaurar e como copiar os backups para fora do servidor, para Google Drive, S3, B2, SFTP e outros 50 provedores de armazenamento.
---

## Suporte e limites de 1.5.0

- Backups incluem snapshots SQLite consistentes com WAL; restauração não sobrescreve ID existente. No Alpine, DNS Agent usa OpenRC separado; DNS autoritativo requer TCP e UDP 53.

A aba **Backups** gerencia os backups dos arquivos e dos bancos de dados de um site.

## Backups automáticos

Toda noite, por volta das 03:30, é feito o backup de cada site. Os backups ficam neste servidor (`/var/backups/mpn`), portanto **não protegem você se o servidor for perdido**. Ative o [backup externo](#backup-externo) abaixo.

## Backups a manter

O cartão **Backups a manter** define quantos dos backups mais recentes do site são mantidos, de 1 a 365. O valor é 7 até você alterá-lo.

- O backup noturno, um backup feito com **Fazer backup** e a cópia para o armazenamento externo mantêm essa quantidade.
- Um número menor apaga imediatamente os backups mais antigos do site.
- Cada site tem o seu próprio número.

Via SSH: `mpn backup keep -site NAME -n 3 -apply` (sem `-n`, mostra o número atual).

## Mantidos neste servidor

Quando o [backup externo](#backup-externo) está ativado para um site, o cartão também mostra **Mantidos neste servidor**, de 0 até o número acima. Os backups além desse limite são apagados do servidor, mas somente depois que a cópia de cada um no armazenamento for verificada por completo; um backup que não puder ser verificado permanece. O armazenamento continua guardando o número total.

- Ao salvar o número, uma cópia é iniciada imediatamente, de modo que os backups mais antigos saem em poucos minutos e não na noite seguinte. A página não é atualizada sozinha: recarregue-a.
- 0 não mantém nenhum backup no servidor por mais tempo do que uma cópia leva. Um backup cuja cópia falhou permanece no servidor.
- Se uma cópia já estiver em andamento, o número é salvo e os backups mais antigos saem após a próxima cópia.

Via SSH: `mpn backup local -site NAME -n 2 -apply` (sem `-n`, mostra o número atual). Funciona apenas para um site com cópia externa ativada.

## Lista de backups

Cada linha mostra **Hora**, **Estado** (Completo / Incompleto / Ilegível), **Conteúdo** (Arquivos, BD) e **Tamanho**.

## Fazer backup agora

Clique em **Fazer backup** na seção **Fazer backup agora** para criar uma cópia manual, por exemplo antes de atualizar o WordPress.

## Restauração

Clique em **Restaurar** na cópia desejada e escolha arquivos, banco de dados ou ambos.

:::caution
A restauração substitui, no servidor, os arquivos e as tabelas do banco de dados correspondentes pelas versões do backup. Arquivos e tabelas criados após o backup permanecem. Se o estado atual for importante, faça um novo backup antes.
:::

## Backup externo

Após cada backup noturno, a nova cópia é enviada para o armazenamento escolhido, para que os backups sobrevivam a uma falha do servidor. A conexão é compartilhada por todos os sites; cada site ativa ou desativa a cópia separadamente.

### Provedores de armazenamento

A lista **Escolha o armazenamento** tem um campo de busca. Ela oferece:

| Armazenamento | O que você precisa |
|---|---|
| **Google Drive** | Um Client ID e um Client secret do Google Cloud Console. Veja [Google Drive](#google-drive). |
| **Google Drive (token do rclone)** | Um token de `rclone authorize "drive"` no seu computador. Veja [Obtendo um token](#getting-a-token-with-rclone-authorize). |
| **S3** (Cloudflare R2, AWS, Wasabi, DigitalOcean, Linode, Scaleway, Hetzner, IDrive, BizflyCloud, MinIO, Ceph, outros S3) | Access key ID, secret access key, bucket; o endpoint e a região dependem do provedor. Para o Cloudflare R2, o endpoint é `https://<account id>.r2.cloudflarestorage.com`. |
| **Backblaze B2** | Key ID e application key, de preferência limitadas a um bucket. O bucket precisa existir. |
| **SFTP** | Host, porta, usuário, uma senha ou uma chave privada sem passphrase, e a **chave do host** no formato `ssh-ed25519 AAAA…` (obtenha com `ssh-keyscan -t ed25519 <host>` em uma máquina confiável). |
| **WebDAV** (Nextcloud, ownCloud, SharePoint…) | O endereço WebDAV e uma conta. Para o Nextcloud, o endereço é `https://<host>/remote.php/dav/files/<user>/`; use uma senha de aplicativo. |
| **FTP** | Host, porta, usuário, senha. O TLS (FTPS) vem ativado por padrão; desative-o somente quando o servidor FTP não o oferecer, pois a senha e os dados passam então pela rede sem criptografia. |

A lista inclui ainda os demais armazenamentos compatíveis com o rclone. Os campos deles são as opções do próprio rclone, em inglês.

- **Login pelo navegador** (veja [Fazendo login em um armazenamento](#signing-in-to-a-storage)): Microsoft OneDrive, Dropbox, Box, pCloud, Yandex Disk, Zoho, Jottacloud, Infomaniak kDrive, HiDrive, Huawei Drive, Citrix ShareFile, Put.io, premiumize.me, Google Cloud Storage.
- **Chaves, conta ou endereço**: Microsoft Azure Blob Storage, Microsoft Azure Files, Oracle Cloud Object Storage, OpenStack Swift (OVH, Rackspace, Memset, Blomp), QingStor, Akamai NetStorage, Storj, Sia, Mega, Proton Drive, iCloud Drive, Internxt, Koofr (e Digi Storage), Mail.ru Cloud, OpenDrive, PikPak, Pixeldrain, Linkbox, 1Fichier, Gofile, Uloz.to, FileLu, Filen, Files.com, Enterprise File Fabric, Quatrix, Seafile, SugarSync, Internet Archive, Cloudinary, ImageKit, Drime, dosya.dev, Shade, SMB / CIFS (compartilhamento do Windows, NAS), Hadoop HDFS.

### Conectando

1. Na aba **Backups**, no cartão **Backup externo**, em **Escolha o armazenamento**, selecione um tipo e preencha os campos. **Pasta no armazenamento** é opcional; ela coloca os backups em uma pasta própria, como `server1`.
2. Clique em **Conectar e testar**. O painel grava um pequeno arquivo, lê-o de volta e o apaga; a conexão só é salva quando as três etapas funcionam. Caso contrário, ele informa qual etapa falhou e não salva nada.
3. Para cada site, clique em **Ativar cópia**. Você também pode clicar em **Copiar agora** para executar uma cópia em segundo plano.

Os backups são armazenados em `mpn-backups/<website>/<time>/`. O armazenamento mantém tantas cópias quanto o valor de [Backups a manter](#backups-to-keep) do site e remove as mais antigas. Uma cópia interrompida continua, na próxima vez, com o que falta.

### Fazendo login em um armazenamento

Para armazenamentos que fazem login pelo navegador (Google Drive, OneDrive, Dropbox, Box, pCloud e os outros da lista acima), escolha-o e clique em **Entrar em …**. Nada precisa ser instalado no seu computador.

1. Clique no link que o painel mostra e permita o acesso.
2. O armazenamento então mostra um código, ou o navegador mostra uma página que não pode ser acessada (`localhost:53682`). Isso é esperado. Copie o código ou o endereço completo da barra de endereços.
3. Cole-o no painel e clique em **Conectar**. O painel testa o armazenamento com um pequeno arquivo.

O login pode ser concluído até o horário que o painel mostra, e pode ser cancelado. **Usar meu próprio aplicativo** aceita seu próprio client ID e secret. Sem isso, o login usa o aplicativo do rclone, que todos os usuários do rclone compartilham e que o provedor pode limitar.

Se isso não funcionar para um armazenamento, gere um token no seu próprio computador, como descrito abaixo, e cole-o.

### Obtendo um token com rclone authorize

O login acima basta para a maioria das pessoas. Use um token quando preferir, ou quando o login não funcionar. Armazenamentos que fazem login pelo navegador (Google Drive com token, OneDrive, Dropbox, Box, pCloud…) precisam de um token gerado no seu próprio computador com o [rclone](https://rclone.org/downloads/). Nada precisa ser instalado no servidor.

Os comandos abaixo usam `drive` (Google Drive). Para outros armazenamentos, coloque o tipo correspondente:

| Armazenamento | Tipo |
|---|---|
| Google Drive | `drive` |
| Microsoft OneDrive | `onedrive` |
| Dropbox | `dropbox` |
| Box | `box` |
| pCloud | `pcloud` |
| Yandex Disk | `yandex` |
| Zoho | `zoho` |
| Jottacloud | `jottacloud` |
| Google Cloud Storage | `"google cloud storage"` |

**1. Baixe o rclone para o seu computador e descompacte-o.**

| Sistema | Download |
|---|---|
| Windows (64 bits) | [rclone-current-windows-amd64.zip](https://downloads.rclone.org/rclone-current-windows-amd64.zip) |
| Windows on ARM | [rclone-current-windows-arm64.zip](https://downloads.rclone.org/rclone-current-windows-arm64.zip) |
| macOS (Apple Silicon: M1, M2…) | [rclone-current-osx-arm64.zip](https://downloads.rclone.org/rclone-current-osx-arm64.zip) |
| macOS (Intel) | [rclone-current-osx-amd64.zip](https://downloads.rclone.org/rclone-current-osx-amd64.zip) |
| Linux (64 bits) | [rclone-current-linux-amd64.zip](https://downloads.rclone.org/rclone-current-linux-amd64.zip) |
| Linux (ARM 64 bits) | [rclone-current-linux-arm64.zip](https://downloads.rclone.org/rclone-current-linux-arm64.zip) |

**2. Abra um terminal na pasta descompactada e execute rclone authorize.**

- **Windows**: abra a pasta que contém `rclone.exe`, clique na barra de endereços, digite `cmd` e pressione Enter. Um Prompt de Comando é aberto nessa pasta. Execute:

  ```bat
  rclone.exe authorize "drive"
  ```

- **macOS**: no Terminal, vá até a pasta (digite `cd `, arraste a pasta para a janela e pressione Enter). Na primeira vez, remova a quarentena do download e depois execute o rclone:

  ```sh
  xattr -d com.apple.quarantine rclone
  ./rclone authorize "drive"
  ```

- **Linux**: em um terminal, na pasta descompactada:

  ```sh
  chmod +x rclone
  ./rclone authorize "drive"
  ```

  Com o Homebrew (macOS) ou um gerenciador de pacotes, você pode instalar o rclone (`brew install rclone`, ou `sudo -v ; curl https://rclone.org/install.sh | sudo bash`) e executar `rclone authorize "drive"` em qualquer lugar.

**3. Permita o acesso no navegador.**

O rclone abre o seu navegador. Faça login na conta que deve guardar os backups e clique em **Permitir**. O navegador então mostra *Success!* em um endereço `http://127.0.0.1:53682/`. Se o navegador não abrir, copie o link `http://127.0.0.1:53682/auth?state=…` do terminal para um navegador no mesmo computador. Mantenha o terminal aberto até que ele imprima o token.

**4. Copie o token.**

O terminal imprime:

```text
Paste the following into your remote machine --->
{"access_token":"ya29.…","token_type":"Bearer","refresh_token":"1//0g…","expiry":"2026-11-25T10:00:00+07:00"}
<---End paste
```

Copie o JSON de `{` até `}`. Copiar também as linhas com setas funciona: o painel as remove.

**5. Cole-o no painel.**

Em **Escolha o armazenamento**, abra **Google Drive (token do rclone)**, cole o JSON em **OAuth Access Token as a JSON blob** (o campo `token`), deixe os outros campos vazios e clique em **Conectar e testar**.

:::note
- Deixar **Google Application Client Id** e **Client Secret** vazios usa a chave compartilhada do rclone. Funciona, mas o Google limita a velocidade de todos os usuários do rclone em conjunto, então backups grandes podem ser lentos. Para velocidade total, [crie seu próprio client ID](https://rclone.org/drive/#making-your-own-client-id) e execute `rclone authorize "drive" "<client id>" "<client secret>"`; depois informe o mesmo ID e secret no painel.
- Um token de `rclone authorize "drive"` dá acesso a todo o Drive. Se o painel deve ver apenas os próprios arquivos, use [seu próprio cliente OAuth](#google-drive).
- O token é a chave da conta. Não o envie a ninguém; o painel o mantém em um arquivo que somente o root pode ler.
:::

### Google Drive

Há duas maneiras de conectar o Google Drive:

- **Com um token** (acima): a mais rápida, sem nada para configurar no Google.
- **Com seu próprio cliente OAuth**: o painel pede apenas o escopo `drive.file`, então ele vê somente os arquivos que cria.

Para seu próprio cliente OAuth:

1. No [Google Cloud Console](https://console.cloud.google.com/), crie um projeto (ou escolha um).
2. **APIs & Services → Library**: pesquise **Google Drive API** e clique em **Enable**.
3. **APIs & Services → OAuth consent screen** (Google Auth Platform): escolha **External**, preencha o nome do aplicativo e seu e-mail e, em **Audience**, adicione sua conta Google como **Test user** (ou clique em **Publish app**).
4. **APIs & Services → Credentials → Create credentials → OAuth client ID**, tipo **TVs and Limited Input devices**. Copie o **Client ID** e o **Client secret**.
5. No painel, abra **Google Drive** (não o que tem "rclone token"), informe ambos e clique em **Conectar Google Drive**.
6. Abra o endereço mostrado, faça login no Google e digite o código; depois volte e clique em **Autorizei o acesso**.

:::note
Enquanto o aplicativo estiver em **Testing**, o Google encerra o login após 7 dias e a cópia para com uma mensagem pedindo para conectar novamente. Publique o aplicativo (passo 3) para evitar isso; o Google não precisa verificar um aplicativo usado somente por você.
:::

### Restaurando a partir do armazenamento externo

Clique em **Ver backups no armazenamento** para listar as cópias do site e depois em **Baixar para o servidor** na que você precisa. O download é executado em segundo plano. O painel verifica cada arquivo e aceita apenas um backup assinado por esta máquina (veja abaixo). Depois de baixado, restaure-o pela lista no topo da aba como qualquer outro backup.

### Assinaturas de backup

A partir da 1.2.0, o MANIFEST de cada backup registra o SHA-256 de cada arquivo e uma assinatura HMAC feita com a chave da própria máquina, `/etc/mpn/backup.key` (legível somente pelo root). Quem consegue alterar o armazenamento ainda assim não consegue inserir um backup forjado no seu servidor.

:::caution
Backups feitos com a 1.1.x ou anterior não são assinados, portanto não podem ser baixados do armazenamento externo. As cópias no servidor são restauradas como antes. Ao mudar para um novo servidor, copie também `/etc/mpn/backup.key` se quiser baixar as cópias antigas lá.
:::

:::note
Os backups contêm o banco de dados e os arquivos, portanto copie-os apenas para um armazenamento de confiança. As credenciais do armazenamento só podem ser lidas pelo root.
:::

**Desconectar** apaga as credenciais do armazenamento do servidor (no Google Drive com seu próprio cliente OAuth, também revoga o acesso no Google). As cópias que já estão no armazenamento permanecem lá. Isso vale para todos os sites.

## Bancos de dados PostgreSQL

A partir da 1.2.7, os backups de sites também fazem dump de bancos de dados PostgreSQL com `pg_dump` e os restauram com `psql`. O mecanismo registrado do banco de dados determina qual ferramenta é usada. Restaure em um servidor com o mecanismo de banco de dados correspondente instalado; isso não converte dados do PostgreSQL para MySQL, nem o contrário.
