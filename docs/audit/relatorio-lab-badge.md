# Protótipo do crachá interativo (`/lab/badge`)

Rota isolada, `noindex`. O perfil (`/[username]`), o layout raiz e o `globals.css` não foram alterados. Fora de `src/app/lab/badge/`, só mudaram `package.json` e `package-lock.json` (dependências `motion@15.0.2` e `@phosphor-icons/react@2.1.10`).

## Arquivos

| Arquivo | Papel |
|---|---|
| `src/app/lab/badge/page.tsx` | Rota (server). Lê o mock `tiago` e o `visitorUrl`, aplica a fonte, fundo e notas do lab. |
| `src/app/lab/badge/badge-scene.tsx` | Cena (client): cordão, mosquetão, crachá, física e flip. |
| `src/app/lab/badge/badge.module.css` | Estilos e tokens locais da rota. |
| `src/app/lab/badge/fonts.ts` + `fonts/` | General Sans 400/500/600 via `next/font/local` (woff2 oficiais da Fontshare + `LICENSE-GeneralSans.txt`, ITF Free Font License, que permite self-hosting). |

## Como funciona

**Cena.** Fundo `#174EBC → #0A1730 (40%) → #05080F`, fixo na viewport. O cordão é SVG `#0A1730` com "DIVISION" repetido (branco 60%) via `<pattern>`, com ponteira metálica, e entra pelo topo da viewport. Mosquetão em SVG com gradiente metálico.

**Crachá.** 280 px no mobile (ou 72vw) e 300 px no desktop, proporção 0,68, raio 20. O furo é um recorte real (`mask-composite: exclude`): a barra do mosquetão aparece através dele e o fundo também.
- **Frente:** gradiente `#194184 → #174EBC`, monograma "D" a 12% em padrão rotacionado, foto 96 px, nome 28/600, cargo e empresa 15/400 a 75%, wordmark "Division Tag" no rodapé.
- **Verso:** `QRCodeSVG` do `qrcode.react` (o mesmo gerador do perfil) em quadro branco raio 16, legenda "Aponte a câmera para salvar meu contato".
- **Reflexo:** faixa especular numa camada própria que desliza com a rotação e varre a face durante o flip.

**Física** (`motion/react`).
- **Ângulo:** um único `MotionValue` com pivô no topo do grupo (mosquetão + crachá).
- **Entrada:** impulso de 140°/s numa mola subamortecida (stiffness 120, damping 7, ζ ≈ 0,32). Começa 250 ms após o mount para não perder os primeiros frames na hidratação.
- **Arraste:** `θ = θ₀ − atan(dx / L)`, com L = distância do pivô ao ponto agarrado, limitado a ±38°. Ao soltar, a mesma mola herda a velocidade do dedo. `touch-action: pan-y` no crachá; `pointercancel` (quando o navegador assume o scroll vertical) também solta.
- **Toque:** movimento abaixo de 6 px conta como toque e faz o flip. O botão de QR (Phosphor `QrCode`) faz o mesmo; no verso, `ArrowCounterClockwise` volta. O foco passa para o botão da outra face, porque a face escondida fica `inert`.
- **Scroll:** `useVelocity(scrollY) × 0,004`, limitado a ±7°, numa mola (stiffness 90, damping 9) somada ao ângulo.
- **Dica:** "Toque no crachá para ver o QR" só muda de opacidade (o espaço fica reservado) e some no primeiro flip.
- **`prefers-reduced-motion`:** sem swing de entrada nem oscilação de scroll. Ao soltar o arraste, a mola é criticamente amortecida. O flip vira cross-fade de 200 ms, com o verso sem `rotateY`.

## Verificação

Medido com o build de produção (`next start`), Chrome, via Playwright e CDP.

| Item | Resultado |
|---|---|
| Swing de entrada | pico **8,4°** a 100–117 ms; abaixo de 0,25° a partir de **~1,08 s** (amostragem por frame) |
| Arraste +120 px | −20,3°; volta com ~2 oscilações e assenta em ~1,2 s; não dispara flip |
| Toque | vira e desvira; foco passa entre os botões das faces |
| `touch-action` | `pan-y` |
| **CLS** | **0** (PerformanceObserver `layout-shift`, carregamento + interações) |
| Reduced motion | rotação 0 na entrada e no scroll; flip por opacidade, `transform` do flipper `none` |
| **Arraste, CPU 1×** | 223 frames, mediana 16,7 ms, p95 16,7, máx 16,8, nenhum acima de 20 ms |
| **Arraste, CPU 4× (CDP throttling)** | 219 frames, mediana 16,7, p95 16,8, máx 16,8, nenhum acima de 20 ms |
| Trace (categorias do Performance panel) durante o arraste | **0 Layout**, 0 long tasks, ~130 recálculos de estilo (o Motion escreve `transform` por frame), ~90 Paint |

Sobre o "Performance panel": a medição foi feita com `Tracing` via CDP (`devtools.timeline`), a mesma fonte de dados do painel, mais contagem de intervalos de `requestAnimationFrame`. Não abri o painel manualmente. Os ~90 Paint restantes caíram de ~200 depois de dar camada própria (`will-change`) ao reflexo e ao cordão. Não investiguei os restantes, porque os frames já ficam em 16,7 ms mesmo com 4× de throttling.

A oscilação de scroll foi confirmada, mas é pequena no teste automatizado (0,65° com um único `wheel` de 900 px). Com scroll contínuo de trackpad ou dedo a velocidade é sustentada e a inclinação fica maior; o ganho é ajustável em `SCROLL_GAIN`.

## Peso de JS

Build de produção, chunks referenciados no HTML de cada rota, gzip nível 9:

| Rota | Total de JS |
|---|---|
| `/lab/badge` | 239,1 KB gz (776,9 KB) |
| `/tiago` (perfil) | 193,5 KB gz (650,6 KB) |
| `/division-tag` | 184,6 KB gz (620,5 KB) |

**Adicionado pela rota (chunks que só ela carrega): 57,9 KB gz (164,4 KB)**
- 51,8 KB gz: Motion + cena + ícones Phosphor.
- 6,1 KB gz: `qrcode.react`. Não é reaproveitado do chunk do perfil, porque o bundler o empacotou junto com a cena.

Usei `LazyMotion` + `m` com `domAnimation` em vez de `motion.*`, o que economizou 8 KB gz (era 65,9 KB). Nenhuma dependência nova entra nas outras rotas.

## Capturas (`docs/audit/`)
- `lab-badge-375-frente.png` (DPR 2)
- `lab-badge-375-verso.png` (DPR 2)
- `lab-badge-1440.png`
- `lab-badge-swing-flip.mp4` (7,8 s, 376 px de largura): entrada → arraste → soltar → flip → flip de volta
- `lab-badge-swing-flip.gif`: mesmo trecho, 300 px, 20 fps, 3,5 MB

O vídeo foi gravado com o screencast do Chrome (CDP) e montado com o `ffmpeg` do sistema, porque a gravação nativa do Playwright pediria baixar outro binário.

## Limitações e notas
- **Lint:** o único erro de `eslint src` é o que já existia em `profile-footer.tsx` (`<a href="/division-tag">`). A rota nova não tem erros nem avisos.
- **Inclinação no eixo X:** o crachá não inclina para frente ou para trás conforme o arraste vertical; o arraste é só horizontal, como pedido.
- **Cordão:** acompanha 12% da rotação a partir do topo. Não é uma simulação de corda.
- **Toque em dispositivos reais:** não testei em hardware. Os testes foram com mouse emulado; o caminho de toque usa os mesmos Pointer Events, mais `touch-action: pan-y`.
- **Fonte:** General Sans só existe nesta rota; o resto do app continua com Bricolage e Inter.
