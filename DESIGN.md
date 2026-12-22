# Bippo — Design System

Versão 0.3 (em teste). Vale para web e app. Nome do produto provisório (constante `PRODUCT_NAME`, anteriormente "Division Tag"); marca própria, separada da Division Development.

## Princípio

Interface neutra, cor da empresa. A estrutura usa neutros e o verde ácido do produto; o perfil público tem um slot de marca (`brand`) que recebe a cor da empresa do usuário. Padrão do slot: `#C4F24A`. Nada além do slot muda entre empresas.

No perfil público, `brand` pinta apenas a capa sem foto (gradiente) e o botão principal ("Salvar contato"). No app e no restante da interface, o botão principal usa `primary`.

Texto sobre `brand` é calculado por contraste: branco ou `primary`, o que atingir no mínimo 4,5:1.

## Cores

| Token | Valor | Uso |
|---|---|---|
| `bg` | `#FFFFFF` | Fundo |
| `surface` | `#F4F5F1` | Cards neutros, botão secundário |
| `surface-tint` | `#F1FCD6` | Destaque leve, círculo de ícone, fallback de avatar |
| `accent` | `#C4F24A` | Cor do produto. Somente preenchimento: estado selecionado, aba ativa, destaques |
| `accent-deep` | `#9BCB1F` | Fim do gradiente, pressed |
| `accent-text` | `#3F6212` | Links e ícones ativos sobre fundo claro |
| `primary` | `#121411` | CTA principal, texto principal, tab bar, texto sobre `accent` |
| `brand` | `#C4F24A` (padrão) | Slot da cor da empresa no perfil público |
| `brand-tint` / `brand-text` | derivados | Tile de ícone e ícone de destaque no perfil público. Sem `brandColor` valem `surface-tint` e `accent-text` da paleta |

No perfil público, `brand-tint` e `brand-text` derivam da cor da empresa e substituem `surface-tint` e `accent-text` nos tiles de ícone. `brand-tint` é a cor da empresa a 10% sobre branco (mistura em oklab); `brand-text` é a própria cor da empresa se tiver 3:1 sobre o tint; senão ela é misturada com `primary` em passos de 10% até chegar a 3:1 (os dois são calculados em `brandVars`, `src/lib/brand.ts`, e chegam ao CSS como hex, sem `color-mix` no navegador).
| `text-2` | `#585F52` | Texto secundário |
| `text-3` | `#9AA092` | Placeholder e desabilitado. Nunca em texto de leitura |
| `border` | `#E4E7DF` | Inputs, divisores, desabilitado |
| `success` | `#3F6212` | Somente estado (mesmo valor do `accent-text`) |
| `danger` | `#D93B3B` | Somente estado |

### Paletas em teste

A tabela acima é a paleta `acido` (padrão). A paleta `azul` usa os mesmos tokens com outros valores. A troca é feita por `data-palette` no `<html>`; novas paletas entram como um bloco a mais no `globals.css`.

| Token | `acido` | `azul` |
|---|---|---|
| `surface` | `#F4F5F1` | `#F3F6FB` |
| `surface-tint` | `#F1FCD6` | `#DDE8F9` |
| `accent` | `#C4F24A` | `#174EBC` |
| `accent-deep` | `#9BCB1F` | `#194184` |
| `accent-text` | `#3F6212` | `#174EBC` |
| `on-accent` | `#121411` | `#FFFFFF` |
| `accent-on-dark` | `#C4F24A` | `#9ECCFA` |
| `primary` | `#121411` | `#0A1730` |
| `text-2` | `#585F52` | `#5A6478` |
| `text-3` | `#9AA092` | `#98A1B2` |
| `border` | `#E4E7DF` | `#E4E9F2` |
| `success` | `#3F6212` | `#1F9D55` |

`brand` padrão = `accent` da paleta ativa. A cor da empresa (`brandColor`) continua sobrescrevendo `brand` em qualquer paleta.

Regras:
- `accent` nunca é usado como cor de texto ou ícone sobre fundo claro (contraste insuficiente). Para isso existe `accent-text`.
- Sobre fundo escuro (`primary`: toast, tab bar, cartão físico), ícones e destaques usam `accent-on-dark`.
- Texto sobre `accent` usa sempre o token `on-accent` (na paleta `acido`, `primary`; nunca branco).
- Vermelho só para estado, nunca decoração.
- Para não remeter à Wise: o verde é amarelado (`#C4F24A`, não verde-claro) e a tinta é quase preto neutro, não verde-escuro.
- O verde do produto deve se manter distante do verde do WhatsApp (`#25D366`), que aparece como ação no perfil.

## Perfil público

Referência: perfil do Blinq. Estrutura do topo, de cima para baixo:

- **Capa**: 160 de altura, raio 32 no topo, sempre em gradiente (`brand-mesh`, preset mesh ou preset linear; ver Gradiente); a foto do usuário aparece só no avatar quadrado, nunca na capa. Compartilhar e QR são `IconButton` sobrepostos no canto superior direito. Em teste (`NEXT_PUBLIC_PALETTE_SWITCHER=true`), o seletor de paleta entra no mesmo grupo, antes de compartilhar (ordem: paleta, compartilhar, QR; gap 8): `IconButton` de 44 em `surface`, tátil, ícone `Palette` de 24, sem pílula nem nome da paleta; `aria-label` e `title` "Trocar paleta, atual: {paleta}". Some com o QR inline aberto e no Modo Evento. Não há header com nome.
- **Foto**: quadrado de **128** no mobile e **144** no `lg`, raio 24 (`card`) e borda de 4 na cor `bg`, alinhado à esquerda (margem de tela, 20; 24 no `lg`), com o centro na borda inferior da capa (metade sobre ela). Sem foto, iniciais em `brand-text` sobre `brand-tint`. Tamanho em variável CSS (`--avatar-size`), sem cálculo proporcional.
- **Identidade**, à esquerda: nome em Display (até duas linhas); cargo e empresa em corpo `text-2`, um por linha, só texto (sem ícone).
- **Logo da empresa**: placa na capa, à direita, com o centro alinhado ao do avatar; margem direita 20 (24 no `lg`). Placa da marca: fundo `brand` (ou `bg` quando `companyLogoBackground = light`), borda 4 em `bg`, raio `chip`, sem sombra. Tamanho fixo em variáveis CSS (`--logo-h`, `--logo-w`): **88×152** no mobile e **96×168** no `lg` (altura × largura), padding **12 vertical e 16 horizontal**; o logo se ajusta com `object-contain` (área útil 112×56 no mobile, 128×64 no `lg`). Logo branco funciona no fundo `brand`; logo escuro em marca escura usa `light`. O app deve mostrar a prévia da placa no upload e recomendar a versão horizontal; logo empilhado com texto fica pequeno nesse formato. Sem logo, não renderiza. Empresa abaixo do nome só em texto. Não é clicável.
- **Contatos em lista** (WhatsApp, Telefone, Email, Localização): cada linha tem um quadrado de 40 (raio 12, fundo `surface-tint`, ícone `accent-text`) e o valor em Valor (18/24, 500, `primary`), truncado com reticências. A linha inteira é o link.
- **CTAs** abaixo da lista: "Salvar contato" (`brand`) e "Trocar contato" (secundário).
- Desktop: a mesma estrutura na coluna de 440, com o painel do QR ao lado.
- QR inline (mobile, abaixo de `lg`): o botão de QR da capa alterna o QR no topo, e o ícone vira X (`aria-expanded`, `aria-controls`). Padrão: perfil recua para cartão com margem de tela, QR no topo sobre `surface`. Aberto: fundo da página `surface`; QR de 200 em `bg`, `tile`, `card-tactile`, centralizado a **56 do topo + safe-area**, **16** entre o QR e a legenda "Aponte a câmera para salvar o contato" (texto secundário) e **32** entre a legenda e o cartão; o perfil inteiro vira um cartão (margem de 20, `bg`, `hero`, `card-tactile`, `overflow-hidden`, capa com cantos superiores arredondados). Fecha com o botão, toque no QR ou Esc; ao alternar rola ao topo (instantâneo), ao abrir leva o foco ao bloco do QR e ao fechar devolve o foco ao botão. O seletor de paleta (só em teste) se esconde enquanto o QR está aberto. A barra flutuante continua visível. No `lg` vale o painel lateral e o botão some. O botão de compartilhar da capa sempre abre o sheet de compartilhar (ver "Sheet de compartilhar").
- Animação do QR: **View Transitions**, não transition de layout. Os dois estados são layouts estáticos; `document.startViewTransition` envolve `flushSync(setQrOpen)` (sem suporte ou com `prefers-reduced-motion`, troca direto). Duração **450ms**, curva **`cubic-bezier(0.32, 0.72, 0, 1)`** nos grupos do cartão e do QR. Proibido animar `margin`, `border-radius`, `grid-template-rows`, sombra ou fundo para esse efeito. Regras de performance (medidas no Chromium com CPU 4x: antes, cada abertura tinha um frame longo de 80–100 ms; depois, nenhum acima de 50 ms):
  - **Nada calculado no toque.** O módulo do QR é baixado em ociosidade e o `QrCode` fica montado desde então, com a matriz em cache por endereço (`buildQr`), fora do fluxo e invisível (`invisible absolute h-0`, não `display: none`: o layout do SVG já existe). Os módulos são um único `<path>` (ver "QR Code"). `QrCode` é `memo`: o commit dentro da transição só troca classes.
  - **O QR entra só pela View Transition**: `::view-transition-new/old(profile-qr)` com fade + scale de 0.96 para 1 (e o inverso), **350ms**. Sem animação por ponto.
  - **Nomes só durante a transição**: `view-transition-name` (`profile-card`, `profile-qr`, `profile-bg`, `floating-actions`) é posto em estilo inline nos elementos `[data-vt-name]` antes de `startViewTransition` e tirado no `finished` (`nameForTransition`, em `profile-shell.tsx`). Fora da transição nenhum elemento ganha stacking context ou camada por isso. Estilo inline nos elementos, não atributo no `<html>`: um atributo no root invalidaria o estilo da página inteira.
  - **Fotos pequenas**: o `root` fica sem nome (`view-transition-name: none`, e animação `none` nos pseudo do root), então não existe foto da página inteira. O cartão é recortado à altura da tela durante a transição (`max-height: 100lvh; overflow: clip` inline): a foto do cartão tem o tamanho da tela, não o do perfil inteiro. As imagens do cartão ficam com `height: 100%`, `object-fit: none` e `object-position: top`, para não distorcer.
  - **Fundo**: o `surface` do QR aberto é uma camada fixa (`fixed inset-0 -z-10`, dentro do container `isolate` do perfil) que existe **nos dois estados** (transparente com o QR fechado). Na transição ela é o grupo `profile-bg`, **sem fade** (`animation: none` nos pseudo old/new): na abertura o `surface` já está atrás do cartão no primeiro frame e no fechamento fica até o último. A foto do cartão fechado cobre a tela inteira, então a troca não aparece, e a área que o cartão descobre ao se mover é sempre `surface`, nunca o branco do fundo. O container do perfil não troca de cor.
  - **Ordem dos grupos**: um nome que só existe no estado novo entra no **topo** da pilha da View Transition, por cima de todos os outros grupos. Por isso a camada de fundo não pode nascer só no estado aberto: foi a causa do "quadro branco" (um véu `surface` sobre o cartão e o QR nos frames intermediários, com o branco do fundo aparecendo nas bordas). Todo grupo que precisa ficar atrás deve existir nos dois estados.
  - **Validação**: frames congelados (`document.getAnimations()` → `pause()` + `currentTime` em 0, 30, 60, 120, 250 e 450ms), abrindo e fechando, no topo e com a página rolada até o meio. Nenhum frame tem área branca que não exista no estado inicial nem no final. No WebKit do Playwright os frames congelados não são fiéis (ele pinta os elementos capturados por baixo dos pseudo); o diagnóstico vale no Chromium.
  - Se ainda engasgar no iOS: trocar a View Transition por FLIP com `transform` e `opacity` no wrapper do cartão e no QR (`will-change: transform` só durante a animação), mesma duração e curva.

## Entrada do mascote

Só no perfil público (`/[username]`; o Modo Evento fica de fora). Um overlay `bg` cobre a viewport, acima de tudo (`z-100`, acima da barra flutuante, dos sheets e do toast), com o mascote (128) no centro. O overlay é renderizado pelo `ProfileShell` (prop `intro`), fora do `<main>`: o `view-transition-name` do `<main>` cria um stacking context que prenderia o overlay abaixo da barra flutuante e, no fim, o mascote voa até o slot do Bippo no canto superior esquerdo da capa (32, link "Feito com Bippo", sozinho à esquerda). Total de **2000 ms**:

| Tempo | O que acontece |
|---|---|
| 0–300 ms | Entrada no centro (128): scale 0,6 → 1 e opacity 0 → 1 (CSS, roda na primeira pintura). |
| 300–1300 ms | Dois "bips", em 300 e 800 ms. Cada um: tremor do mascote (translateX ±2 px e rotate ±3°, 4 oscilações em 120 ms, volta ao neutro), seis arcos de vibração (3 acima e 3 abaixo; ver abaixo), e o "bip" do pacote (arcos NFC pulsando). |
| 1300–1500 ms | Pausa, mascote parado. |
| 1500–2000 ms | Voo FLIP até o slot (`cubic-bezier(0.32, 0.72, 0, 1)`), com o fade do overlay em paralelo. No último quadro o mascote do overlay some e o do slot aparece, sem salto. |

- Gradiente de fundo (exceção em teste, ver "Gradiente"): dois `radial-gradient` elípticos ancorados em `0% 100%` (canto inferior esquerdo da viewport), na cor do corpo do mascote (`MASCOT_BODY`, `#E8743B`, em `src/lib/intro.ts`; não segue a paleta). Núcleo 75% x 55% da tela (55% de opacidade no canto até transparente) e halo 110% x 80% (18% até transparente). O centro fica livre: junto do mascote o gradiente não passa de ~6% e o texto fica sobre quase branco (contraste acima de 12:1). Só CSS (`[data-intro-glow]`), sem blur, canvas ou imagem. É filho da camada `bg` do overlay: entra com o mascote (0–300 ms, opacity 0 → 1) e sai junto com o fade do overlay (1500–2000 ms), sem timeline própria. Com a entrada pulada ou `prefers-reduced-motion`, o overlay não aparece e o gradiente também não.
- Texto, centralizado 20 abaixo do mascote, em Seção (20/26, 600), cor `color-mix(in oklab, var(--color-primary) 85%, var(--color-bg))` (acompanha a paleta; utilitário `intro-text-color`), `max-width` de 280 px e `text-wrap: balance` (pode ocupar duas linhas). Uma frase sorteada entre as seis de `INTRO_PHRASES` (`src/lib/intro.ts`; `{nome}` = primeiro nome do perfil):
  1. "Conectando você a {nome}"
  2. "{nome} quer se conectar com você"
  3. "Uma nova conexão começa aqui"
  4. "Toda boa conexão começa com um Bippo"
  5. "Bip! Prazer, {nome}"
  6. "Abrindo o cartão de {nome}"

  Todas vêm empilhadas no HTML do servidor, escondidas; o script do `<head>` sorteia o número a cada carregamento e grava em `html[data-intro-phrase="N"]`, e o CSS mostra só a correspondente (nada de sorteio no React: sem mismatch de hidratação e sem repetição por cache). Aparece em 300 ms (com o primeiro bip) com fade e 4 px de subida em 200 ms (CSS, sem esperar a hidratação) e some com o fade do overlay (1500–2000 ms), sem acompanhar o voo; quando a entrada é pulada, some junto com o overlay. É decorativo (o overlay inteiro é `aria-hidden`). Não existe no Modo Evento. Em 360 px as frases 2, 3 e 4 ocupam duas linhas (balanceadas) e as frases 1, 5 e 6, uma.
- Arcos de vibração: SVG próprio do overlay, fora do pacote do mascote. Três arcos acima (∩, pontas curvadas para baixo) e três abaixo (∪, espelhados), stroke 3, linecap round, na cor `color-mix(in oklab, var(--color-primary) 45%, var(--color-bg))` (utilitário `intro-arc-color`). O mais próximo tem 1,2x a largura do mascote (154 px), o do meio 1,5x e o mais distante 1,8x (230 px), 12 px entre eles na vertical. O grupo de cima fica 12 acima do mascote; o de baixo fica **abaixo do texto** (12 abaixo dele), porque o texto precisa ficar a 20 do mascote; entre o mascote e o texto os arcos o afastariam. Em cada bip (300 e 800 ms) aparecem de dentro para fora, com 60 ms entre eles, afastam-se 8 px do mascote e somem em 400 ms (fade para 0). Os de baixo e o texto não acompanham o voo: somem com o fade do overlay.
- Barra flutuante e demais elementos fixos do perfil (toast, seletor de paleta de teste; marcados com `data-intro-hide`) ficam com `opacity: 0`, `visibility: hidden` e `inert` enquanto `html[data-intro="run"]`. No fim natural da entrada aparecem com fade de 200 ms (`html[data-intro-fade]`, junto com o fim do fade do overlay); ao pular (pointerdown, scroll, tecla), na hora. Sem hidratação, o CSS os devolve após 4 s.
- Só `transform` e `opacity`.
- O overlay vem no HTML do servidor e a página renderiza por baixo desde o início (sem atrasar o LCP). Um script no `<head>` (`src/lib/intro.ts`) marca `html[data-intro]` antes da primeira pintura: `skip` se já rodou nesta sessão (`sessionStorage`) ou com `prefers-reduced-motion`; `run` caso contrário. Sem JS, o overlay fica escondido; se a hidratação não chegar em 4 s, o CSS devolve a página.
- Pointerdown, scroll ou tecla pulam a entrada: o mascote vai direto ao estado final.
- Em desenvolvimento, `?intro=1` ignora o `sessionStorage` e roda sempre, e `?intro=1&phrase=N` (1 a 6) força a frase N; em produção esses parâmetros não fazem nada.

## QR Code

Componente `QrCode` (`components/profile/qr-code.tsx`), geometria em `src/lib/qr.ts`. A lib `qrcode` só gera a matriz (`QRCode.create`, correção de erro **H**); o SVG é desenhado no componente.

- **Módulos**: círculos de raio 42% da célula, em `primary`, todos num **único `<path>`** (`buildQr` devolve o `d`; cada módulo é um subpath com dois arcos de meia volta). Um nó para pintar e rasterizar em vez de ~1000 `<circle>`; os olhos e o tile do centro continuam elementos à parte. Visual idêntico ao dos `<circle>` (diferença só de anti-aliasing na borda).
- **Olhos** (3 finders): os módulos das áreas 7x7 não são desenhados. No lugar, contorno quadrado arredondado (6 células, traço de 1 célula, **rx de 1,5 célula**) em `primary` e miolo de 3x3 células com rx de 1,1 célula. Validado em ZXing; conferir na câmera de celular. OpenCV não é critério (não é o detector das câmeras de celular). Se o ZXing falhar, reduzir o rx do contorno para 1.
- **Miolo dos olhos**: `brand` quando o contraste com branco é de pelo menos 3:1, senão `primary` (`qrEyeColor` em `src/lib/brand.ts`, mesmo cálculo de contraste do texto sobre brand). Token `--color-qr-eye`: por paleta em `--pal-qr-eye` (acido: primary; azul: brand) e por perfil em `brandVars`. `npm run check:brand` confere (ex.: #FFD400 → primary, #000000 → brand).
- **Centro**: área livre de 22% do lado (sem módulos, mesma paridade do QR para ficar centrada) com tile `bg` e `rounded-tile`. Conteúdo: logo da empresa; sem logo, avatar recortado em `rounded-tile`; sem nenhum dos dois, tile vazio. Nunca passa de 25% da área (`buildQr` lança erro, `check:brand` testa).
- **Quiet zone**: 2 células brancas ao redor, dentro do box (o `size` é o box inteiro, 232 no inline e 280 no painel `lg`).
- **Sem animação própria.** No QR inline ele entra pela View Transition (ver "QR inline"); o QR do painel `lg` e o do sheet não animam. A entrada ponto a ponto (centro para fora) foi tirada: centenas de círculos animados junto com a transição travavam o Safari.
- **Validação**: decodificado com ZXing (motor da família Android) nos 8 casos: acido e azul com logo, avatar e vazio, mais brandColor #FFD400 e #000000, também depois da troca para `<path>` único. O `QRCodeDetector` do OpenCV não lê nenhum dos 8, nem com os `<circle>` antigos: não reconhece módulos redondos e não é o detector das câmeras de celular. Falta conferir na câmera nativa do iPhone e do Android. Capturas em `docs/audit/qr-code-*.png`.

## Modo Evento

Protótipo (dados mock, sem backend): `/evento/[slug]?p=<username>`. Quem escaneia a tag de uma pessoa da equipe vê o perfil dela e navega pelos perfis do resto da equipe num carrossel. Mock em `src/lib/mock-event.ts` (`expo-x`: evento "Expo X", empresa "Division", 5 pessoas, tipo `UserProfile`). A pessoa de `?p=` abre primeiro; as demais seguem a ordem do mock. Componente: `components/event/event-view.tsx`; os cartões usam `ProfileSections` (compartilhado com a página do perfil; ordem em "Ordem das seções e Sobre") só com `EVENT_CARD_SECTIONS`.

- **Card compacto**: cada cartão mostra só `EVENT_CARD_SECTIONS` (`src/lib/profile-sections.ts`): identidade, sobre, contatos e links. Destaques, galeria, vídeos, FAQ e mapa ficam de fora (o perfil comum mostra todas). No fim do card, a 16 do último bloco, botão terciário "Ver perfil completo" (texto `primary` 600, 14/20, ícone `ArrowUpRight` 20, 40 de altura de toque) que abre `/{username}` na mesma aba (`next/link`). Os cards ficam com alturas próximas (930 a 1035 no 390 no mock; a variação vem do tamanho do Sobre e do número de contatos).
- **Fundo** `surface`. **Topo** (safe-area no topo; alinhado à esquerda com o card, 24 no mobile e a borda do card de 440 no lg):
  - **Cabeçalho**: botão inteiro (`aria-label="Ver equipe"`, `aria-haspopup="dialog"`), sem tile. Linha 1: "Equipe {empresa}" (Seção 20/26 600) + `CaretDown` 20 em `text-2`, alinhado ao texto, que indica a lista da equipe. Linha 2: "{evento} · N de total" (Secundário 14/20, `text-2`), que acompanha o card ativo. Começa na borda esquerda dos cards. Abre um `BottomSheet` "Equipe {empresa}" com a lista da equipe no padrão do grupo de Links (`Card` + `LinkRow` em modo botão): `IconTile` com o avatar (ou iniciais), nome, cargo e check preenchido (`accent-text`) na pessoa ativa (`aria-current`). Tocar numa linha fecha o sheet e rola até o card.
  - **Segmentos** (estilo Stories): um por pessoa, `flex-1`, gap 4, botão de **6** de altura (`rounded-full`) sem margem nem padding; a **área de toque de 24** vem do pseudo-elemento invisível `.touch-target-24` (`globals.css`, centrado, precisa de `relative`), que não alcança o vizinho (gap de 4, só estende na vertical) nem o cabeçalho, `aria-label="Ir para {nome}"`, `aria-current` no ativo. Três estados, iguais nas duas paletas: **ativo** em `qr-eye` (= `brand` se tiver 3:1 com branco, senão `primary`; mesma regra do miolo do QR); **já visto** (antes do ativo) em `color-mix(in oklab, var(--color-primary) 35%, transparent)`; **inativo** (depois do ativo) em `color-mix(in oklab, var(--color-primary) 14%, transparent)`. A cor anima em 200ms (`transition-colors`), sem animação com reduced motion. Espaço: `mt-4` (16) do cabeçalho e `mb-5` (20) até o carrossel, direto no grid, sem valores arbitrários.
  - O chip de contexto e a fileira de avatares foram removidos, e o seletor de paleta (só em teste) se esconde no Modo Evento (`data-event` no `<html>`); a paleta ainda vale por `?palette=`.
- **Carrossel (< lg)**: `scroll-snap` nativo (`snap-x snap-mandatory`, cards `snap-center`), sem lib. Padding lateral de 24, gap de 12 e card com a largura do conteúdo (`w-full`), ou seja, tela - 48: aparecem 12 do card vizinho de cada lado. Cada card é o perfil no estado de cartão do QR inline: `rounded-hero`, `card-tactile`, `bg`, `overflow-hidden`, capa com cantos superiores arredondados e conteúdo alinhado em 20. A capa não tem botões de compartilhar/QR.
- **Vizinhos**: scale 0,96 e opacity 0,7, guiados pelo scroll (`animation-timeline: view(inline)`, keyframes `event-slide-focus`: 0,96/0,7 nas pontas e 1/1 no centro), só com `@supports` e `prefers-reduced-motion: no-preference`. Sem suporte, sem efeito.
- **Sincronia**: `IntersectionObserver` (threshold 0,6) mais um listener de scroll em rAF escolhem o card mais próximo do centro do carrossel (no lg vários cards passam de 60%, então o IO sozinho não basta). Teclas e botões usam um ref com o destino mais recente, para repetições rápidas não lerem estado velho.
- **Barra flutuante** (coluna de 440, centralizada; o perfil comum mantém 2/3 + 1/3): os dois botões são `flex-1`, meio a meio, fonte 16, uma linha sempre. Esquerda `brand`: **"Salvar {primeiro nome}"** da pessoa ativa, com `truncate` (a largura não muda). Direita `light`: ícone `UsersThree` (20) + **"Salvar equipe"** + badge com a contagem (`rounded-chip`, `surface-tint`, Legenda 12/16 500), sem quebra de linha. Abaixo de 480 de tela some o "Salvar" e ficam "Equipe" + badge (em 360 cabe, com folga de poucos px). Salvar equipe gera um único `.vcf` com um `BEGIN:VCARD…END:VCARD` por pessoa (`saveContacts` em `profile/actions.ts`) e mostra toast "Equipe salva (5)"; o `aria-label` do botão segue sendo "Salvar equipe (5)".
- **Web (lg+)**: cards de 440 centralizados (`.event-scroller` com padding de `50% - 220`), vizinhos inteiros ao lado, com **gap de 80** (`gap-gutter`, token `--spacing-gutter`) entre eles (no mobile é 12). Setas anterior/próximo são `IconButton` posicionados em relação ao contêiner `relative` do carrossel: a 16 da borda do card ativo, por fora, centralizados na capa (`top` 58 = centro dos 160 da capa). Os 80 de gap deixam 16 + 44 + 20, então nenhuma seta cobre um card. Sem destino (primeiro e último card) a seta não é renderizada (nada de `disabled`). Setas do teclado também navegam.
- **Acessibilidade**: carrossel `role="region"`, `aria-roledescription="carrossel"`, `aria-label="Equipe {empresa}"` (hoje "Equipe Division Development"), `tabIndex=0`; setas esquerda/direita navegam com o foco nele. Cada card `role="group"`, `aria-roledescription="slide"`, `aria-label="N de {total}: Nome"`. Com `prefers-reduced-motion`, sem scale e sem scroll suave (`behavior: "auto"`).
- **Validação** (porta 3000 com `dev:clean`, iframes de 360, 390 e 1280, acido e azul): `?p=` abre a pessoa escaneada primeiro; troca por segmento, seta, tecla e sheet da equipe, com a posição "N de 5" acompanhando; cabeçalho, segmentos e card com a mesma borda esquerda (e a mesma direita); espaços de 16 e 20 medidos; barra de ações em uma linha nos três tamanhos; setas do lg fora dos cards. Capturas em `docs/audit/evento-*`. Segmentos validados em 390 (barra de 6, 16 e 20 medidos, área de toque de ±9 sem alcançar vizinho nem cabeçalho), acido e azul, nos cards 1, 3 e 5 (visto, ativo e inativo se distinguem sobre `surface`). Swipe de toque real não foi testado (só scroll programático e roda do mouse no desktop).

### Seções do perfil: ordem, títulos e redes sociais

Uma única constante, `PROFILE_SECTIONS` em `src/lib/profile-sections.ts` (`id` + `title` por seção), define a ordem no perfil comum e nos cartões do Modo Evento (`ProfileSections`, `components/profile/profile-sections.tsx`): **identidade, Sobre, Contato, Redes sociais, Links, Destaques, Galeria, Vídeos, Perguntas frequentes, Localização**. A ordem do array `profile.modules` e o `title` dos módulos nos dados não contam (vale o da constante). Seção sem conteúdo não renderiza, título incluído.

- **Títulos**: toda seção (menos a identidade) tem título no estilo Seção (20/26, 600, -1%), `primary`, **12** acima do conteúdo (`gap-3`).
- **Espaçamento**: **24** entre a identidade e a primeira seção que aparece, **32** entre as seções (`sectionGapClass`, calculado pela seção anterior que de fato aparece, sem espaço duplicado). O rodapé fica 48 abaixo da última.
- **Sobre**: Corpo 16/24 `text-2`, no máximo 3 linhas (`line-clamp-3`). Se passar disso, botão de texto "Ler mais" (`primary` 600, 14/20, a 8 do texto, `aria-expanded`) que expande sem animar a altura e vira "Ler menos"; com até 3 linhas, sem botão.
- **Redes sociais x Links**: `socialNetwork()` em `src/lib/social.ts` classifica cada item de `socialLinks`: rede social (LinkedIn, Instagram, GitHub, X, YouTube, TikTok, Facebook, Behance, Dribbble, WhatsApp) pelo campo `platform` (alias `twitter` = X) ou, sem ele, pelo domínio da URL; qualquer outra URL é link comum (site, portfólio, agenda…). **Redes sociais**: grade `grid-cols-5` com gap 12 na largura do conteúdo (no 390 sem barra de rolagem, cerca de 60 por tile; no card do Modo Evento a largura é a do conteúdo do card). Cada rede é um tile quadrado (`aspect-square`, ocupa a coluna inteira) em `brand-tint` (`surface-tint` sem `brandColor`), `rounded-tile` e `tile-tactile`, com o ícone Phosphor de 28 em `brand-text` (`accent-text` sem `brandColor`): as mesmas cores dos ícones de Contato, Destaques e Links (`IconTile size="social"`, sem duplicar o estilo). Com menos de 5 redes as colunas mantêm o mesmo tamanho (os tiles não esticam); a 6ª rede abre nova linha. Hover com `opacity-80` (como as linhas de Contato) e sombra inset no active, vindos do `group` do link. Cada tile é um link em nova aba com `aria-label="{Rede} de {nome}"`; o tile já passa de 44 de lado, então a área de toque é o próprio tile. **Links**: card com linhas (ícone de globo, título, URL e seta). Sem nenhum item de um tipo, a seção some.
- **Destaques** (`modules/profile-modules.tsx`): um único card (`card-tactile`, `divide-y divide-border`, `px-4`) com uma linha por item: `IconTile` 44 (ícone Phosphor regular) + título Corpo 600 + descrição Secundário `text-2`, que quebra em mais linhas se não couber (sem reticências). Com `url`, a linha é link (seta de link externo); sem `url`, é só informativa.
- **Galeria** (`modules/gallery.tsx`): o mesmo `Carousel` dos Vídeos (`modules/carousel.tsx`: scroll-snap, cada item com 82% da largura, o próximo aparecendo na borda, gap 12 e indicador de pontos), com cards 4:3, raio `card`, `card-tactile`. Imagens remotas (`next/image`) precisam do host em `images.remotePatterns` do `next.config.ts`. O toque abre a imagem num `BottomSheet` (raio `hero` em cima; diálogo centralizado no `lg`) com "N de M", imagem 4:3 e botões anterior/próxima (também as setas do teclado, circulares). Fecha com Esc, toque no scrim ou X. O sheet carrega sob demanda.
- **Vídeos** (`modules/lite-youtube.tsx`, `video-preview.tsx`): carrossel de cards 16:9, raio `card`, `card-tactile`, botão de play circular de 56 em `surface` no centro, duração em chip `primary` no canto inferior direito e título abaixo (Secundário `text-2`). Com `youtubeId`, a miniatura vem de `i.ytimg.com/vi/{id}/hqdefault.jpg` (`next/image`) e o toque a troca pelo iframe `youtube-nocookie`; sem ele (prévia local em `thumb`), o toque só abre o sheet "Prévia de vídeo", sem player.
- **Perguntas frequentes** (`modules/faq.tsx`): um único card, linhas separadas por divisor `border`. Pergunta em Corpo 500 e ícone Phosphor `Plus`/`Minus` (20, `text-2`) à direita, dentro de um `button` com `aria-expanded` e `aria-controls`. Resposta em Secundário `text-2` (`role="region"`). Uma aberta por vez; sem animação (nada a ajustar para `prefers-reduced-motion`).
- **Localização** (`MapModule`): card `card-tactile` com `overflow-hidden` (o raio `card` recorta o mapa) e, no topo, um iframe do Google Maps sem API key (`https://www.google.com/maps?q={endereço}&output=embed`, endereço com `encodeURIComponent`; `mapsEmbedUrl`), altura 200 (240 no `lg`), sem borda, `loading="lazy"`, `referrerPolicy="no-referrer-when-downgrade"` e `title="Mapa de {endereço}"`. Abaixo, endereço com ícone de pin e botão secundário "Abrir no Maps" (busca por coordenadas ou, sem elas, pelo endereço). Se um dia houver CSP, liberar `frame-src https://www.google.com`.
- **Dados de exemplo**: itens com `mock: true` (redes, galeria, vídeos, FAQ e mapa do perfil `bernardo`) são para trocar por dado real. Fotos da galeria do `picsum.photos` com seed fixa (`/seed/bippo-galeria-{n}/1200/900`) e vídeos com IDs do YouTube já usados nos outros perfis.
- **Cartões do Modo Evento** (`EVENT_CARD_SECTIONS`): identidade, Sobre, Contato, Redes sociais e Links.

## Trocar contato e "salvo"

Sheet "Trocar contato" (`components/profile/exchange-sheet.tsx`), usado no perfil e no Modo Evento (botão "Trocar contato" no fim de cada card). Lógica de máscara e validação em `src/lib/exchange.ts`.

- **Campos**, todos com rótulo visível: **Nome** (obrigatório; placeholder "Seu nome"; `autocomplete="name"`, `autocapitalize="words"`), **Empresa (opcional)** ("Onde você trabalha"; `autocomplete="organization"`), **WhatsApp** ("(11) 99999-9999"; `type="tel"`, `inputmode="tel"`, `autocomplete="tel"`, máscara BR; +55 colado é aceito e normalizado, e o envio vai em E.164 `+55…`), **E-mail** (`type="email"`, `inputmode="email"`, `autocomplete="email"`, `autocapitalize="none"`). `enterkeyhint="next"` nos três primeiros e `"send"` no e-mail; Enter avança para o próximo campo.
- **Regra**: nome obrigatório e pelo menos WhatsApp ou e-mail. Sob os dois campos de contato, a dica "Preencha pelo menos um" (Legenda `text-2`), que vira `danger` só no envio se os dois estiverem vazios. Validação no blur e no envio (nunca enquanto digita), erro abaixo do campo em Legenda 12/16 `danger`, com `aria-invalid` e `aria-describedby` (a dica entra no describedby dos dois campos). No envio inválido o foco vai para o primeiro campo com problema.
- **Textos**: título "Trocar contato"; subtítulo "Envie seu contato para {primeiro nome}. Você já tem o contato salvo aqui." (sem gênero nos dados, sempre a forma neutra); botão primary "Enviar para {primeiro nome}"; rodapé "Só {primeiro nome} recebe seus dados." + link "Política de privacidade" (`/privacidade`, placeholder). No Modo Evento, o checkbox "Enviar para toda a equipe (N)", desmarcado, troca o botão para "Enviar para a equipe" e o rodapé para "Só a equipe recebe seus dados." (um envio por pessoa).
- **Teclado e sheet**: teclado aberto = algum campo de texto do formulário com foco (`focusin`/`focusout`, com debounce de 120ms na saída para não piscar ao trocar de campo) **e** o `visualViewport` menor que a janela em mais de **150** (`useVirtualKeyboard`, `src/lib/virtual-keyboard.ts`; teclado físico não conta).
  - **Botão com o teclado aberto**: "Enviar para {primeiro nome}" deixa de ser fixo e fica no fluxo, no fim do formulário, **depois** do texto de privacidade; a área visível fica toda para os campos. Teclado fechado: o botão volta ao rodapé fixo do sheet (`sticky`), com o texto de privacidade abaixo, como antes. É o mesmo botão no DOM nas duas posições.
  - **Sheet**: com o teclado aberto, o sheet ocupa só a área do `visualViewport` (topo e altura, escritos direto no estilo a cada `resize`/`scroll` dele, sem render) e só o corpo rola (alça e título ficam). O scrim continua na tela toda. O campo com foco entra na área visível com `scrollIntoView({ block: "nearest" })` (no `resize` do viewport e ao trocar de campo), com `scroll-margin` de 40 em cima e embaixo dos inputs (rótulo e erro/dica entram junto). Nada empurra o sheet inteiro para cima do teclado.
  - **Navegação**: `enterkeyhint="next"` nos três primeiros campos (Enter foca o próximo) e `"send"` no e-mail (Enter envia, pela validação normal).
  - **Página por trás**: todo `BottomSheet` vai em portal no `body` (z 80; toast em 90, também em portal), trava a rolagem com `position: fixed` + `top: -scrollY` (restaurado ao fechar; `overflow: hidden` não segura o iOS, que rola a página para mostrar o input) e deixa o resto do `body` `inert`. O container do perfil tem `isolation: isolate`.
  - Ao abrir, foco no Nome só com mouse/teclado físico (`hover: hover` e `pointer: fine`); no celular o teclado não abre sozinho.
- **Envio**: uma única requisição para `/api/events` com `recipients: string[]` (um destinatário no perfil; a equipe toda com "Enviar para toda a equipe") e, no Modo Evento, `eventSlug`. A API grava uma linha por destinatário na planilha e só responde sucesso se todas forem gravadas; em qualquer falha nada é considerado enviado e o erro aparece no formulário ("Não foi possível enviar. Tente de novo.", `role="alert"`, dados preservados, sem fila). O botão vira spinner + "Enviando…" e os campos ficam desabilitados. O `id` do envio se repete nas tentativas com os mesmos dados, então repetir não duplica linhas. Sem `SHEETS_WEBAPP_URL` a API só simula o envio com `NODE_ENV=development`; em qualquer outro valor responde 503 e o formulário mostra o erro. Colunas da planilha em `scripts/contact-log.gs` e no README.
- **Sucesso** (no mesmo sheet): título "Contato enviado", "{Primeiro nome} recebeu seus dados." (ou "A equipe recebeu seus dados."), `IconTile` grande (`size="lg"`, 80, raio de card) com Check no lugar da figura 3D (ainda não existe); botão primary "Salvar contato de {primeiro nome}" só se o contato ainda não foi salvo na sessão (e não no envio para a equipe); card "Crie seu {PRODUCT_NAME} grátis" com "Tenha um cartão como este em 2 minutos." e o botão secundário "Criar meu {PRODUCT_NAME}" para `/criar?nome=&empresa=&tel=&email=` com o que foi digitado (rota placeholder).
- **Salvo**: depois de gerar o `.vcf`, toast "Contato pronto para salvar" com uma linha de instrução por sistema (user agent; `Toast` ganhou a linha `detail` e fica 5 s): iOS "Toque em Criar novo contato na próxima tela.", Android "Abra o arquivo baixado para adicionar aos contatos.", desktop "Arquivo .vcf baixado.". O contato fica marcado em `sessionStorage` (`contact-saved:{página}`) e o botão principal vira "Contato salvo" com Check, ainda clicável. Na barra do Modo Evento, abaixo de 480 de tela o rótulo vira "Salvo" (a barra é meio a meio).
- **Validação** (porta 3000, iframe 390, acido e azul): só nome (erro), nome + WhatsApp colado com +55 (E.164 no payload), nome + e-mail, erro de rede simulado com retry, fluxo até o sucesso e o envio para a equipe (5 envios). O teclado foi testado no WebKit do Playwright (iPhone 14 Pro) com o `visualViewport` simulado (altura - 340): posição do botão, altura do sheet, campo à vista, scrim, trava e restauração do scroll e `inert`. Falta conferir com o teclado real no aparelho. Capturas em `docs/audit/trocar-*.jpg`.

## Sheet de compartilhar

Inspirado no sheet de compartilhamento do Juno: prévia do card, atalhos e dois botões. `ShareSheet` (`components/profile/share-sheet.tsx`, carregado sob demanda) sobre o `BottomSheet` com `footer` (os botões).

- **Altura**: a do conteúdo, sem espaço esticado: título, card, atalhos e botões em sequência, com 24 entre título, card e atalhos (`gap-6`) e **32** entre os atalhos e os botões (gap entre seções). Quando o corpo rola, 8 desses 32 ficam no fim da área rolável (padding inferior) e 24 são o gap até o rodapé, para a última linha não encostar nos botões fixos. No mobile, o limite é **12 abaixo da safe-area do topo**; se passar disso (telas baixas, ex.: 320x568), só o corpo (card e atalhos) rola, sem barra, e os botões ficam presos no rodapé, **16 acima da safe-area**. No `lg`, diálogo central de 440 com raio `hero` e 32 abaixo dos botões.
- **Fundo**: o scrim de todos os sheets e modais (`bg-primary/40`) leva `backdrop-filter: blur(8px)` sobre a página; sem suporte a `backdrop-filter`, o scrim fica mais escuro (`primary` a 60%). Blur e scrim entram com o fade do scrim, junto com o sheet; com `prefers-reduced-motion`, só o fade (200ms). O toast (`z-60`) fica por cima do blur; a barra flutuante (`z-30`) fica atrás, como o resto da página.
- **Fechar**: arrastar a alça para baixo (área de toque de 24 na largura toda; o painel acompanha o dedo e fecha passando de 120 ou num gesto rápido, senão volta), X, toque no scrim e Esc. O arraste vale para todos os sheets.
- **Título**: "Compartilhar" no estilo Seção, centralizado (`BottomSheet centerTitle`; o X fica à direita).
- **Card de prévia** (`share-card.tsx`): miniatura do topo do perfil (referência: prévia do Blinq). Quadrado (1:1), desenhado sempre em **360x360** e reduzido por `transform: scale` à largura disponível (350 no 390, 280 no 320), `bg`, raio `card`, `card-tactile`, `overflow-hidden`. Em 4:5 sobrariam ~46 de espaço vazio, por isso 1:1. Medidas em `SHARE_CARD` (`src/lib/share-card.ts`):
  - **Capa** de 160 (44%) com o mesmo fundo da capa do perfil (`Cover` + `resolveCover`: brand-mesh, preset mesh ou linear).
  - **Foto** de 80 (`ProfileAvatar`, o mesmo do perfil: raio `card`, contorno de 4 em `bg`), à esquerda no padding de 20, com o centro na borda inferior da capa.
  - **Placa do logo** de 56x96 (`CompanyLogoPlate`, a mesma do perfil: `brand` ou `bg`, contorno de 4, raio `chip`; padding 8/12) à direita, centrada na mesma borda. Sem logo, não renderiza.
  - **Texto** alinhado à esquerda no padding de 20, quebrado no servidor por `shareCardText` (`src/lib/share-card-text.ts`, medido com os TTF do Geist em `src/lib/text-measure.ts`) e entregue pronto à prévia e ao PNG, que desenham as mesmas linhas sem quebra nem letter-spacing. Nome 12 abaixo da foto: Título 28/32 em uma linha; se não couber, 24/28 em uma linha; senão duas linhas em 18/22 (44, o espaço livre do card), com reticências no fim da segunda se ainda faltar. Cargo e empresa em Secundário `text-2` (4 abaixo), uma linha cada, com reticências.
  - **Divisor ondulado** de 12 (efeito de ticket, `wavePath`, traço de 1 em `border`) e **rodapé** de 48: endereço do perfil (`displayUrl`) em Secundário `text-2` à esquerda e `PRODUCT_NAME` em Secundário 600 `text-2` à direita.
  - Sem QR, mascote, confete, medalha ou gamificação.
- **Atalhos**: uma linha distribuída (`justify-between`), cada um com círculo de 56 em `surface` (**48 abaixo de 360**) (`btn-tactile`, como o `IconButton`), ícone Phosphor de 24 em `primary` e legenda em Legenda `text-2` 8 abaixo, centralizada; abaixo de 360 a legenda tem no máximo 56 de largura, e "Copiar link" quebra em duas linhas. Folga mínima entre legendas: 4 (6 medido em 320). Sem cores das marcas. Ordem: **Copiar link** (copia a URL, toast "Link copiado"), **WhatsApp** (`https://wa.me/?text=` com nome + URL), **LinkedIn** (`https://www.linkedin.com/sharing/share-offsite/?url=`), **Stories** (`navigator.share({ files })` com o PNG do card; some sem `navigator.canShare({ files })`) e **Mais** (`navigator.share` com título e URL; some sem `navigator.share`).
- **Botões**: rodapé do sheet (preso quando o corpo rola), meio a meio com gap 12, altura 56: **Baixar** (secundário, `DownloadSimple`) baixa o PNG como `bippo-{username}.png`; **Compartilhar** (`primary`, `ShareNetwork`) usa `navigator.share` com a imagem e a URL; sem suporte a arquivos, só a URL; sem `navigator.share`, copia o link.
- **Imagem do card**: `GET /api/share-card/[username]` (`next/og`, `ImageResponse`), PNG **1080x1080**: a mesma composição da prévia em 3x (`SHARE_CARD`), com os helpers de `src/lib/og.tsx` (fontes Geist, foto com sharp, `ogLogo`). A capa vem de `ogCover`: a mesma receita do `CoverMesh`/`CoverLinear` em SVG (manchas radiais na camada 125% com blur de 40 × 3), rasterizada com sharp, porque o satori não desfoca. Sem o ruído fino do mesh (10% em overlay, imperceptível). Textos com `letterSpacing: 0`; cada linha já quebrada tem os espaços trocados por NBSP, porque o satori posiciona palavra a palavra e abria espaços largos. O sheet baixa o PNG ao abrir, para o compartilhamento com arquivo sair dentro do toque, passando a paleta ativa (`?palette=`, de `data-palette`): sem `brandColor`, a capa e a placa usam as cores dessa paleta (`ogPalette` lê o bloco `[data-palette]` de `globals.css`); sem o parâmetro, ou com nome inválido, a padrão.

## Prévia de link

Imagens Open Graph geradas com `next/og` (`ImageResponse`), 1200x630 PNG: `src/app/[username]/opengraph-image.tsx` (perfil) e `src/app/evento/[slug]/opengraph-image.tsx` (Modo Evento). Helpers e tokens em `src/lib/og.tsx` (o satori não lê CSS, então os tokens da paleta padrão são repetidos lá). Fontes: Geist 400 e 600 em TTF (`src/fonts/og/`, licença OFL; o satori não lê woff2).

- **Perfil**: fundo `bg`. À esquerda, faixa de 440 na cor da empresa (`brandColor`, ou `#C4F24A`), com a marca "{PRODUCT_NAME}" no topo (Geist 600, 32) na cor de texto sobre brand (`onBrandColor`: branco ou `primary`, mesma regra do perfil) e a foto quadrada de 280 em `rounded-card` (24), recortada do topo. Sem foto: iniciais (600, 104) em tile `surface-tint`, texto `accent-text`. À direita: nome em Geist 600 64 `primary` (até 2 linhas), cargo e empresa em Geist 400 32 `text-2`, e no rodapé o endereço do perfil (host de `profileUrl` + `/{username}`) em 24 `text-2`.
- **Modo Evento**: faixa de 112 no topo na cor do evento (`brandColor` opcional em `TeamEvent`) com a marca; título "Equipe {empresa} · {evento}" (Geist 600 72), "{N} pessoas para conversar" (400 32 `text-2`), fileira de até 5 avatares de 128 (`rounded-card`, foto ou iniciais) e o endereço do evento (24, `text-2`) logo abaixo.
- **Cores**: o ImageResponse não conhece a paleta escolhida no navegador (`?palette=`), então a cor vem só do dado: sem `brandColor`, a da paleta padrão (acido); a azul equivale a `brandColor: "#174EBC"`. Contraste do texto sobre a faixa validado com #C4F24A, #174EBC, #FFD400 (texto escuro) e #000000 (texto branco).
- **Metadata** (`generateMetadata` das páginas): título "{Nome} · {Cargo}" (sem cargo, a empresa); descrição com as 2 primeiras linhas do Sobre, até 160 caracteres (`aboutDescription` em `src/lib/profile-meta.ts`); `og:image` e `twitter:image` automáticos pelo arquivo, `twitter:card` `summary_large_image`, `og:type` `profile` (evento: `website`) e `metadataBase` em `profileUrl`, para a URL da imagem sair absoluta em produção (em dev ela sai com localhost). Evento: título "Equipe {empresa} · {evento}".
- **Peso**: a foto entra redimensionada (`sharp`, 560x560, recorte pelo topo, JPEG q80; avatares do evento em 256) e o PNG fica abaixo de 300 KB (hoje de 85 a 130 KB); se passar disso, gerar a OG em JPEG.
- **Validação**: `/bernardo/opengraph-image` e `/evento/expo-x/opengraph-image` renderizam em 200 como PNG 1200x630, também com brandColor azul, amarelo e preto, sem foto e com nome e cargo longos (nome cortado em 2 linhas). Capturas em `docs/audit/og-*.png`. Fotos grandes entram como data URI (a do Bernardo tem 1,9 MB): vale reduzir antes de ir para produção.

## Tipografia

Fonte: Geist. Pesos permitidos: 400, 500, 600.

| Estilo | Tamanho/Altura | Peso | Tracking |
|---|---|---|---|
| Display | 34/38 | 600 | -3% |
| Título | 28/32 | 600 | -2% |
| Seção | 20/26 | 600 | -1% |
| Corpo | 16/24 | 400 | 0 |
| Secundário | 14/20 | 400 | 0 |
| Legenda | 12/16 | 500 | 0 |
| Valor | 18/24 | 500 | 0 |

Títulos de destaque podem misturar palavras em `text-2` e `primary`. Sem gradiente em texto.

## Espaçamento

Grid de 4: `4, 8, 12, 16, 20, 24, 32, 40, 56`.

- Margem de tela: 20 (mobile), 24 (web)
- Padding de card: 20
- Uma linha de alinhamento à esquerda por contexto: margem de tela para a página, padding do card para o conteúdo interno. Capa, avatar, nome, cargo, empresa, tiles, botões, títulos e cards começam no mesmo x; o bloco de identidade não tem recuo próprio.
- A capa é a única exceção à margem de tela: full-bleed no mobile (sem margem lateral, no topo nem raio) e largura total do cartão no web. Botões de compartilhar e QR a 20 do topo e da borda direita, respeitando a safe-area.
- Web (`lg`): o perfil é um cartão na coluna central (`bg`, `hero`, `card-tactile`) sobre a página em `surface`, com padding horizontal de 24; a capa herda o raio dos cantos superiores por `overflow-hidden`.
- Gap entre cards: 12
- Gap entre seções: 32

## Raios e bordas

| Token | Raio | Uso |
|---|---|---|
| `chip` | 12 | Chips, badges, logo da empresa |
| `tile` | 16 | Tiles de ícone (`IconTile`), inputs, box do QR |
| `card` | 24 | Cards (`Card`), avatar |
| `hero` | 32 | Capa, bottom sheets, modais |
| `full` | círculo | Botões e botões de ícone, seletor de paleta |

- Regra: **círculo = controle clicável; quadrado arredondado = container de ícone.** Nenhum tile de ícone é círculo.
- Tile de ícone: componente único `IconTile`, 44x44, `tile`, fundo `surface-tint`, ícone Phosphor 24, estilo `tile-tactile`. O container tem `overflow-hidden` (o conteúdo herda o raio); com a prop `src` a foto ocupa o tile inteiro (44x44, `object-cover`, sem padding) e as iniciais (`surface-tint`, `accent-text`) ficam como fallback. Usado em contatos, Links e Destaques.
- Elementos internos que encostam na borda de um card com `overflow-hidden` (hover das linhas de Links) herdam o recorte do card e não têm raio próprio.
- Só os tokens acima: `npm run check:radius` falha em `rounded-[..]`, `rounded-sm/md/lg/xl/2xl/3xl` e `border-radius` fora dos tokens.
- Cards: sem `border` CSS; separação por preenchimento (`surface`) mais um anel suave de 1px feito com `box-shadow` (`card-tactile`, componente `Card`). Valores finais: `inset 0 1px 0 0 rgb(255 255 255 / 0.9)`, `0 0 0 1px color-mix(in oklab, var(--color-border) 70%, transparent)`, `0 1px 2px 0 rgb(18 20 17 / 0.04)`, `0 8px 24px -12px rgb(18 20 17 / 0.10)`. Nunca mais pesada que a do botão.
- Linhas clicáveis dentro de um card (Links): hover com fundo mais claro (`bg` a 60%); `:active` com `inset 0 1px 2px 0 rgb(0 0 0 / 0.06)`. Sem deslocamento.
- Tiles de ícone (`tile-tactile`): só luz interna no topo e anel de 1px, sem sombra externa. O anel é o `box-shadow` do tile; a luz interna é um `::after` inset por cima do conteúdo (aparece também sobre fotos). O tile precisa de `overflow-hidden` e `rounded-*`. Regra geral: toda imagem dentro de um container arredondado fica num container com `overflow-hidden` (avatar, logo no QR, galeria, vídeo e mapa já seguem).
- Borda de 1px `border` só em inputs.
- Selecionado: preenchimento `accent` + check em `on-accent`.

## Botões

- Altura 56, pílula.
- Principal (`primary`): fundo `primary`, texto branco, brilho de fundo escuro, borda mais suave (`--btn-edge` = `color-mix(in oklab, var(--btn-bg) 35%, transparent)`).
- Borda (`--btn-edge`): `brand` usa `color-mix(in oklab, var(--btn-bg) 90%, black)`, só um pouco mais escura que o fundo; `secondary` e botão de ícone usam o token `border`.
- Brand (`brand`): cor da empresa (padrão `accent` da paleta), com texto por contraste (`on-brand`). Só o "Salvar contato" do perfil público.
- Secundário: `surface`, texto `primary`.
- Terciário: só texto `primary`, peso 600. Sem efeito tátil.
- Desabilitado: `border`, texto `text-3`. Sem efeito tátil.
- Botão de ícone: círculo 44, `surface`, mesmo estilo do secundário.
- Barra flutuante sempre visível no perfil público; é o único lugar das ações Salvar contato e Trocar contato. Salvar contato (2/3, brand) + Trocar (1/3, `light`: secundário sobre `bg`); o rótulo é "Trocar" porque "Trocar contato" não cabe em 1/3 no mobile de 390. Fixa no rodapé, sem fundo, blur, glass ou gradiente. Mobile: margem de tela nas laterais, 16 acima da safe-area, gap 8. Web: largura do cartão, padding de 24. A página reserva 88 + safe-area no fim, o toast fica acima da barra, e a barra entra no carregamento com fade + translateY de 8px em 200ms (só fade com `prefers-reduced-motion`).

**Estilo tátil** (principal, brand, secundário e botão de ícone; utilitário `btn-tactile` em `globals.css`). O relevo é feito **só com `box-shadow`**: o `background` é sempre a cor sólida, sem gradiente (ver "Gradiente").
- Linha de luz de 1px no topo interno e brilho suave na base interna (`inset`).
- Borda de 1px por `box-shadow` (`0 0 0 1px`), só um pouco mais escura que o fundo (valores por variante em cima).
- Sombra externa curta (`0 1px 2px`) e uma difusa com a própria cor do botão (`0 6px 16px -8px`).
- Hover: `filter: brightness(1.03)`. Pressionado: `translateY(1px)`, sombra interna no topo e sem sombra externa. Transição de 150ms em `box-shadow`, `transform` e `filter`.
- Variáveis por variante: `--btn-bg`, `--btn-hl`, `--btn-glow`, `--btn-edge`. Funciona com qualquer `brand` e com todas as paletas.
- Brilho segue o texto, como no contraste: texto branco = fundo escuro (`--btn-hl` branco a 14%, `--btn-glow` a 8%); texto escuro = fundo claro (55% e 35%). O `primary` usa sempre o primeiro caso. No `brand` vem de `--btn-brand-hl` e `--btn-brand-glow`, definidos em cada paleta e por perfil em `brandVars` (`src/lib/brand.ts`). Secundário: `--btn-hl` `#fff`, `--btn-glow` branco a 60%.

## Gradiente

Permitido apenas em:

1. Card/tag do usuário: `brand` para versão escura do `brand` (padrão `accent` para `accent-deep`), 135 graus.
2. Fundo de onboarding e login: `surface-tint` para `bg`, vertical.
3. Capa do perfil público: mesh gradient ou gradiente linear (ver abaixo).
4. **Exceção em teste.** Overlay de entrada do mascote: radial laranja (`#E8743B`) a partir do canto inferior esquerdo, centro livre (ver "Entrada do mascote").

**Capa do perfil público** (somente ali; a capa é sempre gradiente, nunca a foto). Dois tipos de preset:

*Mesh*:
- Feito por código: 3 a 4 `radial-gradient` sobrepostos em posições diferentes, com blur forte, mais uma camada de ruído fino (SVG `feTurbulence`, opacidade baixa) por cima. Sem imagens externas.
- `brand-mesh` (padrão): as cores saem do `brand` ativo, variando o matiz em cerca de ±20° e a luminosidade de −16 a +24. São calculadas em código (`meshColors`, `src/lib/brand.ts`) a partir do `brandColor` da empresa; sem `brandColor`, usa as cores pré-calculadas de cada paleta (`--pal-mesh-1…4`). Não se usa sintaxe de cor relativa do CSS (`hsl(from …)`), que o iOS anterior ao 18 não suporta.

*Linear* (referência: ZenShot):
- `linear-gradient` diagonal (ângulo configurável, padrão 135°) com 2 ou 3 cores e transições suaves. Sem granulado e sem blur.
- Opcional: **ponto de luz**, um `radial-gradient` branco a 40–60% de opacidade esmaecendo para transparente num canto. O ponto de luz só é permitido na capa do perfil.

Presets (`src/lib/cover-presets.ts`), em quatro grupos: **Claros** (Céu, Menta, Pêssego, Algodão, Névoa, Areia), **Vívidos** (Aurora, Oceano, Cítrico, Pôr do sol, Coral, Uva, Safira, Flamingo), **Escuros** (Noite, Grafite, Petróleo, Ameixa, Floresta, Carvão), todos lineares, e **Suaves**, os seis mesh (Névoa, Areia, Oceano, Lavanda, Entardecer, Mata). Preset inexistente cai em `brand-mesh`.
- `coverStyle` do perfil: `"brand-mesh"` ou `{ preset }`; ausente = `brand-mesh`.
- Os botões sobre a capa mantêm fundo `surface` sólido, para ficarem legíveis em qualquer capa.

Proibido: glass, glow (o ponto de luz da capa é a única exceção), blur decorativo fora da capa, gradiente em botões. Exceção funcional: blur de **8px** no scrim dos sheets e modais (`[data-sheet-scrim]` em `globals.css`), que tira a página de foco; continua proibido qualquer blur decorativo.

## Ícones

Phosphor. Peso regular na interface, fill no estado ativo, 24px.

- Web: `@phosphor-icons/react`
- App: `phosphor-react-native`

Lucide não é mais usado.

## Figuras

- Estilo: objetos 3D/sticker com contorno branco, em `accent`, `surface-tint`, `primary` e branco.
- Uso: onboarding, estados vazios, sucesso.
- Perfil público: só o mascote, sempre neutro (primary ou branco pela regra de contraste, sem a cor do produto), na entrada e no sucesso do Trocar. A cor do produto fica no app, landing, onboarding, login e cartão físico padrão. Demais figuras continuam proibidas no perfil público.
- Sem gamificação (medalhas, confete, conquistas).
- Avatar: foto real; fallback com iniciais sobre `surface-tint`.

Prompt base (um objeto por vez):

```
3D sticker illustration of a contactless NFC business card, soft clay style, limited palette of acid lime green, near-black and white (#C4F24A, #F1FCD6, #121411, white), thick white outline, subtle soft shadow, isolated on plain white background, centered, no text
```

## Referências

- Kipa (heyhephzy): estrutura, pílulas, cards preenchidos, tab bar flutuante
- Anything: título com palavras em dois tons
- Mailio: fundo tintado, lista de benefícios em cards
- Revolut: gradiente com propósito
- basov.design (Dribbble): perfis públicos de cartão NFC
- Wise (wise.design): sistema neutro para qualquer usuário (ver regra de cor para não parecer Wise)

## Status

- Cor do produto: em decisão com os sócios. Paletas `acido` e `azul` alternáveis no perfil (alternativa já avaliada: verde floresta #12704F)
- Nome do produto: em definição (candidato: Bippo)
- Web (perfil público): redesign implementado direto no código (Next.js), validado no navegador
- Canvas de design (Paper ou Doop): usado para registro de telas já validadas
- App: segue este sistema; design posterior