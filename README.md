# Site da Verittux

Site estático, sem build: basta servir a raiz do repositório.

- `index.html`: site
- `assets/`: logos (vetores extraídos do manual de marca), fonte Inter e imagem de compartilhamento
- `marketing/index.html`: kit de marca e lançamento
- `marketing/artes.html`: fonte das artes; `node marketing/gerar.js` recria os PNGs (requer Playwright)

## Antes de publicar

- [ ] Confirmar o portfólio na seção `#plataformas` e remover o parágrafo `.previa`
- [ ] Confirmar a frase sobre a origem da empresa na seção `#empresa` e o endereço
- [ ] Incluir um e-mail do domínio na seção `#contato`
- [ ] Conferir a URL da tag `og:image` com o domínio definitivo
- [ ] Não publicar a pasta `marketing/` junto com o site
