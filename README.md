# Dimensão Personagens

Galeria de personagens de Rick and Morty. É possível pesquisar por nome, filtrar por status e navegar pelas páginas de resultados.

## API utilizada
The Rick and Morty API: https://rickandmortyapi.com/
Endpoint: `https://rickandmortyapi.com/api/character`

## Como executar
1. Clone ou baixe o repositório.
2. Abra `index.html` no navegador ou use Live Server no VS Code.

## Onde a API é chamada?
No arquivo `script.js`, dentro da função `getCharacters()`. O código monta os filtros com `URLSearchParams`, chama a API usando `fetch()` e exibe os resultados com `renderCharacters()`.

## Publicar no GitHub Pages
1. Crie um repositório chamado `rick-and-morty-explorer`.
2. Envie os quatro arquivos para a raiz do repositório.
3. Acesse **Settings → Pages**.
4. Selecione **Deploy from a branch**, branch `main`, pasta `/ (root)` e salve.
5. Use o link gerado pelo GitHub Pages.
