# Polimento do Cartão + módulos de conteúdo (fase 2)

## Parte A: polimento do Cartão
- **`photoFocus?: { x, y, zoom }`** (padrão `{50, 20, 1}`): vira `object-position` + `transform: scale()` com a mesma origem, dentro do recorte do cartão. Bernardo: `{52, 26, 1.6}` (foco no busto).
- **Tela de troca clara:** foto quadrada 88 px, raio 12, sem anel; texto "Division Tag Connect" removido (só na variante clara; a escura mantém).
- **Folha no desktop (≥ 1024): escolhi a folha como coluna de 520 px**, raio superior só nela, com a faixa #0A1730 continuando dos lados e abaixo (a página fica escura em volta). Alternativa testada: folha em largura total sem raio. Capturas `desktop-folha-coluna-a.png` e `desktop-folha-larga-b.png`. A coluna mantém a linguagem de "cartão sobre faixa" do topo (cartão e CTAs de 496 px ficam concêntricos à folha de 520) e evita um corte horizontal seco no meio da página; a versão larga deixa o conteúdo solto num branco grande. No mobile nada mudou (folha em largura total).

## Parte B: módulos
- **Modelo:** `modules?: ProfileModule[]` com `featured | gallery | faq | videos | map` (tipos em `src/types`). `ProfileModules` renderiza na ordem do array, só os que têm conteúdo (`shared/modules/content.ts`), entre "Redes" e "Contato".
- **Compartilhado (`shared/modules/`):** `Carousel` + `useCarousel` (scroll-snap nativo, indicador com barra ativa de 20 px e pontos de 6 px, sem lightbox), `LiteYouTube` (miniatura `i.ytimg.com`, iframe `youtube-nocookie` só depois do toque), ícones de destaque, links do Maps com lat/lng. Cada estilo passa só as classes.
- **Skins:** `styles/cracha/modules` (Tailwind: blocos opacos navy, Phosphor bold, títulos 18/600) e `styles/cartao/modules` (CSS module: blocos #EEF4FC, Phosphor light, títulos 22/500).
- **Comportamento:** featured em grid de 2 colunas (ícone no topo, rótulo + seta no pé); FAQ com `<details>/<summary>` nativo e chevron que gira; mapa = imagem estática placeholder (`/mock/map-placeholder.svg`) + endereço + "Abrir no Maps" (Google Maps com lat/lng), sem biblioteca.
- **Mocks:** bernardo (Cartão) com os 5; tiago (Crachá) com featured, faq e videos; leonardo sem módulos. As imagens da galeria (`gallery-1..4.jpg`) e o mapa são placeholders gerados, não fotos. Os vídeos usam IDs reais do YouTube só para demonstração.

## Verificação (build de produção, `next start`)
| Item | Resultado |
|---|---|
| Ordem das seções | bernardo: Sobre, Redes, Destaques, Galeria, Perguntas frequentes, Vídeos, Onde estou, Contato. tiago: Sobre, Redes, Destaques, Perguntas frequentes, Vídeos, Contato. leonardo: Redes, Contato (nenhum módulo) |
| Scroll horizontal da página | 375/375 em bernardo, tiago e leonardo; 1425 = 1440 − 15 de barra de rolagem. Os trilhos rolam por dentro (ex.: galeria 1175 px de conteúdo em 351 visíveis) |
| Indicador | ao rolar a galeria, o ponto ativo passa para o 2º (20 px) e os outros ficam em 6 px |
| Vídeo | antes do toque: 0 requisições a `youtube-nocookie`/`youtube.com/embed` e 0 a `i.ytimg.com` (as miniaturas são `loading="lazy"`). Depois do toque: 1 requisição, `youtube-nocookie.com/embed/<id>?autoplay=1...`, iframe presente |
| JS por estilo (gzip, antes → depois) | Crachá 260 → 269 KB; Cartão 207 → 216 KB. O Cartão continua sem a cena do crachá e sem QR (+9 KB em cada, do código dos módulos) |
| Contraste (WCAG) | Cartão: texto sobre bloco a 70% 6,4:1, navy 16,1:1, chevron 5,4:1, legenda de vídeo 6,7:1. Crachá: ice sobre bloco 13,2:1, resposta do FAQ 9,8:1, seta 7,1:1. Pontos inativos do carrossel (não-texto) ficam abaixo de 3:1 (~2,3:1 no Cartão, 4,5:1 no Crachá); o estado ativo também se distingue pela forma (barra longa) |
| Lint (`eslint src`) | 1 erro, anterior: `shared/profile-footer.tsx` (`<a href="/division-tag">`) |

## Capturas (`docs/audit/`)
`perfil-{bernardo,tiago}-{375,1440}-modulos.png`, `perfil-leonardo-375-modulos.png`, `bernardo-375-galeria-rolada.png`, `tiago-375-video-tocado.png`, `perfil-bernardo-375-cartao-v3.png`, `troca-tela-375-cartao-v3.png`, `desktop-folha-coluna-a.png`, `desktop-folha-larga-b.png`.
