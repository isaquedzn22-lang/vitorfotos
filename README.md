# Vitor Rafael Fotografias — Portfólio

Site estático feito com HTML, CSS e JavaScript puro, preparado para publicação no GitHub Pages.

## Estrutura

- `index.html` — conteúdo e estrutura do site
- `style.css` — identidade visual, layout e responsividade
- `script.js` — menu mobile, filtros, lightbox e contato
- `assets/` — coloque aqui as fotografias finais

## Antes de publicar

1. Abra `script.js` e altere `WHATSAPP_NUMBER` para o número real do Vitor, com código do país e DDD. Exemplo: `5513999999999`.
2. Substitua os espaços de fotografia do HTML pelas imagens reais. O layout inicial usa fundos de demonstração para não publicar fotos genéricas como se fossem trabalhos do fotógrafo.
3. Atualize o texto da seção “Sobre” com a apresentação real do Vitor.

## Como colocar as fotografias

Para a capa, substitua no `index.html`:

```html
<div class="hero-image image-placeholder hero-placeholder" ...>
```

por:

```html
<div class="hero-image hero-placeholder">
  <img src="assets/capa.jpg" alt="Descrição da fotografia">
</div>
```

Depois, acrescente ao `style.css`:

```css
.hero-placeholder img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
```

Para os seis itens da galeria, substitua o `span` com a classe `gallery-photo` por um `span` com a imagem como fundo, ou use uma imagem dentro dele. Exemplo:

```html
<span class="gallery-photo">
  <img src="assets/casamento-01.jpg" alt="Fotografia de casamento">
</span>
```

E acrescente:

```css
.gallery-photo img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}
```

O lightbox atual amplia o fundo CSS da galeria. Se usar imagens em `<img>`, ajuste a função `showImage()` em `script.js` para copiar o `src` da imagem para o lightbox.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub, por exemplo `vitor-rafael-fotografias`.
2. Envie os arquivos desta pasta para a raiz do repositório (o `index.html` precisa ficar na raiz).
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
6. Aguarde a publicação. O GitHub exibirá o endereço do site na mesma tela.

## Observação

As fontes são carregadas do Google Fonts. Se o visitante estiver sem conexão, o site usa fontes de sistema como alternativa. O restante do site não depende de bibliotecas externas.
