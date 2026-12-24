# Site da Verittux

**Sócios: comecem por [AVALIACAO.md](AVALIACAO.md)**, com as telas, os posts e o que precisa ser decidido.

Site institucional estático, sem build: basta servir a raiz do repositório.

- `index.html`: site
- `assets/`: logos, fonte Inter e imagem de compartilhamento
- `marketing/artes.html`: fonte das artes; `node marketing/gerar.js` recria os PNGs (requer Playwright)

## Incluir um produto

1. Adicione o link no menu `Produtos` do `index.html`.
2. Aponte para o endereço do produto ou copie uma seção `.prod` no fim do `main`.
