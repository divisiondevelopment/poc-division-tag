# Auditoria do perfil web, Division Tag

Escopo: leitura e captura. Nenhum arquivo de código foi alterado. Capturas feitas em Chrome, contra o dev server local (`localhost:3000`), com perfil `tiago` como principal. Medidas (px, cores computadas, contraste) vêm de `getComputedStyle` e `getBoundingClientRect` em 375, 768 e 1440 px.

Stack: Next.js 16.2.9, React 19.2.4, Tailwind v4 (`@theme` em CSS, sem `tailwind.config`), `lucide-react`, `qrcode.react`, `tw-animate-css`. Fonte: Bricolage Grotesque (`next/font/google`).

---

## 1. Estrutura

### 1.1 Rotas

| Rota | Arquivo | O que faz |
|---|---|---|
| `/` | `src/app/page.tsx` | `redirect("/tiago")` fixo |
| `/[username]` | `src/app/[username]/page.tsx` | **Renderiza o perfil.** Slugs válidos: `tiago`, `bernardo`, `leonardo`. Qualquer outro chama `notFound()` e cai no 404 padrão do Next |
| `/division-tag` | `src/app/division-tag/page.tsx` + `waitlist-form.tsx` | Página institucional e lista de espera |
| `POST /api/events` | `src/app/api/events/route.ts` | Proxy para `SHEETS_WEBAPP_URL`. Sem a variável responde 503 (é o que ocorre localmente) |

Não existem `loading.tsx`, `error.tsx` nem `not-found.tsx` customizados.

### 1.2 Árvore de componentes (ordem de aparição)

```
RootLayout (src/app/layout.tsx)          html.h-full > body.min-h-full.flex.flex-col
└─ UsernamePage (src/app/[username]/page.tsx)   div.relative.min-h-screen  bg #F4F7FB
   ├─ <img> logo /brand/division.png            decorativo, absolute, z-0
   ├─ coluna esquerda (md:flex-1)
   │  ├─ ProfileCard (profile/profile-card.tsx)
   │  │  ├─ [se showExchange] ContactExchangeForm (profile/contact-exchange-form.tsx)  overlay fullscreen z-40
   │  │  │    ├─ Avatar (ui/avatar.tsx)
   │  │  │    ├─ QRCodeSVG (desktop)
   │  │  │    └─ PoweredBy (profile/profile-footer.tsx)
   │  │  ├─ Avatar (ui/avatar.tsx)               flutuante, -top-14
   │  │  ├─ h1 nome + p cargo · empresa
   │  │  ├─ Separator (ui/separator.tsx)
   │  │  ├─ botão "Trocar Contato"
   │  │  ├─ botão "Salvar Contato"
   │  │  ├─ botão "Visitar Site"                  condicional (website)
   │  │  ├─ ActionGrid (profile/action-grid.tsx)  WhatsApp | Maps (condicional) | Compartilhar
   │  │  └─ SocialLinks (profile/social-links.tsx)  condicional (socialLinks.length > 0)
   │  ├─ QrPanel (profile/qr-panel.tsx)           só < md, abaixo do card
   │  └─ ProfileFooter (profile/profile-footer.tsx) > PoweredBy + link "O que é o Division Tag?"
   ├─ coluna direita (hidden md:flex)  borda esquerda
   │  └─ QrPanel (profile/qr-panel.tsx)           só ≥ md
   ├─ ContactExchangeModal (profile/contact-exchange-modal.tsx)  modal z-50, abre sozinho
   └─ EventTracker (profile/event-tracker.tsx)    não renderiza nada
```

Componentes em `src/components/ui/` não usados pelo perfil: `button.tsx`, `card.tsx`, `badge.tsx` (nenhum import em `src/`). Só `avatar` e `separator` são usados.

Breakpoint único de layout: `md` (768 px). Abaixo, uma coluna com QR embaixo do card. De 768 para cima, duas colunas 50/50.

### 1.3 Origem dos dados

- Mock em TypeScript: `src/lib/mock-profile.ts`, `Record<string, UserProfile>` indexado pelo slug. Sem API nem JSON externo para o perfil.
- `profileUrl = "https://poc-division-tag.vercel.app"`. `visitorUrl(slug)` devolve `${profileUrl}/${slug}?v=1` (é o valor do QR).
- Tipo em `src/types/index.ts`:

| Campo | Obrigatório | Renderizado na página? |
|---|---|---|
| `id` | sim | não |
| `name` | sim | sim (h1, iniciais do avatar, modal, vCard) |
| `role` | sim (pode ser `""`) | sim |
| `company` | sim | sim |
| `bio` | não | **não** (só em `<meta description>` e Open Graph) |
| `avatar` | não | sim (fallback: iniciais) |
| `email` | não | **não** (só no vCard) |
| `phone` | não | sim (botão WhatsApp e vCard) |
| `website` | não | sim ("Visitar Site" e vCard) |
| `location` | não | sim (só gera o botão Maps) |
| `socialLinks[]` `{platform, url, label?}` | sim | sim (linkedin, instagram, github, website; outros caem no ícone de globo) |
| `eventMode {active, context?}` | não | **não** (nenhum componente lê) |

Perfis mock: `tiago` (sem email, sem location, sem bio de evento), `bernardo` (completo, com location e `eventMode.context`), `leonardo` (sem `role`, sem `bio`).

---

## 2. Inventário visual por bloco

Medidas a 375 px, salvo indicação. Fonte: Bricolage Grotesque em tudo.

### 2.1 Fundo da página e logo
- Fundo `#F4F7FB` (`--color-background`).
- Logo `division.png`: `absolute top-2 left-1/2 -translate-x-1/2 z-0 opacity-60`, largura `min(560px,130vw)`. O `max-width:100%` do preflight limita a 375 px a 375 px (altura 198). A 768 px e 1440 px mede 560×295, em `y` 8 a 303.
- Sobreposições observadas: a 375 px o logo vai de y 8 a 206 e o card começa em y 136 (o avatar ocupa y 80 a 168); o card cobre a parte de baixo do logo ("DEVELOPMENT" fica escondido, só sobra "N T" no canto direito). A 1440 px o logo (x 440 a 1000) invade 130 px do canto superior direito do card (x 170 a 570) e a linha divisória em x 740 passa por cima dele.

### 2.2 Header / avatar
- 88×88, `rounded-full`, `ring-4 ring-white`, `shadow-lg` (Tailwind padrão: `0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)`), `object-top`.
- Posição: `-top-14` (−56 px), metade dentro do card; card com `mt-14` e `pt-12`.
- Base do componente: `border-2 #E2E8F4`, `bg #EEF2FB` (encoberta pelo ring).
- Vazio (sem imagem ou `onError`): iniciais (2 letras), 24 px/600, `#7A90B0`. Carregando: não há placeholder, `<img>` direto.

### 2.3 Nome / cargo
- Nome (`h1`): 24/700, line-height 30, letter-spacing −0.6 px (`tracking-tight`), `#0A1730`.
- Cargo · empresa: 16/500, line-height 24, `#7A90B0`; separador `·` com `mx-2 opacity-40`.
- Vazio: sem `role`, mostra só a empresa, sem ponto (ok). Sem `company` não há tratamento (campo obrigatório).
- Quebra: com "Desenvolvedor e co-fundador · Division Development" a linha quebra em "co-" / "fundador" nos três tamanhos, porque o card tem no máximo 400 px.
- Abaixo: `Separator` `h-px #E2E8F4`, `mt-4`.

### 2.4 Bio
- **Não é renderizada em nenhum lugar da página.**

### 2.5 Botões principais
Container: cada botão com `mt-4`; "Salvar" e "Visitar" ficam num `flex-col gap-2` (8 px).

| Botão | Fundo | Texto | Borda | Altura medida | Raio | Hover |
|---|---|---|---|---|---|---|
| Trocar Contato (ícone `ArrowLeftRight` 18, `gap-2.5`) | `#174EBC` | branco 16/600 | — | 52 | 8 | bg `#1247A3` |
| Salvar Contato | `#E4E9F2` | `#3E4C63` 16/600 | — | 52 | 8 | bg `#D5DCE8` |
| Visitar Site (some se não há `website`) | transparente | `#174EBC` 16/600 | 1 px `#174EBC` | **54** | 8 | bg `#174EBC`, texto branco |

Todos com `py-3.5` (14 px), `transition-colors` 150 ms. Sem estado `active` nem `focus-visible` próprios.

### 2.6 Grid de ações
- `grid gap-y-4`, 2 colunas (WhatsApp + Compartilhar) ou 3 (com Maps quando há `location`).
- Botão: `flex-col items-center gap-1.5 py-4 px-1 rounded-xl`, 144×80 a 375 px com 2 colunas.
- Ícone 28 px `#174EBC` (WhatsApp preenchido; MapPin e Share2 de traço, Lucide). Rótulo 11/500 `#7A90B0`, `leading-tight`, centralizado.
- Hover `bg #F4F7FB`; active `bg #EEF2FB`; cursor pointer. Desabilitado (sem `phone`): `opacity-30 cursor-default`. Nenhum perfil mock aciona o desabilitado.
- Sem foco customizado (anel padrão do navegador).

### 2.7 Links sociais
- Linha `flex justify-center gap-6 pt-4 border-t #E2E8F4`, dentro de `mt-4`.
- Ícones 26 px, `#174EBC`, hover `#1247A3`, sem padding (alvo de toque 26×26). `aria-label` = `label` ou `platform`.
- Estilos mistos: LinkedIn e GitHub preenchidos, Instagram e globo de traço 2 px.
- Vazio: lista vazia esconde a seção inteira.

### 2.8 Card (container)
- `bg-white`, `rounded-t-3xl` (24 px só em cima, **base com cantos retos**), sombra `0 4px 40px rgba(10,23,48,.10)`, `px-6 pb-6 pt-12`, `max-w-[400px]`, largura 335 a 375 px.

### 2.9 Painel de QR (< md abaixo do card; ≥ md na coluna direita)
- Caixa branca `rounded-2xl p-6`, sombra `0 4px 32px rgba(10,23,48,.08)`; QR 192 px, `level="M"`, fg `#0A1730`, bg `#FFFFFF`.
- Título 16/600 `#0A1730` (`leading-snug`): "Aponte seu celular para salvar o contato". Subtítulo 14/400 `#7A90B0`, `mt-1.5`: "Escaneie o QR Code para acessar este perfil". Largura máxima 240.
- Espaçamento: mobile `gap-4`, `mt-8` fora; ≥ md `gap-8 px-10`. Coluna direita: `border-l #E2E8F4`, `min-h-screen`, conteúdo centralizado.
- Em < 768 o painel aparece mesmo estando o visitante no próprio celular.

### 2.10 Rodapé
- "Powered by Division Development": 12/400 `#7A90B0`, link 12/600 `#174EBC`, `hover:underline`.
- "O que é o Division Tag?": 14/500 `#174EBC`, `mt-2`; rodapé `mt-4 pb-4`, centralizado. Fica fora do card, direto sobre `#F4F7FB`.

### 2.11 Modal de troca de contato (`contact-exchange-modal.tsx`)
- Overlay `fixed inset-0 z-50 bg-black/40 px-5`, sem blur. Diálogo `max-w-[360px] p-6 rounded-[20px]`, sombra `0 8px 48px rgba(0,0,0,.15)`, branco. Mede 335×373 a 375 px.
- Título `h2` 16/600; subtítulo 14/400 `#7A90B0`; botão fechar 28×28 circular, ícone X 16, `#7A90B0`, hover bg `#F4F7FB` e texto `#0A1730`.
- Campos: "Nome · Empresa" e "WhatsApp": altura 46, `px-4 py-3`, 14 px, `rounded-lg`, borda 1 px `#E2E8F4`, texto `#0A1730`, placeholder `#B0BDCF`. Foco: `outline-none`, borda e `ring-1` `#174EBC`. O placeholder real é transparente e um `<span>` sobreposto desenha o texto, com asterisco `#DC2626`.
- Texto de apoio 12 px `#7A90B0`; botão "Enviar" 44 px, 14/600, `#174EBC`, hover `#1247A3`; "Agora não" 14/400 `#7A90B0`, hover `#0A1730`, alvo de 67×20.
- Estado de sucesso: círculo 56 px `#EEF4FF` com check `#174EBC`, `h2` 18/700 "Contato enviado!", texto 14 `#7A90B0`, link "Fechar" 14/500 `#174EBC`.
- Não há estado de carregamento nem de erro.

### 2.12 Tela cheia "Trocar Contato" (`contact-exchange-form.tsx`), aberta pelo botão do card
- Mobile: fundo `#174EBC`, cabeçalho azul 220 px com avatar 88 px (`translate-y-1/2`), card branco `rounded-t-3xl`, `pt-[60px] px-6 pb-12`. Desktop: fundo `#F4F7FB`, card `max-w-[440px] rounded-[24px]` com sombra `0 4px 40px rgba(10,23,48,.12)`, painel direito `#EEF2FB` com QR.
- Rótulo "Division Tag Connect" 12/500 `#7A90B0` `tracking-wide`; `h2` 20/600. Campos: Nome · Empresa, Número (máscara `+55 (DD) NNNNN-NNNN`, valida 10 ou 11 dígitos), e-mail opcional. Inputs 16 px, `py-3.5`. Botão "Enviar →" 16/600.
- Botão voltar 32×32, `absolute top-5 left-5`. Sucesso: `h2` 20/700 + "← Voltar ao perfil".
- Painel de QR duplicado (não reutiliza `QrPanel`): título "Aponte seu celular", subtítulo 14, QR **abaixo** do texto, `gap-6`; `PoweredBy` ao final.

### 2.13 Estados, resumo

| Elemento | Hover | Foco | Ativo | Desabilitado | Vazio | Carregando |
|---|---|---|---|---|---|---|
| Botões do card | sim (cor) | só anel padrão do navegador | não | — | Visitar some sem website | não |
| Grid de ações | bg `#F4F7FB` | padrão | bg `#EEF2FB` | opacity-30 | WhatsApp desabilitado; Maps ausente | não |
| Links sociais | cor | padrão | não | — | seção some | não |
| Inputs | — | borda + ring `#174EBC` | — | — | placeholder simulado | não |
| Avatar | — | — | — | — | iniciais | não |

---

## 3. Tokens

### 3.1 Definidos (`src/app/globals.css`, `@theme`)

```
--color-background #f4f7fb   --color-surface #ffffff   --color-surface-elevated #eef2fb
--color-border #e2e8f4       --color-accent #174ebc    --color-accent-hover #1247a3
--color-text-primary #0a1730 --color-text-muted #7a90b0
--color-success #00c47a      --color-destructive #dc2626  --radius 0.75rem
```
`viewport.themeColor` = `#174EBC` (layout.tsx). `--font-*` não está no `@theme`; a fonte entra por `className` no `<html>`.

### 3.2 Paleta efetiva (ocorrências de hex em `src/`)

| Hex | Usos | Papel | Na paleta da marca? |
|---|---|---|---|
| `#174EBC` | 26 | ação, ícones, links, foco | **sim** |
| `#0A1730` | 23 | texto principal, QR | **sim** |
| `#7A90B0` | 15 | texto secundário | não |
| `#3E4C63` | 9 | texto do botão Salvar, corpo de `/division-tag` | não |
| `#B0BDCF` | 7 | placeholder | não |
| `#1247A3` | 6 | hover do azul | não (a paleta tem `#194184`) |
| `#DC2626` | 5 | asterisco obrigatório | não |
| `#F4F7FB` | 4 | fundo, hover | não |
| `#E2E8F4` | 4 | bordas | não |
| `#FFFFFF` | 3 | superfícies, QR | neutro |
| `#EEF4FF` | 2 | círculo do check | não |
| `#EEF2FB` | 2 | active do grid | não |
| `#E4E9F2` | 1 | botão Salvar | não |
| `#D5DCE8` | 1 | hover do Salvar | não |
| `#00C47A` | 1 | `--color-success` (sem uso real) | não |

Fora da lista da marca: `#9ECCFA`, `#194184` e `#DDE8F9` **não aparecem em nenhum arquivo de `src/`**. Sombras: três navy `rgba(10,23,48, .08 | .10 | .12)` e uma preta `rgba(0,0,0,.15)`, mais `bg-black/40` no overlay e a `shadow-lg` padrão do avatar (preta 10%).

### 3.3 Escala tipográfica efetiva
Perfil: 11 px (rótulo do grid, único valor arbitrário), 12 (`xs`), 14 (`sm`), 16 (`base`), 18 (`lg`), 20 (`xl`), 24 (`2xl`). `/division-tag` acrescenta 30 (`3xl`).
Pesos usados: 500 (12 usos), 600 (24), 700 (4); o 400 é o padrão. A fonte carrega 400, 500, 600, 700 e 800; o 800 não é usado.
Line-height: `leading-tight` (h1: 30 px), `leading-snug`, padrão Tailwind nos demais. Tracking: `tracking-tight` no h1, `tracking-wide` em "Division Tag Connect".

### 3.4 Escala de espaçamento (degraus de 4 px do Tailwind)
`mt`: 0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 14. `gap`: 1.5, 2, 2.5, 3, 4, 6, 8, `gap-y-4`. `py`: 3, 3.5, 4, 8, 10, 16. `px`: 1, 4, 5, 6, 8, 10. Arbitrários: `pt-[60px]`, `h-[220px]`, `w/h-[88px]`, `max-w` 240, 360, 400, 440.

Raios: 8 (`rounded-lg`, botões e inputs), 12 (`rounded-xl`, grid), 16 (QR), 24 (card, `rounded-3xl` e `rounded-[24px]`), **20** (`rounded-[20px]`, só o modal), full (avatar e círculos). `--radius` (12 px) só é usado em `ui/button`, `ui/card`, não importados.
Z-index: 0 (logo), 10 (conteúdo e avatar), 40 (tela cheia), 50 (modal).

### 3.5 Valores avulsos / inconsistentes
- Tokens existem mas são contornados: `#174EBC` aparece 26 vezes como hex contra 3 usos de `accent` (`bg-accent` em `ui/button` e `ui/badge`, `--color-accent` em ring/borda), e os três vivem em componentes não importados. `#7A90B0` hardcoded 15× contra 3 usos de `--color-text-muted`. `#F4F7FB`, `#E2E8F4`, `#EEF2FB`, `#1247A3`, `#DC2626` repetem tokens existentes em hex.
- `inputClass` copiado 3 vezes (modal, tela cheia, `waitlist-form`) com tamanhos diferentes (`text-sm py-3` vs `text-base py-3.5`).
- Sombras: quatro receitas diferentes (blur 32/40/40/48, opacidade .08/.10/.12/.15, uma com preto puro).
- Dois azuis-claros quase iguais: `#EEF4FF` (check) e `#EEF2FB` (surface-elevated).

---

## 4. Comportamentos

**Abertura automática do modal** (`contact-exchange-modal.tsx`):
- Gatilho: query `?v=1` na URL (é o que o QR carrega). Sem `?v=1`, nunca abre.
- Atraso de 800 ms após montar.
- `sessionStorage["contact-exchange-shown:<slug>"] = "1"` é gravado **no momento da abertura**. Recarregar a aba na mesma sessão não reabre, mesmo que o usuário não tenha respondido.
- Fecha por: X, clique no overlay, `Escape` (listener global sempre ativo), "Fechar" (sucesso). Esses fecham **sem** registrar evento. "Agora não" fecha e dispara `pulou`. Enviar dispara `envio`.
- Trava o scroll do `body` enquanto aberto.
- Validação: só `required` e máscara de até 11 dígitos; sem verificação de tamanho do telefone (a tela cheia valida 10 ou 11).

**Eventos** (`src/lib/events.ts`): `scan` (uma vez por sessão e slug, só com `?v=1`, disparado pelo `EventTracker`), `envio`, `pulou`, `lista`. Cada um faz `POST /api/events`; falha vai para a fila `localStorage["event-queue"]` e é reenviada a cada carga (`flushEvents`). `visitor-id` em `localStorage`. A UI mostra "Contato enviado!" independentemente do resultado do POST (otimista).

**Botões do card**
- *Trocar Contato*: abre a tela cheia `ContactExchangeForm` (outra UI, distinta do modal). Trava scroll. Voltar fecha. A tela cheia coleta e-mail, mas o `trackEvent("envio")` envia só `name` e `whatsapp`.
- *Salvar Contato*: monta vCard 3.0 (FN, ORG, TITLE, EMAIL, TEL, URL; sem N, foto, localização ou redes) e baixa `Nome_Sobrenome.vcf`.
- *Visitar Site*: `window.open(website, "_blank", "noopener,noreferrer")`.

**Grid**
- *WhatsApp*: `https://wa.me/<phone>` em nova aba; desabilitado sem `phone`.
- *Maps*: `https://maps.google.com/?q=<location>` em nova aba; só existe com `location`.
- *Compartilhar*: `navigator.share({title: name, text: "<role> · <company>", url: window.location.href})`; sem Web Share API, copia a URL (`clipboard.writeText`) **sem feedback visual**. A URL compartilhada é a atual, incluindo `?v=1` se o visitante chegou por ele. Com `role` vazio o texto começa com " · ".

**QR**: `qrcode.react`, `QRCodeSVG` 192 px, nível M, valor `visitorUrl(slug)` (`…/slug?v=1`).

**Transições e animações**: só `transition-colors` (150 ms, `cubic-bezier(.4,0,.2,1)`) em botões e links. Modal e tela cheia aparecem e somem sem animação. `tw-animate-css` está importado e nenhuma classe `animate-*`/`fade`/`zoom`/`slide` é usada.

---

## 5. Capturas

Pasta `docs/audit/`. Página inteira (`fullPage`), `deviceScaleFactor` 1. "Sem modal" = `/tiago`; "com modal" = `/tiago?v=1`, após 1,8 s; "modal-solo" = recorte do diálogo.

**Pedidas (perfil `tiago`)**
- `perfil-375.png`, `perfil-768.png`, `perfil-1440.png`
- `perfil-375-modal.png`, `perfil-768-modal.png`, `perfil-1440-modal.png`
- `perfil-375-modal-solo.png`, `perfil-768-modal-solo.png`, `perfil-1440-modal-solo.png`

**Extras**
- Tela cheia "Trocar Contato" (viewport, não full page): `perfil-375-trocar-contato.png`, `perfil-768-trocar-contato.png`, `perfil-1440-trocar-contato.png`
- Variações de dados: `perfil-bernardo-375.png`, `perfil-bernardo-1440.png` (3 colunas no grid, com Maps e GitHub), `perfil-leonardo-375.png`, `perfil-leonardo-1440.png` (sem cargo)

Ressalvas de captura:
- O selo redondo escuro "N" no canto inferior esquerdo é o indicador do dev server do Next, não faz parte do produto.
- Nas capturas "com modal" a 375 px, o overlay é `fixed` e cobre só a altura do viewport (812 px); a parte da página abaixo disso aparece sem escurecer. É efeito do `fullPage`, não do layout.
- No console só há o 503 de `/api/events` (`SHEETS_WEBAPP_URL` não configurada localmente); nenhum outro erro ou warning.

---

## 6. Problemas observados

**Paleta (#174EBC, #9ECCFA, #194184, #0A1730, #DDE8F9)**
1. Só `#174EBC` e `#0A1730` aparecem no código. `#9ECCFA`, `#194184` e `#DDE8F9` não são usados em nenhum lugar.
2. O hover dos botões azuis e links usa `#1247A3` (6×), não `#194184`.
3. Neutros fora da paleta: `#7A90B0` (15×), `#3E4C63` (9×), `#B0BDCF` (7×), `#E2E8F4`, `#F4F7FB`, `#EEF2FB`, `#EEF4FF`, `#E4E9F2`, `#D5DCE8`; vermelho `#DC2626`; verde `#00C47A` definido e sem uso.
4. Sombras e overlay em preto puro (`rgba(0,0,0,.15)`, `bg-black/40`, `shadow-lg`) ao lado de sombras em navy `rgba(10,23,48,…)`.
5. Cor da imagem do logo (azul claro a 60% de opacidade) não foi medida; visualmente é um azul diferente dos cinco hex da paleta.

**Contraste (medido)**
6. `#7A90B0` sobre branco: 3,26:1; sobre `#F4F7FB`: 3,03:1; sobre `#EEF2FB`: 2,91:1. Aplicado ao cargo (16 px), rótulos do grid (11 px), rodapé (12 px), subtítulo do QR (14 px), texto de apoio do modal (12 px), "Agora não". Abaixo de 4,5:1.
7. Placeholder `#B0BDCF` sobre branco: 1,90:1.

**Inconsistências visuais**
8. Há dois fluxos de troca de contato com visual e campos diferentes: modal (título 16/600, inputs 14 px/46 px, raio 20, só nome e WhatsApp, rótulo "WhatsApp — (11) 99999-9999") e tela cheia (título 20/600, inputs 16 px/≈54 px, raio 24, nome + número com +55 + e-mail, rótulo "Número", seta "→" no botão).
9. Títulos de estado de sucesso: 18/700 no modal e 20/700 na tela cheia; títulos de formulário 16/600 e 20/600.
10. Painel de QR duplicado na tela cheia com outro texto ("Aponte seu celular"), outra ordem (texto acima do QR) e outro gap (24 vs 32).
11. "Visitar Site" mede 54 px; "Trocar Contato" e "Salvar Contato" medem 52 px (borda de 1 px dentro da mesma altura de padding).
12. Espaçamento vertical do bloco de botões: 16 px entre "Trocar" e o grupo, 8 px dentro do grupo; grid, links sociais e botões separados por `mt-4` e por bordas de pesos diferentes.
13. Tamanhos de ícone 18 / 26 / 28; estilos mistos: WhatsApp, LinkedIn, GitHub preenchidos; Instagram, globo, MapPin, Share2 de traço.
14. 11 px é o único tamanho fora da escala `xs…` (rótulo do grid).
15. O card tem apenas o topo arredondado (`rounded-t-3xl`): a base tem cantos retos, e o rodapé fica fora, solto sobre o fundo. Em ≥ md o card termina e o resto da coluna fica vazio.
16. Logo decorativo colide com avatar e card em todos os tamanhos (ver 2.1) e é atravessado pela linha divisória a 1440 px.
17. Cargo "Desenvolvedor e co-fundador · Division Development" quebra em "co-/fundador" nos três tamanhos.
18. Quatro receitas de sombra e três valores de raio de card (16, 20, 24) sem relação com `--radius` (12 px).
19. Painel de QR aparece abaixo do card em < 768 px, com a instrução "Aponte seu celular", mesmo com o visitante já no celular.

**Conteúdo e dados**
20. `bio`, `email` e `eventMode` (incluindo `context`, ex. "Tech Summit SP 2026 · Estande B7…") existem no tipo e nos mocks mas não aparecem na página.
21. Perfil sem `role` (leonardo): o texto do compartilhar começa com " · Division Development".
22. O e-mail digitado na tela cheia não é enviado no evento `envio`.
23. vCard sem campo `N` (obrigatório na 3.0), sem foto, localização nem redes.

**Estados, acessibilidade e comportamento**
24. Sem estados de carregamento (envio, imagem do avatar, página), de erro (envio, clipboard) nem feedback ao copiar o link. O envio mostra sucesso sem esperar o resultado do POST.
25. Foco: nenhum estilo próprio nos botões e links do card (anel padrão do navegador, que é escuro e fino). Só os inputs e o `ui/Button` não usado têm foco customizado. Sem `:active` nos botões principais.
26. Modal sem `role="dialog"`, `aria-modal`, rótulo, foco inicial nem prisão de foco (foco permanece em `body` ao abrir). O e-mail da tela cheia não tem `aria-label`; os placeholders reais são transparentes e substituídos por `<span>`.
27. Alvos de toque abaixo de 44 px: fechar do modal 28×28, voltar 32×32, ícones sociais 26×26, "Agora não" 67×20, links do rodapé 14 px de altura.
28. Modal (z-50) pode abrir por cima da tela cheia (z-40) se o botão for tocado antes dos 800 ms. Os dois travam o scroll via `body.style.overflow`, e fechar um libera o scroll com o outro ainda aberto.
29. `Escape` fecha o modal mesmo fechado (listener sempre registrado) e não registra `pulou`; clicar no overlay e no X também não.
30. Sem animação de entrada ou saída em modal e tela cheia; `tw-animate-css` importado sem uso.
31. Código morto de design system: `ui/button`, `ui/card`, `ui/badge`, `--radius`, `--color-success`, peso 800 da fonte.
32. `<img>` direto (com `eslint-disable`) no logo e no avatar em vez de `next/image`; `alt=""` no logo (ok, decorativo).
33. `/` redireciona fixo para `/tiago`; slug desconhecido cai no 404 padrão do Next, sem estilo da marca.
