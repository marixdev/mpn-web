---
title: Aplicativos WordPress e PHP
description: Instale o WordPress ou um framework PHP e gerencie plugins, temas e atualizações.
---

:::note
O perfil completo Alpine (512 MiB nominais ou mais) suporta o gerenciador WordPress e aplicativos PHP com um clique em Nginx ou Apache híbrido, com PHP nativo ou compilado conforme os mínimos (WordPress ≥7.4; Laravel/Yii ≥8.2; CodeIgniter/CakePHP ≥8.1; phpBB ≥7.2). PHP 8.1/8.2 usam intl verificado quando necessário. Recomenda-se 1 GiB para Composer. PHP antigo é apenas para compatibilidade; as verificações de segurança não são ignoradas. SSH/SFTP é habilitado por site.
:::

## Instalando um aplicativo

Para um site PHP, seja ao criá-lo ([Adicionando um site](/websites/add/)) ou depois, na aba Visão geral, você pode escolher um aplicativo para o painel baixar e configurar:

| Código | Raiz do documento | Observações |
|---|---|---|
| **WordPress** | `htdocs` | Adiciona uma aba **WordPress** para gerenciamento |
| **Laravel** | `public` | Cria o `.env` e um banco de dados |
| **CodeIgniter 4** | `public` | Cria o `.env` e um banco de dados |
| **CakePHP** | `webroot` | |
| **Yii 2** | `web` | Executa em modo de produção |
| **phpBB** | `htdocs` | Fórum. Cria um banco de dados; você conclui no instalador do phpBB (veja abaixo) |

Cada um exige uma versão mínima do PHP. Se o site usa um PHP mais antigo, o painel avisa e você altera a versão na aba Visão geral.

- O diretório web deve estar **vazio**. O painel nunca sobrescreve seus arquivos.
- O código é baixado da fonte oficial e verificado por checksum.
- Para o WordPress, informe o título, o nome do administrador, o e-mail e o idioma. A senha do administrador é gerada aleatoriamente e exibida **uma única vez** na página de resultado. A instalação leva de um a alguns minutos.
- Se a instalação falhar, o painel limpa o que foi baixado, o site permanece e você pode tentar novamente na aba Visão geral.

Escolha "Vazio, vou enviar meu próprio código" para enviar o código você mesmo por SFTP ou pela aba Arquivos.

## phpBB

O painel baixa o phpBB 3.3.19 de phpbb.com, confere o SHA-256, cria um banco de dados e grava uma configuração do nginx feita para o phpBB: URLs amigáveis por meio de `app.php`, PATH_INFO e as pastas `config`, `cache`, `files`, `includes`, `store` e `vendor` bloqueadas para os visitantes.

O phpBB se configura em seu próprio instalador, então o painel para um passo antes do que faz com o WordPress:

1. A página de resultado mostra o nome do banco de dados, o usuário e a senha. Guarde-os.
2. Abra `http://your-domain/install/`. Na etapa do banco de dados, escolha **MySQL with MySQLi**, servidor `localhost`, porta vazia, e o nome, o usuário e a senha da página de resultado.
3. Conclua o instalador e crie o administrador.

Até um minuto após a criação do administrador, o painel remove o local `/install/` do nginx e exclui a pasta `install`. Até lá, a aba Visão geral mostra um link para o instalador.

## Aba WordPress

Disponível apenas para sites em que o painel instalou o WordPress. O painel executa o WP-CLI com a própria conta do site, de modo que os arquivos sempre mantêm o proprietário correto. Faça um [backup](/websites/backups/) antes de atualizar.

- **Versão**, endereço e um link **Open wp-admin**. Quando existe uma versão mais nova, aparece um botão **Update to x.y.z**.
- **Instalar um plugin ou tema**: pesquise no wordpress.org e clique em **Install**, ou informe o nome de um pacote (slug), como `contact-form-7`. Instala apenas a partir do wordpress.org.
- **Plugins** e **Temas** instalados: veja a versão e o status, e use **Activate / Deactivate / Update / Delete**. Excluir também remove os arquivos do item.
