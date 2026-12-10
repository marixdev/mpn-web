---
title: Arquivos
description: Gerencie os arquivos de um site no navegador, incluindo envio, edição, compactação, permissões, recortar, copiar e colar.
---

A aba **Arquivos** é o gerenciador de arquivos do site. Cada ação é executada como a conta de sistema do site via SFTP, portanto só pode acessar os arquivos desse site e tem exatamente as permissões dessa conta.

![A aba Arquivos mostrando o diretório htdocs](../../../../assets/screenshots/pt-BR/site-files.png)

## Requisitos

A aba Arquivos precisa que o login SSH/SFTP esteja ativado para o site, veja [SSH/SFTP](/websites/ssh/). Se o painel informar que não consegue entrar como a conta do site, abra o cartão SSH/SFTP e verifique a chave do painel.

## Navegação

- A barra de caminho no topo mostra o diretório aberto. Clique em uma parte do caminho para voltar a ela, ou clique em **Subir um nível**.
- Clique no nome de um diretório para abri-lo. Clique no nome de um arquivo de texto para editá-lo.
- **Filtrar por nome** oculta as entradas que não correspondem ao que você digitar.
- Clique no cabeçalho da coluna **Nome**, **Tamanho** ou **Modificado** para ordenar.

Cada diretório mostra até 5.000 entradas. Se houver mais, o painel avisa; use o [Terminal](/websites/terminal/) ou o SFTP para ver todas.

## Criação e envio

- **Novo arquivo** e **Novo diretório** criam uma entrada no diretório aberto.
- **Enviar** abre um seletor de arquivos. Você também pode arrastar arquivos para a página. Uma barra de progresso aparece durante o envio. Marque **Sobrescrever arquivos existentes** para substituir arquivos com o mesmo nome.

Cada envio pode ter até 1 GB.

## Seleção de várias entradas

Marque a caixa à esquerda de cada linha, ou a caixa no cabeçalho da tabela para selecionar tudo. Quando há entradas selecionadas, aparece uma barra de ferramentas com **Recortar**, **Copiar**, **Compactar selecionados**, **Alterar permissões** e **Excluir**. Clique em **Limpar seleção** para cancelar.

## Menu de clique direito

Clique com o botão direito em uma entrada para abrir seu menu. O menu depende da entrada: arquivos têm **Baixar** (arquivos de texto também têm **Editar**, arquivos ZIP também têm **Extrair**) e diretórios têm **Abrir**. Clique com o botão direito em uma área vazia para **Enviar**, **Novo arquivo**, **Novo diretório**, **Atualizar** e **Colar**.

![Menu de clique direito em index.html](../../../../assets/screenshots/en/site-files-menu.png)

## Recortar, copiar e colar

1. Selecione uma ou mais entradas e escolha **Recortar** ou **Copiar** (pela barra de ferramentas, pelo menu de clique direito ou por um atalho).
2. Abra o diretório de destino. Uma barra acima da tabela mostra quantas entradas aguardam para ser coladas.
3. Clique em **Colar N entradas aqui**, ou clique com o botão direito em um diretório e escolha **Colar** para colar dentro dele.

![A barra de colagem e o menu de clique direito em um diretório](../../../../assets/screenshots/en/site-files-paste.png)

**Recortar** move as entradas, **Copiar** cria cópias. Clique em **Cancelar** na barra de colagem para descartá-las. A lista de espera existe apenas na aba aberta do navegador e funciona somente dentro do mesmo site.

Um diretório não pode ser colado dentro de si mesmo nem de um de seus subdiretórios. Se ocorrer um erro no meio do processo, o painel informa quantos arquivos e diretórios foram processados antes do erro.

## Edição de arquivos

Escolha **Editar** para abrir o arquivo em um editor com realce de sintaxe. Pressione **Ctrl+S** para salvar. O painel só abre arquivos de texto com menos de 2 MB.

Se o arquivo foi alterado em outro lugar depois de você abri-lo, o painel não o sobrescreve imediatamente e avisa você. Suas edições permanecem na página; salve novamente para sobrescrever.

## Compactação e extração

- **Compactar** (ou **Compactar selecionados**) cria um arquivo ZIP no diretório aberto. Você escolhe o nome dele.
- **Extrair** descompacta um arquivo ZIP no diretório aberto. Marque **Sobrescrever ao extrair** para substituir arquivos existentes.

O painel ignora links e arquivos especiais dentro de um ZIP e recusa arquivos ZIP que gravariam fora do diretório de destino.

## Alteração de permissões

Selecione um ou mais arquivos ou pastas e pressione **F8** para abrir **Alterar permissões** (chmod). Revise a seleção e confirme na janela.

**Alterar permissões** abre uma caixa de diálogo com nove caixas de seleção (permissões de leitura, escrita e execução para o proprietário, o grupo e os outros) ou um campo octal, como `644`. Para diretórios, você pode aplicar a alteração ao conteúdo de forma recursiva, escolhendo apenas arquivos, apenas diretórios ou ambos. Valores comuns: arquivos `644`, diretórios `755`.

Se a conta do site não pertencer ao grupo de um diretório, o sistema pode remover o bit setgid dele quando as permissões mudarem. O painel avisa quando isso acontece.

## Atalhos de teclado

Os atalhos só funcionam quando você não está digitando em um campo.

| Tecla | Ação |
|---|---|
| **F2** | Renomear a entrada selecionada |
| **F8** | Abrir a janela de permissões (chmod) dos itens selecionados |
| **Delete** | Excluir as entradas selecionadas |
| **Ctrl+X** | Recortar |
| **Ctrl+C** | Copiar (quando nenhum texto está selecionado na página) |
| **Ctrl+V** | Colar no diretório aberto |
| **Esc** | Fechar o menu, limpar a seleção |

:::caution
A exclusão não pode ser desfeita. Um diretório excluído vai embora com tudo o que há dentro dele. Faça um [backup](/websites/backups/) antes de excluir qualquer coisa importante.
:::
