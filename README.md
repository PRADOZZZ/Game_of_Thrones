# MY-GOT-PROJECT

Um tributo de fã ao mundo de *As Crônicas de Gelo e Fogo*, e uma vitrine do que dá para fazer na web.
Começou como o meu primeiro projeto em HTML e CSS; esta versão mantém a mesma ideia (linha do tempo, trailers e quiz) e acrescenta casas, mapa interativo e um grafo de relações.

**Ao vivo:** https://my-got-project.vercel.app

## O que tem aqui
- **Abertura:** o Trono de Ferro desenhado em SVG gerado por código, com neve e brasas em canvas. Tema Gelo/Fogo.
- **Linha do Tempo de Westeros:** rolagem horizontal fixada com GSAP ScrollTrigger (vertical no celular), com os "Saiba Mais".
- **Casas:** nove emblemas originais em SVG, em cartões que viram (mouse, toque e teclado).
- **Mapa dos Sete Reinos:** mapa ilustrado em SVG com zoom, arrasto, pinça no celular e jornadas de personagens.
- **Laços de sangue:** grafo de relações com filtro por casa.
- **Trailers:** o YouTube só carrega no clique.
- **Quiz:** "Você é um verdadeiro fã?" e "Qual casa é a sua?".

## Técnica
HTML, CSS e JavaScript puros, sem build. GSAP 3 servido localmente em `vendor/`. Fontes (Cormorant Garamond, IBM Plex) servidas localmente em `fonts/`.
Animações só com `transform` e `opacity`; tudo respeita `prefers-reduced-motion` e funciona pelo teclado.

## Aviso
Projeto de fã, sem fins lucrativos e sem vínculo com a HBO ou com George R. R. Martin. Nenhuma imagem oficial é usada: todas as ilustrações são originais.

Desenvolvido por **NBK's Web** · Eduardo Prado · © PRADOZ
