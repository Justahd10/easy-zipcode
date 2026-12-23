# CEP Fácil

Extensão do Chrome que consulta o ViaCEP quando um CEP é selecionado em uma página.

## Injeção e isolamento

O `manifest.json` injeta `index.js` em páginas HTTP e HTTPS. O script adiciona um contêiner ao documento e monta a interface dentro de um Shadow DOM para isolar seus estilos dos estilos do site.

## Seleção do CEP

Ao soltar o mouse, `index.js` lê o texto selecionado e remove caracteres que não sejam dígitos. A consulta é iniciada somente quando restam exatamente oito dígitos. Se a seleção não resultar em oito dígitos, a caixa de resultado é limpa.

## Consulta ao ViaCEP

A função `getAddressByZipCode` faz a requisição ao endpoint ViaCEP diretamente a partir do content script. Falhas de rede ou bloqueios do navegador são mostrados na caixa de resultado.

## Exibição dos resultados

Uma resposta válida exibe logradouro, bairro, cidade, estado e CEP. CEP não encontrado e falhas na requisição são apresentados como mensagens de erro.

## Estilos

O `styles.css` é carregado dentro do Shadow DOM. Ele define a posição da caixa de resultado, a apresentação do endereço e o destaque visual das mensagens de erro.

## Arquivos

- `manifest.json`: configuração Manifest V3, injeção do content script e disponibilização do CSS.
- `index.js`: criação da interface isolada, detecção da seleção, consulta e exibição do resultado.
- `styles.css`: estilos da interface e das mensagens.
- `http.js`: implementação alternativa da consulta e tipos JSDoc; não é carregado pelo content script atual.
