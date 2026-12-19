# DESIGN.md: auditoria de design do Division Tag

Auditoria descritiva. Nenhum código foi alterado. Registra o que existe hoje, sem corrigir e sem propor redesign.

## Escopo e fontes

| Superfície | Repositório | Stack | Estado |
|---|---|---|---|
| Web | `division-tag` (este repositório) | Next.js (App Router), Tailwind v4 via `@tailwindcss/postcss`, CSS Modules, Phosphor Icons, Motion | Commits na `main`, árvore limpa |
| Mobile | `../division-tag-app` | Expo SDK 56, React Native 0.85, Expo Router, Reanimated, Skia, expo-blur | Parte do trabalho não está commitada (`dashboard.tsx`, `background-gradient.tsx`, `components/ui/*` e outros estão como untracked; `index.tsx`, `app.json`, `package.json` e `CLAUDE.md` estão modificados) |

Observações de escopo:

- O repositório `division-tag` não contém app Expo. A superfície mobile é o repositório irmão `division-tag-app`, que foi lido em modo somente leitura.
- Não existe `tailwind.config.*` em nenhum dos dois. Na web o tema Tailwind v4 está em `@theme` dentro de `src/app/globals.css`. No mobile o `CLAUDE.md` cita NativeWind, mas `nativewind` não está no `package.json` e não há `tailwind.config` nem `babel.config`. A estilização real é `StyleSheet` do React Native.
- Existe um terceiro repositório, `app-division-tag` (Next.js, `division-tag-admin`), fora do escopo pedido. Não foi auditado.
- Cada seção separa Crachá e Cartão (os dois estilos de perfil da web) quando o valor difere. Valores de módulos de conteúdo estão incluídos nos estilos.

Paleta Division de referência, usada para sinalizar desvios: `#174EBC` (Azul Royal), `#9ECCFA` (Azul Caribe), `#194184` (Azul Profundo), `#0A1730` (Azul Oxford), `#DDE8F9` (Azul Grisalho).

---

## 1. Cores

Convenção de sinalização: **[Division]** = valor da paleta; **[derivado]** = valor calculado a partir da paleta (mistura ou transparência da paleta); **[FORA]** = valor fora da paleta Division e não derivado dela.

### 1.1 Web: tokens globais (`src/app/globals.css`, bloco `@theme`)

Grupo "Legado" (usado por `body`, pelo fundo padrão e pela rota `/division-tag`):

| Token | Valor | Papel | Sinalização |
|---|---|---|---|
| `--color-background` | `#F4F7FB` | Fundo do `body` | [FORA] |
| `--color-surface` | `#FFFFFF` | Superfície | [FORA] (branco) |
| `--color-surface-elevated` | `#EEF2FB` | Superfície elevada | [FORA] |
| `--color-border` | `#E2E8F4` | Borda padrão (regra `* { border-color }`) | [FORA] |
| `--color-accent` | `#174EBC` | Acento | [Division] |
| `--color-accent-hover` | `#1247A3` | Acento em hover | [FORA] |
| `--color-text-primary` | `#0A1730` | Texto principal | [Division] |
| `--color-text-muted` | `#7A90B0` | Texto secundário | [FORA] |
| `--color-success` | `#00C47A` | Sucesso | [FORA] |
| `--color-destructive` | `#DC2626` | Erro | [FORA] (vermelho) |

Grupo "Perfil: paleta":

| Token | Valor | Papel | Sinalização |
|---|---|---|---|
| `--color-brand` | `#174EBC` | CTA primário, círculo de ícone de rede, botão play, início do gradiente | [Division] |
| `--color-brand-deep` | `#194184` | Componente da mistura da superfície opaca | [Division] |
| `--color-highlight` | `#9ECCFA` | Foco visível, estrelas de campo obrigatório, link de texto, ícone de sucesso | [Division] |
| `--color-navy` | `#0A1730` | Meio do gradiente, painel de diálogo, texto no CTA branco | [Division] |
| `--color-ice` | `#DDE8F9` | Texto principal sobre fundo escuro | [Division] |
| `--color-ink` | `#05080F` | Fim do gradiente, fundo do `html`/`body` no perfil | [FORA] (quase preto) |

Grupo "Perfil: derivados":

| Token | Valor | Papel | Sinalização |
|---|---|---|---|
| `--color-surface-opaque` | `color-mix(navy 80%, brand-deep)` = `#0D1F41` | Bloco, botão circular, campo, CTA secundário, frente e verso do crachá | [derivado] |
| `--color-surface-opaque-hover` | `color-mix(surface-opaque 88%, ice)` | Hover de bloco, linha e botão | [derivado] |
| `--color-ice-85` | `rgb(221 232 249 / .85)` | Corpo de texto (bio, resposta de FAQ, legenda) | [derivado] |
| `--color-ice-70` | `rgb(221 232 249 / .7)` | Texto secundário, rótulos de ação, ícones de seta | [derivado] |
| `--color-ice-50` | `rgb(221 232 249 / .5)` | Rodapé, ícone de seta, ponto inativo do carrossel | [derivado] |
| `--color-line` | `rgb(221 232 249 / .12)` | Borda de campo e painel | [derivado] |
| `--color-line-soft` | `rgb(221 232 249 / .08)` | Divisória de listas (`divide-line-soft`) | [derivado] |
| `--color-scrim` | `rgb(10 23 48 / .7)` | Fundo do modal escuro | [derivado] |

### 1.2 Web: Crachá (`src/components/badge/badge.module.css`, escopo `.scene`)

| Variável / valor | Papel | Sinalização |
|---|---|---|
| `--c-brand #174EBC`, `--c-brand-deep #194184`, `--c-navy #0A1730`, `--c-highlight #9ECCFA`, `--c-ice #DDE8F9` | Repetem os tokens globais do perfil (ver seção 6) | [Division] |
| `--c-white-75`, `--c-white-90` | Branco 75% e 90% (texto do chip) | [FORA] (branco com alfa) |
| `--c-ice-90`, `--c-ice-60` | Legenda do QR (90%); `--c-ice-60` sem uso encontrado | [derivado] |
| `--c-line-12` | Igual a `--color-line` | [derivado] |
| `--c-pvc-edge` | `rgb(221 232 249 / .25)`, borda do chip em hover | [derivado] |
| `--c-glass` | `rgb(255 255 255 / .08)`, fundo do chip | [FORA] (branco com alfa) |
| `--c-glass-hover` | `rgb(255 255 255 / .14)` | [FORA] |
| `--c-glass-line` | `rgb(221 232 249 / .2)`, borda do chip | [derivado] |
| Fundo da face (`.front`, `.back`) | `#0D1F41` mais overlay `linear-gradient(180deg, rgb(255 255 255/.04), transparent 45%)` | [derivado] (hex literal igual à mistura `surface-opaque`) |
| Borda da face | `inset 0 0 0 1px rgb(221 232 249 / .1)` | [derivado] |
| Sombra projetada (`.dropShadow`) | `rgb(0 0 0 / .22)` | [FORA] |
| Reflexo (`.sheen`) | brancos de 0,15 a 0,5 com `mix-blend-mode: screen` | [FORA] |
| Nome | `#fff` | [FORA] (branco) |
| Descrição | `rgb(221 232 249 / .75)` | [derivado] |
| Moldura do QR | `#fff` com padding 12 | [FORA] (branco) |
| QR (em `badge-scene.tsx`, `QR_FG`) | `#0A1730` sobre `#FFFFFF` | [Division] |
| Coluna da foto | `rgb(255 255 255 / .04)` | [FORA] |

Cordão e mosquetão (SVG em `badge-scene.tsx`, imitam metal):
`#6E7A8E`, `#F4F6F9`, `#AEB8C8`, `#9AA6B8`, `#E6EBF2`, `#8D98AA`, `#B9C2D0`, `#5B6678`, `#C9D1DD`, `#000` (com opacidade), `#FFF` (com opacidade) e `#0A1730` (tecido do cordão). Todos são [FORA], exceto `#0A1730`. São cinzas azulados de metal, sem papel de interface.

### 1.3 Web: fundos do perfil

| Contexto | Valor | Sinalização |
|---|---|---|
| `.profile-bg` (Crachá) | `linear-gradient(180deg, brand 0%, navy 40%, ink 100%)` | [Division] + `ink` [FORA] |
| `html`/`body` com `.profile-root` | `--color-ink` `#05080F` | [FORA] |
| `html`/`body` com `[data-style="cartao"]` | `#FFFFFF`; a partir de 1024 px, `#0A1730` | [FORA] (branco) / [Division] |
| `/lab/badge` (`.bg` e `<style>` inline) | `linear-gradient(180deg, #174EBC 0%, #0A1730 40%, #05080F 100%)`; overscroll `#05080F` | [Division] + [FORA] |

### 1.4 Web: Cartão (`cartao.module.css`, escopo `.root[data-style="cartao"]`)

| Variável | Valor | Papel | Sinalização |
|---|---|---|---|
| `--sheet` | `#FFFFFF` | Folha, cartão, fundo de página | [FORA] (branco) |
| `--block` | `#EEF4FC` | Bloco de rede, módulo, campo, fundo da foto | [FORA] (azul muito claro) |
| `--text` | `#0A1730` | Texto principal | [Division] |
| `--text-2` | `rgb(10 23 48 / .65)` | Descrição, texto secundário | [derivado] |
| `--text-body` | `rgb(10 23 48 / .7)` | Corpo, ícone de linha | [derivado] |
| `--text-3` | `rgb(10 23 48 / .5)` | Seta decorativa (contraste insuficiente para texto, anotado no CSS) | [derivado] |
| `--text-foot` | `rgb(10 23 48 / .6)` | Rodapé | [derivado] |
| `--border` | `rgb(10 23 48 / .1)` | Separador de linhas | [derivado] |
| `--accent` | `#174EBC` | CTA primário, ícone de rede, foco, hover de linha | [Division] |
| `--band` | `#0A1730` | Faixa escura atrás do cartão | [Division] |
| Capa | `linear-gradient(180deg, #174EBC, #0A1730)` mais véu `rgb(10 23 48 / 0) 40% até var(--band)` | Capa sem imagem | [Division] |
| CTA secundário | `#fff` com texto `var(--text)` | | [FORA] (branco) |
| Botão de compartilhar | `rgb(255 255 255 / .2)` com `blur(12px)` | Sobre a capa | [FORA] |
| Sombra do cartão | `rgb(10 23 48 / .22)` | | [derivado] |

Módulos do Cartão (`modules.module.css`) usam literais em vez das variáveis: `#EEF4FC`, `#0A1730`, `#174EBC`, `rgb(10 23 48 / .35 | .65 | .7)`.

### 1.5 Web: troca de contato clara (`exchange-light.module.css`)

Literais: `#fff` (painel), `#0A1730` (texto, título), `#EEF4FC` (campo, botão de ícone, avatar, ícone de conclusão), `#174EBC` (CTA, link, asterisco, foco), `rgb(10 23 48 / .5)` (overlay), `rgb(10 23 48 / .65)` (texto secundário, nota, botão "Agora não"), `rgb(10 23 48 / .6)` (placeholder), `rgb(10 23 48 / .18)` (sombra do painel).

### 1.6 Web: troca de contato escura e módulos do Crachá (classes Tailwind)

| Uso | Valor | Sinalização |
|---|---|---|
| Painel de diálogo | `bg-navy` `#0A1730`, borda `border-line` | [Division] |
| CTA do diálogo (`ctaClass`) | `bg-white` com texto `text-navy`, hover `bg-ice` | [FORA] (branco) |
| CTA primário do perfil (`ctaPrimaryClass`) | `bg-brand`, hover `bg-[#1a56d0]` | `#1a56d0` [FORA] |
| Botão "Abrir no Maps" (módulo mapa) | `bg-brand`, hover `bg-[#1a56d0]` | `#1a56d0` [FORA] |
| CTA secundário (`ctaSecondaryClass`) | `bg-surface-opaque`, hover `bg-surface-opaque-hover` | [derivado] |
| Texto de ação (WhatsApp, Ligar) | `text-ice-70` | [derivado] |
| Círculo de ícone de rede | `bg-brand`, ícone `text-white` | [Division] + branco |
| Ícones de lista | `text-white` | [FORA] (branco) |
| Ponto ativo do carrossel | `!bg-white`; inativo `bg-ice-50` | [FORA] / [derivado] |

### 1.7 Web: página `/division-tag` (`page.tsx`, `waitlist-form.tsx`)

| Valor | Uso | Sinalização |
|---|---|---|
| `#0A1730` | Texto, destaques | [Division] |
| `#174EBC` | Link "Voltar", botão | [Division] |
| `#1247A3` | Hover do botão (igual a `--color-accent-hover`, mas escrito como literal) | [FORA] |
| `#3E4C63` | Texto de corpo (8 ocorrências) | [FORA] |
| `#E2E8F4` | Borda do campo (igual a `--color-border`, mas como literal) | [FORA] |
| `#B0BDCF` | Placeholder | [FORA] |
| `var(--color-background)` `#F4F7FB` | Fundo da página | [FORA] |

### 1.8 Mobile: tema (`src/constants/theme.ts`)

Template padrão do Expo, não usa a paleta Division. Tudo [FORA].

| Chave | Claro | Escuro | Papel |
|---|---|---|---|
| `text` | `#000000` | `#ffffff` | Texto |
| `background` | `#ffffff` | `#000000` | Fundo |
| `backgroundElement` | `#F0F0F3` | `#212225` | Elemento |
| `backgroundSelected` | `#E0E1E6` | `#2E3135` | Selecionado, trecho de código |
| `textSecondary` | `#60646C` | `#B0B4BA` | Texto secundário |

Outros valores do template: `#3c87f7` (`ThemedText` tipo `linkPrimary`), `#208AEF` (splash e fundo sólido do overlay), `#E6F4FE` (fundo do ícone Android adaptativo), `linear-gradient(180deg, #3C9FFE, #0274DF)` (ícone animado). Todos [FORA].

### 1.9 Mobile: telas Dashboard e Cadastro, fundo e componentes `ui`

| Valor | Onde | Papel | Sinalização |
|---|---|---|---|
| `#174EBC` | `dashboard.tsx` (`BRAND.blue`), `components/index.tsx` | Botão primário, cursor e seleção de input, borda do avatar, ícone do dock | [Division] |
| `#9ECCFA` | `dashboard.tsx` (`BRAND.blueLight`), `index.tsx` | Ícones, progresso, ponto "ativo", link "Entrar" | [Division] |
| `#0A1730` | `dashboard.tsx` (`BRAND.navy`, declarado e não usado nos estilos), tooltip `rgba(10,23,48,.95)` | | [Division] |
| `#194184` | `background-gradient.tsx` | Parada do gradiente | [Division] |
| `#000000` | `background-gradient.tsx` (duas últimas paradas) | Base escura do gradiente | [FORA] |
| `rgba(255,255,255,0.08)` | `glassCard`, `actionButton`, input, dock | Fundo glass | [FORA] (branco com alfa) |
| `rgba(255,255,255,0.12)` | borda de glass, avatar | | [FORA] |
| `rgba(255,255,255,0.1)` | divisor, anel de progresso | | [FORA] |
| `rgba(255,255,255,0.05)`, `0.2`, `0.3` | fundo interno do progresso, borda de avatar, borda de botão social e divisor | | [FORA] |
| `rgba(255,255,255,0.35 / 0.4 / 0.5 / 0.55 / 0.6)` | rótulo de seção (.35), rótulo de métrica e placeholder (.4), subtítulo e rodapé (.5), rótulo de ação e "Cartão ativo" (.55), cargo (.6) | Escala de texto secundário | [FORA] |
| `#fff`, `#e6e6e6` | texto principal; `#e6e6e6` em subtítulo e rótulo de input | | [FORA] |
| `#FBBC05`, `#EB4335`, `#34A853`, `#4285F4` | `icons.tsx` (logo do Google) | Marca de terceiro | [FORA], esperado |

Valores padrão dos componentes copiados (Reacticx) em `components/ui/`, ativos por padrão quando a tela não sobrescreve:

| Componente | Valor padrão | Observação |
|---|---|---|
| `Avatar` | `#4CAF50` (indicador online); paleta de 15 cores para iniciais (`#FF6B6B`, `#4ECDC4`, `#45B7D1`, `#96CEB4`, `#FFEAA7`, `#DDA0DD`, `#98D8C8`, `#F7DC6F`, `#BB8FCE`, `#85C1E9`, `#FF8A80`, `#82B1FF`, `#B39DDB`, `#A5D6A7`, `#FFCC02`); fundo `#f0f0f3`/`#ccc`; texto `#fff` | [FORA]. Inclui vermelho e roxo, que o `CLAUDE.md` do mobile proíbe. O dashboard sobrescreve o fundo com `#174EBC` e `rgba(255,255,255,0.12)`. |
| `CircularProgress` | `backgroundColor #502314` (marrom), `outerCircleColor rgba(255,255,255,.3)`; ponto `#fff` | [FORA]; o dashboard sobrescreve |
| `Dock` | `dockColor rgba(255,255,255,.9)`, `iconColor #fff`, `tipColor rgba(255,255,255,.95)`, `tipFontColor #333`; borda `rgba(0,0,0,.08)`; sombra `#000` | [FORA]; o dashboard sobrescreve parte |
| `Card` (não usado em telas) | fundo `#fff`, texto `#fff`, `rgba(255,255,255,.7)` | [FORA] |
| `ActionCard` (não usado em telas) | fundo `#262626`, subtítulo `#737373` | [FORA] |
| `RollingCounter` | cor padrão `#000` (o dashboard passa `#fff`) | [FORA] |

---

## 2. Tipografia

### 2.1 Web

| Item | Valor |
|---|---|
| Família do perfil | Geist (`next/font/google`), em duas instâncias: `--font-geist` (Crachá e `/lab/badge`; pesos 400, 500, 600, 800) e `--font-geist-cartao` (Cartão e troca clara; pesos 400, 500, 800). Fallback `system-ui, sans-serif`. |
| Família de `/division-tag` | Bricolage Grotesque (400 a 800), só nessa rota. |
| Família do `body` (legado) | Nenhuma declarada em `globals.css`. O `body` herda a fonte padrão do navegador onde nenhuma classe de fonte é aplicada. |
| Suavização | `-webkit-font-smoothing: antialiased` em `body`, `.root` do Cartão, overlay claro e `/lab/badge`. |

Tokens de tipo em `@theme`: `--text-role` 1.125rem (18) / 1.4; `--text-body` 0.9375rem (15) / 1.5; `--text-caption` 0.8125rem (13) / 1.4.

**Crachá (Tailwind e CSS):**

| Papel | Tamanho / peso / line-height | Arquivo |
|---|---|---|
| Nome no crachá | 28 / 800 / 1, tracking -0.03em, clamp 2 linhas | `badge.module.css` `.name` |
| Descrição no crachá | 14 / 400 / 1.4, clamp 3 linhas | `.desc` |
| Legenda do QR | 15 / 400 / 1.4 | `.caption` |
| Chip "Ver QR" | 13 / 500 | `.chip` |
| Título de seção | `text-lg` 18 / 600 (line-height do Tailwind) | `sectionTitleClass` |
| Corpo | `text-body` 15 / 1.5 | |
| Item de lista | `text-body` 15 / 500 | contact-list, social-links |
| Rótulo de ação, rodapé | `text-caption` 13 / 1.4 | action-grid, profile-footer |
| CTA do perfil | 15 / 600 | `ctaBase` |
| CTA do diálogo | `text-base` 16 / 600 | `ctaClass` |
| Título de diálogo | `text-role` 18 / 600 | |
| Eyebrow do diálogo | `text-caption` 13 / 500, `tracking-wide` | contact-exchange-form |

**Cartão (CSS Modules):**

| Papel | Tamanho / peso / line-height | Arquivo |
|---|---|---|
| Nome | `min(34px, 8.6vw)` / 800 / 1, tracking -0.03em, clamp 3 linhas | `cartao.module.css` `.name` |
| Cargo na empresa | 14 / 400 / 1.4 | `.desc` |
| Empresa (sem logo) | 15 / 800 / 1.2 | `.company` |
| CTA | 15 / 500 | `.cta` |
| Título de seção | 22 / 500 / 1.2 | `.sectionTitle` |
| Sobre | 16 / 400 / 1.5 | `.about` |
| Valor de linha de contato | 16 / 400 / 1.3 | `.rowValue` |
| Rodapé | 13 / 400 / 1.4 | `.footer` |
| Módulos: rótulo de destaque, FAQ | 16 / 500 / 1.25 e 1.3 | `modules.module.css` |
| Módulos: resposta de FAQ | 16 / 400 / 1.5 | `.faqAnswer` |
| Módulos: legenda de vídeo | 14 / 400 / 1.35 | `.caption` |
| Módulos: endereço | 16 / 400 / 1.35 | `.address` |
| Módulos: botão do mapa | 15 / 500 | `.mapBtn` |

**Troca de contato clara** (`exchange-light.module.css`): título 20 / 800 / 1.2, tracking -0.02em; texto 15 / 400 / 1.45; eyebrow e nota 13 (500 e 400 / 1.4); campo 16; CTA 15 / 500; avatar quadrado com iniciais 28 / 800.

**`/division-tag`** (Tailwind padrão): h1 `text-3xl` 700 tracking-tight; subtítulo `text-lg`; h2 `text-xl` 600; corpo `leading-relaxed`; link `text-sm` 500; campo e botão `text-base`, botão 600.

**`/lab/badge`:** notas 15 / 1.5; h2 13 / 500, uppercase, tracking 0.08em.

### 2.2 Mobile

| Item | Valor |
|---|---|
| Família | Nenhuma fonte customizada carregada. `Fonts` em `theme.ts` mapeia `system-ui`, `ui-serif`, `ui-rounded`, `ui-monospace` (iOS), `normal`, `serif`, `monospace` (outros). No web do Expo, `global.css` define `--font-display: Spline Sans, Inter, ui-sans-serif...` e mais três variáveis. Geist, usada na web, não existe no mobile. |
| `ThemedText` (template) | default 16/24/500; small 14/20/500; smallBold 14/20/700; title 48/52/600; subtitle 32/44/600; link 14/30; linkPrimary 14/30 `#3c87f7`; code 12, mono |
| Dashboard | saudação 22/700; subtítulo 13; nome do perfil 16/600; cargo 12; "Cartão ativo" 12; rótulo de seção 11/600 uppercase, `letterSpacing: 1`; rótulo de métrica 11; rótulo de ação 11 (lineHeight 15); contador `RollingCounter` 18 bold |
| Cadastro | título `rf(28)`; subtítulo 16; rótulo `rf(15)`; texto de botão social 16; botão primário `rf(15)` 600; rodapé `rf(14)`; "OU" 14; "Entrar" 600. `rf()` escala em função da largura (base 375, fator 0,5). |
| Avatar (Reacticx) | iniciais: `size*0.4` até 32 px, `size*0.35` acima; peso 600 |

---

## 3. Espaçamento, raios, sombras e efeitos

### 3.1 Web: espaçamento

Definido em `globals.css` (`:root`) e documentado em `docs/design/espacamento.md`; verificado por `npm run check:spacing`.

| Token | Valor |
|---|---|
| `--space-1..9` | 4, 8, 12, 16, 20, 24, 32, 40, 48 |
| `--gutter` | 20 (margem lateral) |
| `--gap-group` | 12 |
| `--gap-between` | 24 |
| `--gap-section` | 40 |
| `--gap-title` | 16 |
| `--sheet-top` | 32 |
| `--card-pad` | 20 |
| `--photo-inset` | 6 (exceção declarada: metade de 12) |
| `--row-pad` | 16 |
| `--badge-offset` | 198 (geometria, fora do sistema) |

Valores que não passam por token e aparecem no código:

- `badge.module.css`: `--strap` 128 (140 a partir de 1024), `--hang` 58, `--pad` `var(--space-6)`, `--card-w` `min(100vw - 2*gutter, 400px)` (360 no desktop); `padding-top` 28 documentado em comentário; `top: -8px`, `left: calc(50% - 22px)`, máscara do furo 46x12 em y=14.
- `cartao.module.css`: `top: 16px; right: 16px` do botão de compartilhar; `--cover-h` 300 (360 a partir de 1024); `--overlap` 70; `max-width: 520px`; `calc(22px + var(--space-4))` no separador de linha.
- `exchange-light.module.css`: `.back` em `top: 16px; left: 16px`; `.ph` em `left: 16px`; `max-width: 440px`; `@media (min-width: 640px)`.
- Tailwind no Crachá: `h-15` (60), `size-14` (56), `w-16` (64), `size-9` (36), `min-h-[112px]`, `h-[52px]`, `h-12`, `max-w-[440px]`, `max-w-[960px]`, `lg:gap-12`, `lg:pb-12`, `py-12`, `pt-2`, `px-4`, `gap-2`, `gap-3`, `gap-4`, `gap-6`, `mt-1`.
- Largura de leitura: coluna do Cartão 520; coluna direita do Crachá 440; painel do diálogo 400 (modal) e 440 (tela); crachá 400 (360 no desktop).
- Breakpoints usados: 640 (diálogo claro), 1024 (layout de duas colunas). Não há outros.

### 3.2 Web: raios de borda

| Valor | Onde |
|---|---|
| 999px / `rounded-full` | Chip, botão de ícone, círculos de ação, círculo de rede, pontos do carrossel, avatar |
| 28 | Sombra projetada do crachá |
| 24 (`--radius-card`) | Painéis de diálogo escuros; folha do Cartão (`--r-sheet`) |
| 20 (`--radius-block`) | Blocos opacos do Crachá; face do crachá (literal `20px`) |
| 16 | Moldura do QR; `rounded-2xl` nos CTAs e no botão do mapa do Crachá; painel do diálogo claro (`16px`) |
| 12 (`--radius-field`) | Campos do Crachá; cartão do Cartão (`--r-card`); blocos e módulos do Cartão (`--r-block`, literal `12px`); avatar quadrado da troca clara |
| 10 | Botões do Cartão (`--r-btn`); campo, CTA e botão de ícone da troca clara; botão do mapa do Cartão (literal) |
| 8 | Foto do cartão (`--r-photo`) |
| `--radius: 0.75rem` (12) | Token legado, sem uso encontrado nas classes do perfil |
| `rounded-lg` (8) | Campos e botão de `/division-tag` |

### 3.3 Web: sombras

| Valor | Onde |
|---|---|
| `--shadow-cta: 0 8px 24px rgb(0 0 0 / .35)` | `ctaClass` (CTA branco) e painéis escuros de diálogo |
| `0 8px 24px rgb(10 23 48 / .22)` | Cartão do estilo Cartão |
| `0 -8px 32px rgb(10 23 48 / .18)` | Painel da troca clara |
| `inset 0 0 0 1px rgb(221 232 249 / .1)` | Borda da face do crachá |
| `.dropShadow` | Retângulo `rgb(0 0 0 / .22)` com `filter: blur(28px)`, deslocado 22 px |

### 3.4 Web: efeitos

| Efeito | Valor | Onde |
|---|---|---|
| Glass (blur de fundo) | `backdrop-filter: blur(12px)` | Chip do crachá (sobre `rgb(255 255 255 / .08)`), botão de compartilhar do Cartão (sobre `rgb(255 255 255 / .2)`) |
| Blur de scrim | `--blur-scrim` 8px (`backdrop-blur-scrim`); `blur(8px)` literal no overlay claro | Modais |
| Gradientes | Fundo do Crachá (`brand`, `navy`, `ink`); capa do Cartão (`#174EBC` a `#0A1730`) e véu inferior; faixa do Cartão (transparente a `--band` a partir de `--overlap`); brilho do crachá (`105deg`); brilho do material (`rgb(255 255 255 / .04)` a 0) | |
| Máscara | Recorte do furo do crachá, via `mask-image` com SVG e `mask-composite` | `.face` |
| `mix-blend-mode` | `screen` no reflexo | `.sheen` |
| Movimento | Pêndulo, mola, flip 3D e reflexo via Motion; `perspective: 1100px`. Transições de 120 a 160 ms em botões, setas e pontos. `prefers-reduced-motion` desliga transições em `.profile-root`, `.cta`, `.social`, `.dot`, `.faqChevron`, `.featured`, `.chip`. | |
| Foco | Crachá: outline 2px `#9ECCFA`, offset 2 (0 em input). Cartão e troca clara: outline 2px `#174EBC`. | |

### 3.5 Mobile: espaçamento

Escala do template em `theme.ts` (`Spacing`): `half` 2, `one` 4, `two` 8, `three` 16, `four` 24, `five` 32, `six` 64. Só as telas do template (`explore`, `collapsible`, `hint-row`, `web-badge`, `app-tabs.web`) usam essa escala.

As telas próprias (`dashboard.tsx`, `components/index.tsx`) **não usam `Spacing`**; usam números literais:

- Dashboard: margem lateral 20; `paddingTop` 12; `paddingBottom` `insets.bottom + 120`; cabeçalho `marginBottom` 20; card `padding` 16 (métricas `paddingVertical` 14); `gap` 12 (cartão de perfil), 14 (métrica), 10 (métricas e ações), 6 (ponto ativo); `marginBottom` 24 (cartão, linhas), 10 (título de seção); divisor `marginVertical` 12; ação `paddingHorizontal` 14 e `paddingVertical` 16; dock a `bottom: insets.bottom + 8`, `left/right` 20.
- Cadastro: margem lateral 24; `paddingBottom` 40; campos com `marginTop` 28; rótulo `marginBottom` 8; campo de 50 de altura; botão `paddingVertical` 14; `gap` 16 e 12; `marginTop` responsivo (compact/medium/expanded) com 40, 30/32, 36; `paddingTop` em fração da altura da tela (4% ou 6%).

### 3.6 Mobile: raios, sombras e efeitos

| Valor | Onde |
|---|---|
| Raio 18 | Card glass e botão de ação (dashboard) |
| Raio 14 | Botão primário do cadastro |
| Raio 12 | Botão social do cadastro; ícone do dock (padrão); botão do `Collapsible` |
| Raio 10 | Campo do cadastro |
| Raio 24 | Dock (`dockRadius`) no dashboard; `Card` do Reacticx; `Spacing.four` |
| Raio 16 | Dock padrão; `Spacing.three` em conteúdo do `Collapsible` e imagem de tutorial |
| Raio 6 | Tooltip do dock |
| Círculo | Avatar, ponto ativo (`borderRadius` 3 em 6x6), progresso |
| Borda | `0.5` com `rgba(255,255,255,0.12)` em cards; `0.5` com `rgba(255,255,255,0.3)` no botão social e divisores; `hairlineWidth` com `rgba(0,0,0,0.08)` no dock |
| Sombra do dock | `#000`, offset 0x4, opacidade .12, raio 12, elevation 8 |
| Sombra do tooltip | `#000`, offset 0x2, opacidade .08, raio 4, elevation 4 |
| Sombra do avatar (indicador) | `#000`, opacidade .2, raio 1.5, elevation 2 |
| Gradiente de fundo | `BackgroundGradient`: canvas Skia com `RadialGradient`, centro `(width/2, -height*0.19)`, raio `height*0.55`, 7 cores `#9ECCFA, #174EBC, #194184, #0A1730, #0A1730, #000000, #000000`, posições `0.1, 0.2, 0.5, 0.6, 0.7, 0.959, 1` |
| Glass | Retângulos `rgba(255,255,255,0.08)` com borda 0.5 (sem blur; o `CLAUDE.md` do mobile proíbe `BlurView` sobre o canvas Skia) |
| Blur | `expo-blur` só dentro do `RollingCounter` (blur animado durante o movimento dos dígitos) |
| Gradiente do template | `linear-gradient(180deg, #3C9FFE, #0274DF)` no ícone animado (via `experimental_backgroundImage`) |

---

## 4. Componentes

### 4.1 Web

| Componente | Arquivo | Variantes | Estados |
|---|---|---|---|
| `ProfileView` | `src/components/profile/profile-view.tsx` | Estilo `cracha` (padrão) ou `cartao`; carrega cada um com `next/dynamic` | Envolve o perfil e monta modal e tracker compartilhados |
| `CrachaProfile` | `styles/cracha/cracha-profile.tsx` | Coluna única no mobile; duas colunas a partir de 1024 (esquerda `sticky`) | Troca de contato aberta ou fechada |
| `CartaoProfile` | `styles/cartao/cartao-profile.tsx` | Foto com enquadramento (`photoFocus`); logo ou nome da empresa; capa com ou sem imagem; desktop (folha vira coluna de 520) | Troca de contato aberta ou fechada |
| `BadgeScene` | `components/badge/badge-scene.tsx` | Frente e verso (QR); `prefers-reduced-motion` | Em repouso, arrastando, oscilando com a rolagem, virado; `cursor: grab/grabbing` |
| `Strap`, `Clasp` (internos) | `badge-scene.tsx` | SVG de cordão e mosquetão | Decorativos |
| `ShareButton` | `styles/cracha/action-grid.tsx` | `iconButtonClass` (círculo 40) | Hover, foco |
| `ActionRow` | `styles/cracha/action-grid.tsx` | Itens WhatsApp, Ligar, E-mail, Maps, só os que têm dado; `justify-center gap-4` ou `justify-between` (mais de 4) | Hover (`surface-opaque-hover`), `active:scale-95`, foco |
| `ContactList` | `styles/cracha/contact-list.tsx` | Linhas telefone, e-mail, local (local abre em nova aba) | Hover, foco |
| `SocialLinks` | `styles/cracha/social-links.tsx` | Ícone por plataforma (LinkedIn, Instagram, GitHub, site; padrão globo) | Hover, foco |
| `crachaModules` | `styles/cracha/modules/index.tsx` | `featured`, `gallery`, `faq`, `videos`, `map` | Hover; FAQ aberto/fechado; vídeo parado/tocando; carrossel |
| `cartaoModules` | `styles/cartao/modules/index.tsx` | Os mesmos cinco módulos, com pele clara | Idem |
| `ProfileModules` | `shared/modules/modules-renderer.tsx` | Despacha por `type` para a "pele" do estilo | Só renderiza módulo com conteúdo |
| `Carousel` | `shared/modules/carousel.tsx` | Classes injetadas pelo estilo | Item ativo; indicador com barra longa; ponto inativo |
| `LiteYouTube` | `shared/modules/lite-youtube.tsx` | Classes injetadas | Miniatura, depois iframe `youtube-nocookie` após o toque |
| `FeaturedIconView` | `shared/modules/featured-icon.tsx` | 7 ícones | |
| `ContactExchangeModal` | `shared/contact-exchange-modal.tsx` | `variant="dark"` ou `"light"`; centralizado (escuro); bottom sheet no mobile e centralizado a partir de 640 (claro) | Fechado, aberto, enviado; abre sozinho após 800 ms só com `?v=1`, uma vez por sessão; fecha com Escape ou clique fora |
| `ContactExchangeForm` | `shared/contact-exchange-form.tsx` | `variant="dark"` (tela cheia, avatar redondo com anel) ou `"light"` (avatar quadrado 88) | Preenchendo, validação nativa, enviado |
| `Avatar` | `components/ui/avatar.tsx` | `size` `sm`, `md`, `lg`, `xl` | Imagem, ou iniciais se falhar |
| `ProfileFooter`, `PoweredBy` | `shared/profile-footer.tsx` | Só no Crachá (o Cartão tem rodapé próprio no CSS) | Hover com sublinhado |
| `EventTracker` | `shared/event-tracker.tsx` | Sem interface | |
| `WaitlistForm` | `src/app/division-tag/waitlist-form.tsx` | Um formato | Preenchendo, enviado (texto de confirmação) |
| Chip "Ver QR" | `badge-scene.tsx` + `badge.module.css` | Rótulo e ícone alternam entre "Ver QR" e "Ver crachá" | Hover, foco, reduced-motion |
| Classes compartilhadas | `shared/styles.ts` | `fieldClass`, `ctaClass`, `ctaPrimaryClass`, `ctaSecondaryClass`, `sectionTitleClass`, `iconButtonClass`, `textLinkClass`, `blockClass`, `ICON_SIZE` | |

Ícones (Phosphor): Crachá usa `bold` nas listas e `fill` nas ações em círculo e no compartilhar; Cartão usa `light` nas linhas e `fill` nos blocos de rede (28); ambos usam `bold` nos CTAs.

### 4.2 Mobile

Componentes próprios (dashboard e cadastro):

| Componente | Arquivo | Variantes | Estados |
|---|---|---|---|
| `Dashboard` | `src/app/dashboard.tsx` | Uma | |
| `GlassCard` (interno do dashboard) | `src/app/dashboard.tsx` | Aceita `style` (perfil, métrica) | Sem estado de pressão |
| Botão de ação (inline, `Pressable`) | `dashboard.tsx` | Três ações | Sem estilo de pressão |
| `BackgroundGradient` | `src/components/background-gradient.tsx` | Recebe `colors` opcionais | |
| `SignUpV1` | `src/components/index.tsx` | Responsiva por `compact/medium/expanded` | Sem estado de foco ou erro estilizado; cursor e seleção `#174EBC` |
| Ícones Google, GitHub (SVG) | `src/components/icons.tsx` | `size` | |
| `useResponsive` | `src/helpers/hooks/use-responsive.ts` | Hook, não componente (`scale`, `verticalScale`, `moderateScale`, `rf`, `rv`) | |

Componentes copiados (Reacticx), em `src/components/ui/`:

| Componente | Arquivo | Usado em tela | Variantes e estados |
|---|---|---|---|
| `Avatar` | `ui/avatar/index.tsx` | Dashboard | Imagem ou iniciais; borda; indicador online; cores geradas |
| `CircularProgress` | `ui/circular-progress/index.tsx` | Dashboard | Progresso animado; `renderIcon` |
| `RollingCounter` | `ui/rolling-counter/index.tsx` | Dashboard | Dígitos animados com blur |
| `Dock` | `ui/mobile-dock/index.tsx` | Dashboard | Ampliação por gesto (`size` a `peakSize`), tooltip |
| `Card` | `ui/card/index.tsx` | Nenhuma | |
| `ActionCard` | `ui/action-card/*`, `ui/ActionCard.tsx` | Nenhuma | |
| `StaggeredText` | `ui/staggered-text/*` | Nenhuma | |
| Duplicatas | `ui/children/*`, `ui/ActionCard.tsx`, `ui/ActionCard.types.ts` | Nenhuma | Cópias de `ui/action-card/*` |

Componentes do template Expo: `ThemedText`, `ThemedView`, `Collapsible` (`ui/collapsible.tsx`), `HintRow`, `ExternalLink`, `WebBadge`, `AppTabs` (`app-tabs.tsx` nativo e `app-tabs.web.tsx`), `AnimatedIcon`/`AnimatedSplashOverlay` (`.tsx` e `.web.tsx`).

Ícones: `@expo/vector-icons` (`Feather`, `Ionicons`, `AntDesign`) nas telas próprias; `expo-symbols` (`SymbolView`) no template. Além disso, `package.json` lista `expo-vector-icons` (pacote distinto de `@expo/vector-icons`).

---

## 5. Telas

### 5.1 Web

| Tela | Rota / arquivo | Componentes |
|---|---|---|
| Raiz | `/`, `src/app/page.tsx` | Redireciona para `/tiago` |
| Perfil | `/[username]`, `src/app/[username]/page.tsx` | `ProfileView`, que escolhe entre `CrachaProfile` e `CartaoProfile`; `ContactExchangeModal`; `EventTracker`. `?estilo=cracha\|cartao` sobrescreve o campo `style`; `?v=1` abre o modal em modo visitante. Perfis do mock: `tiago`, `bernardo`, `leonardo`. |
| Perfil, estilo Crachá | (mesma rota) | `BadgeScene`, `ShareButton`, `ActionRow`, `SocialLinks`, `ContactList`, `crachaModules`, `ProfileFooter`, `ContactExchangeForm` (escuro) |
| Perfil, estilo Cartão | (mesma rota) | Capa e botão de compartilhar, cartão, CTAs, folha, redes em grade de 5, lista de contato, `cartaoModules`, rodapé, `ContactExchangeForm` (claro) |
| O que é o Division Tag | `/division-tag`, `src/app/division-tag/page.tsx` | `WaitlistForm` |
| Lab do crachá | `/lab/badge`, `src/app/lab/badge/page.tsx` (`noindex`) | `BadgeScene`, notas |
| API de eventos | `/api/events`, `src/app/api/events/route.ts` | Sem interface |
| 404 | Padrão do Next.js (via `notFound()`) | Sem tela própria |

### 5.2 Mobile

| Tela | Arquivo | Componentes |
|---|---|---|
| Layout raiz | `src/app/_layout.tsx` | `ThemeProvider` (`DarkTheme`/`DefaultTheme` do Expo Router), `AnimatedSplashOverlay`, `AppTabs` |
| Início (aba "Home") | `src/app/index.tsx`, renderiza `Dashboard` | `Dashboard`: `BackgroundGradient`, `Avatar`, `GlassCard`, `CircularProgress`, `RollingCounter`, botões de ação, `Dock` |
| Dashboard | `src/app/dashboard.tsx` | Mesmos. Não é uma aba própria; é carregado por `index.tsx`. |
| Explore (aba "Explore") | `src/app/explore.tsx` | `ThemedText`, `ThemedView`, `Collapsible`, `ExternalLink`, `WebBadge`. Conteúdo do template Expo, em inglês. |
| Cadastro | `src/components/index.tsx` (`SignUpV1`) | `BackgroundGradient`, botões sociais, inputs. Sem rota: `index.tsx` mantém o código comentado e importa o `Dashboard`. |

As abas (`AppTabs`) usam as cores do tema do template (`Colors`), com ícones `home.png` e `explore.png` do template. O fundo da navegação (claro ou escuro do sistema) difere do fundo escuro fixo do `Dashboard`.

---

## 6. Inconsistências

### 6.1 Valores duplicados

1. **Paleta repetida em três lugares na web.** `globals.css` (`--color-brand` etc.), `badge.module.css` (`--c-brand`, `--c-navy`, `--c-ice`, `--c-highlight`, `--c-brand-deep`) e `cartao.module.css` (`--accent`, `--text`, `--band`). Os mesmos hex reaparecem como literais em `modules.module.css` e `exchange-light.module.css`.
2. **`#0D1F41` literal.** Aparece em `badge.module.css` (`.front`, `.back`) e como comentário em `globals.css`, equivalente ao `color-mix` de `--color-surface-opaque`. O CSS do crachá não usa o token.
3. **Linha divisória e tokens de linha.** `--c-line-12` (crachá) e `--color-line` (global) têm o mesmo valor. `--c-ice-90`, `--c-ice-60`, `--c-white-75` existem só no crachá; `--c-ice-60` e `--c-white-75` não têm uso encontrado.
4. **`--color-accent-hover #1247A3` e `--color-border #E2E8F4`** têm literais idênticos em `waitlist-form.tsx`, em vez de usar os tokens.
5. **Hover do primário em dois valores.** Tokens legados: `#1247A3`. Perfil: `#1a56d0` escrito direto em `shared/styles.ts` e em `cracha/modules/index.tsx`. O Cartão usa `filter: brightness(1.08)`.
6. **Cinco versões do azul-claro de superfície clara.** `#F4F7FB`, `#EEF2FB`, `#EEF4FC`, `#E2E8F4` e `#DDE8F9`, usadas em contextos diferentes, sem relação documentada.
7. **Texto escuro com alfa em seis níveis.** `.35`, `.5`, `.6`, `.65`, `.7`, `.1` sobre `#0A1730` no Cartão, parte em variáveis (`--text-2`, `--text-body`, `--text-3`, `--text-foot`, `--border`), parte repetida como literal em `modules.module.css` (`.35`, `.65`, `.7`) e `exchange-light.module.css` (`.5`, `.6`, `.65`, `.18`).
8. **Dois conjuntos de fonte Geist para o mesmo perfil.** `geist.ts` (400/500/600/800) e `geist-cartao.ts` (400/500/800) são duas variáveis (`--font-geist`, `--font-geist-cartao`). `/lab/badge` e o Crachá usam a primeira.
9. **Largura do crachá em dois lugares.** `badge.module.css` (`--card-w`) e `cracha-profile.tsx` (`w-[min(calc(100vw-2*var(--gutter)),400px)] lg:w-[360px]`) repetem a mesma fórmula.
10. **Fundo do gradiente em três lugares.** `.profile-bg`, `.bg` do lab (literais) e capa do Cartão repetem o par `#174EBC` a `#0A1730`.
11. **Mobile: `BRAND` redeclarado.** `dashboard.tsx` declara `BRAND = {blue, blueLight, navy}` localmente; os mesmos hex aparecem em `background-gradient.tsx` e `components/index.tsx` como literais. `Colors` em `theme.ts` não os contém. `BRAND.navy` não é usado.
12. **Mobile: componentes duplicados.** `ui/ActionCard.tsx` e `ui/action-card/ActionCard.tsx`; `ui/children/*` e `ui/action-card/children/*`; `ui/types.ts`, `ui/utils.ts`, `ui/const.ts` junto de arquivos homônimos em subpastas.

### 6.2 Cores soltas (fora da paleta e sem token, ou com token ignorado)

Web:

- `#3E4C63` (8 usos) e `#B0BDCF` em `/division-tag`, sem token.
- `#05080F` (`--color-ink`) é token, mas fora da paleta Division, e também aparece literal em `/lab/badge`.
- `#00C47A` (`--color-success`) e `#DC2626` (`--color-destructive`) estão definidos em `@theme` e **não têm uso encontrado** no código. O vermelho vai contra a regra "nunca usar vermelho" do `CLAUDE.md` mobile (regra declarada só no mobile).
- Cinzas metálicos do cordão e do mosquetão (`#6E7A8E`, `#F4F6F9`, `#AEB8C8`, `#9AA6B8`, `#E6EBF2`, `#8D98AA`, `#B9C2D0`, `#5B6678`, `#C9D1DD`): 9 hex em `badge-scene.tsx`, sem token.
- Brancos com alfa (`rgb(255 255 255 / .04 | .08 | .14 | .2 | .5 | .75 | .9)`) em `badge.module.css` e `cartao.module.css`, definidos por arquivo.
- `#fff`, `#ffffff` como literal em várias regras, em vez de token.

Mobile:

- Todo o `Colors` de `theme.ts`, os hex do splash (`#208AEF`, `#E6F4FE`, `#3C9FFE`, `#0274DF`) e `#3c87f7` vêm do template e não usam a paleta Division.
- `#000000` nas duas últimas paradas do gradiente de fundo.
- `#e6e6e6` em subtítulo e rótulos do cadastro.
- Brancos com alfa em 8 níveis (`.05`, `.08`, `.1`, `.12`, `.2`, `.3`, `.35`, `.4`, `.5`, `.55`, `.6`), sem constante nomeada.
- Padrões não adaptados dos componentes copiados: `#502314` (marrom) no `CircularProgress`; 15 cores de avatar, que incluem vermelho (`#FF6B6B`, `#FF8A80`) e roxo (`#DDA0DD`, `#BB8FCE`, `#B39DDB`), contrariando o `CLAUDE.md` do mobile; `#4CAF50`; `#262626`, `#737373`, `#333`.

### 6.3 Componentes parecidos com estilos diferentes

| Elemento | Web, Crachá | Web, Cartão | Mobile |
|---|---|---|---|
| CTA primário | `#174EBC`, altura 52, raio 16, peso 600, texto branco | `#174EBC`, altura 52, raio 10, peso 500, texto branco | `#174EBC`, `paddingVertical` 14, raio 14, peso 600 |
| CTA secundário | `bg-surface-opaque`, texto branco | Branco, texto `#0A1730` | Glass `rgba(255,255,255,0.08)` com borda 0.5 |
| Campo de texto | 48 de altura, raio 12, borda `line`, fundo opaco | 48 de altura, raio 10, fundo `#EEF4FC`, sem borda | 50 de altura, raio 10, fundo `rgba(255,255,255,0.08)`, sem borda |
| Título de seção | 18 / 600, branco | 22 / 500, `#0A1730` | 11 / 600, uppercase, `rgba(255,255,255,0.35)` |
| Bloco de conteúdo | Raio 20, `#0D1F41` | Raio 12, `#EEF4FC` | Raio 18, glass com borda 0.5 |
| Botão de compartilhar | Círculo 40, `#0D1F41`, canto da página | Quadrado raio 10, 40, glass `rgba(255,255,255,.2)` com blur, sobre a capa | Ação `Feather share-2` em botão glass |
| Botão primário do mapa | Raio 16 (`rounded-2xl`), altura 48, 600, hover `#1a56d0` | Raio 10, altura 48, 500, hover `brightness(1.08)` | n/a |
| Painel de troca de contato | `bg-navy`, raio 24, centralizado | Branco, raio 16, bottom sheet no mobile | n/a |
| Avatar | Redondo, anel `brand` (Crachá, troca escura) | Quadrado raio 12, 88 (troca clara); foto raio 8 no cartão | Redondo, tamanho 44 e 48, borda 2 |
| Ícone de ação | Phosphor `fill` 24 dentro de círculo 56 | Phosphor `fill` 28 em quadrado | `Feather` e `AntDesign` 20 a 22, sem círculo |
| Pontos do carrossel | Ativo `white`, inativo `ice-50` | Ativo `#174EBC`, inativo `rgb(10 23 48 / .35)` | n/a |
| Foco | 2px `#9ECCFA` | 2px `#174EBC` | Não definido |
| Footer "Powered by" | Componente `PoweredBy` e `ProfileFooter` | CSS e JSX próprios em `CartaoProfile` (mesmo texto e link) | n/a |

Outras diferenças entre componentes semelhantes:

- Na web, `ContactExchangeModal` e `ContactExchangeForm` repetem o mesmo objeto de classes `dark`/`lightCls` com 15 chaves quase iguais; os campos e o CTA claros são redefinidos em `exchange-light.module.css` (e não em `cartao.module.css`).
- Os módulos do Crachá e do Cartão (`index.tsx` e `modules.module.css`) implementam as mesmas cinco peles com valores próprios: raio do bloco 20 e 12; título 18/600 e 22/500; ícone `bold` 26 e `light` 28; play `bg-brand` em ambos.
- O Cartão usa `Phosphor light` e `fill`; o Crachá usa `bold` e `fill`. O botão "Abrir no Maps" usa `bold` em ambos.
- Mobile: `Avatar` copiado tem fundo padrão claro `#f0f0f3`; o dashboard o usa em dois contextos com cores sobrescritas (`#174EBC` e `rgba(255,255,255,0.12)`).
- O `Dock` do dashboard é glass `rgba(255,255,255,0.08)` com `dockRadius` 24, mas mantém a borda `rgba(0,0,0,0.08)` e a sombra preta padrão do componente.

### 6.4 Divergências entre documentação e código

- `CLAUDE.md` da web diz "Crachá: Phosphor `bold` nas listas e `fill` nas ações"; no código, `ShareButton` e `ActionRow` usam `fill`, as listas `bold`. Consistente.
- `CLAUDE.md` da web afirma raios "24 diálogo, 20 bloco, 12 campo". O diálogo claro do Cartão usa 16; o campo claro usa 10.
- `docs/design/espacamento.md` cita `docs/audit/relatorio-espacamento.md`; esse arquivo não está no repositório (só há PNGs em `docs/audit/`).
- `CLAUDE.md` do mobile lista NativeWind e a estrutura `components/ui/*`; `nativewind` não está em `package.json`. Cita "Cards: `borderRadius: 18`", "Section labels: uppercase, `letterSpacing: 1`, `rgba(255,255,255,0.35)`, fontSize 11" e "Buttons primary: `#174EBC`", valores que o dashboard e o cadastro seguem. `ActionCardSubtitle` usa classe do NativeWind (`text-[#737373]`) sem NativeWind instalado.
- O `CLAUDE.md` do mobile diz "dark background, white text" e "sem cartões navy sólidos". O app mantém `userInterfaceStyle: automatic`, e `ThemeProvider`, abas e a tela Explore seguem o tema claro/escuro do template (fundo branco ou preto puro), não o fundo Division.
- A web usa um tema escuro para o Crachá e claro para o Cartão, definidos por perfil. O mobile só tem o visual escuro nas telas próprias.

### 6.5 Dados de contexto

- Web: 28 valores hex distintos no código (`#0a1730` 29 ocorrências, `#174ebc` 23, `#eef4fc` 12, `#3e4c63` 8). Dos 28, 5 são da paleta Division; os demais são derivados, neutros ou do template legado.
- Mobile: 23 valores hex distintos nas telas, componentes e configuração. Dos 23, 4 são da paleta Division (`#174ebc`, `#9eccfa`, `#0a1730`, `#194184`).
- Contagens obtidas por `grep` nos arquivos-fonte; hex em `node_modules` e arquivos gerados não entram.
