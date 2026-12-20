@AGENTS.md

# Bippo: perfil digital

Nome do produto: `PRODUCT_NAME` em `src/lib/product.ts` (hoje "Bippo", provisório); use a constante em toda referência ao produto, nunca o texto solto. Página pública `/[username]` (dados em `src/lib/mock-profile.ts`). Pt-BR, mobile first. Um único visual, definido pelo design system do app (Paper: "Division Tag - App Design System", nome anterior do produto).

## Estrutura da página
Mobile: capa de 160 px (sempre gradiente, nunca a foto: `brand-mesh` calculado no servidor por `meshColors` em `src/lib/brand.ts` (padrão), ou um dos 26 presets de `src/lib/cover-presets.ts` via `profile.coverStyle`: 20 lineares em Claros/Vívidos/Escuros e 6 mesh em Suaves; `components/profile/cover.tsx` escolhe o renderizador pelo tipo; sem `brandColor`, usa `--pal-mesh-1…4` da paleta; compartilhar e QR sobrepostos no canto superior direito, raio 32 no topo) → foto quadrada de 112 px (raio 24, borda de 4 px em `bg`, à esquerda, metade sobre a capa; sem foto, iniciais) → nome em Display, cargo e empresa (logo de 20 px + nome) em `text-2` → lista de contatos (WhatsApp, Telefone, Email, Localização; só os que têm dado; `ContactRow`) → "Salvar contato" (gera vCard, mostra toast) → "Trocar contato" (bottom sheet) → Links → Sobre → módulos de conteúdo → rodapé. A partir de `lg`: coluna do perfil de 440 px e, ao lado, painel `surface` com o QR grande.
Compartilhar usa o compartilhamento nativo (ou, sem ele, o sheet com copiar link e compartilhar). No mobile o botão de QR da capa abre o QR inline no topo (`qrOpen` em `profile-view.tsx`); no `lg` o QR fica no painel lateral. Nenhum sheet abre sozinho.

- `src/components/profile/`: `profile-view.tsx` (página), `profile-top.tsx` (capa, foto, identidade), `cover.tsx`, `cover-mesh.tsx`, `cover-linear.tsx`, `exchange-sheet.tsx`, `share-sheet.tsx`, `qr-code.tsx`, `actions.ts` (vCard, copiar, compartilhar), `format.ts`, `event-tracker.tsx`.
- Módulos de conteúdo: `modules?: ProfileModule[]` no perfil (`src/types/index.ts`): `featured`, `gallery`, `faq`, `videos`, `map`. Renderizados em `components/profile/modules/` na ordem do array, depois de "Sobre", só se tiverem conteúdo. Destaques usam `QuickTile`, o botão do mapa usa `ButtonLink`; vídeos usam lite embed (o iframe `youtube-nocookie` só nasce depois do toque); mapa é imagem estática + link do Google Maps.
- `src/components/ui/`: `Button` e `ButtonLink` (primary/secondary/disabled), `IconButton`, `ContactRow`, `QuickTile` (só nos Destaques), `LinkRow`, `BottomSheet`, `Toast` (+ `useToast`), `Input`.
- Cor da empresa: `--color-brand` (padrão `#C4F24A`) pinta o botão principal e as cores do `brand-mesh` da capa. `profile.brandColor` a sobrescreve por perfil: `src/lib/brand.ts` escolhe o texto sobre a cor por contraste (branco ou `primary`, mínimo 4,5:1 nos dois extremos do gradiente da capa, `--color-on-brand`) e deriva o fim do gradiente (`--color-brand-deep`). `npm run check:brand` testa #C4F24A, #174EBC e #0A1730 em cada paleta.

## Tokens (`src/app/globals.css`, `@theme`)
As cores, os tamanhos de texto e os raios padrão do Tailwind foram zerados: só existem os tokens abaixo.
- Cores (DESIGN.md 0.3): `bg #FFFFFF`, `surface #F4F5F1`, `surface-tint #F1FCD6`, `primary #121411`, `accent #C4F24A`, `accent-deep #9BCB1F`, `accent-text #3F6212`, `accent-on-dark #C4F24A` (ícone/destaque sobre `primary`, ex.: toast), `text-2 #585F52`, `text-3 #9AA092`, `border #E4E7DF`, `success #3F6212`, `danger #D93B3B`, `brand`. `accent` só como preenchimento: nunca texto ou ícone sobre fundo claro (use `accent-text`).
- Paletas: os valores acima são da paleta `acido` (padrão). Os valores vivem só nos blocos de `globals.css` em variáveis `--pal-*` (`:root, [data-palette="acido"]` e `[data-palette="azul"]`); o @theme só aponta para elas. `data-palette` no `<html>` escolhe a paleta (hoje `acido` e `azul`, tabela em DESIGN.md "Paletas em teste"). Paleta nova = um bloco novo, sem mexer em componente. Texto e ícone sobre `accent` usam `on-accent` (hero e botão principal via `--color-on-brand`).
- Troca de paleta (teste): `?palette=azul|acido` na URL tem prioridade e grava no localStorage; um script inline no `<head>` (`src/lib/palette.ts`) aplica antes da pintura. O seletor flutuante (`components/layout/palette-switcher.tsx`) só aparece com `NEXT_PUBLIC_PALETTE_SWITCHER=true` (em `.env.local`, fora do git; reinicie o dev/build ao mudar). `npm run check:brand` testa todas as paletas de `globals.css`.
- Raios: `rounded-chip` 12, `rounded-tile` 16 (tiles de ícone via `IconTile` 44x44, inputs), `rounded-card` 24 (cards, avatar), `rounded-hero` 32 (capa, sheets), `rounded-full` só em controles clicáveis (botões, botão de ícone). `npm run check:radius` deve passar. Cards sem `border` CSS: anel suave de 1px por box-shadow (`Card`, `card-tactile`).
- Texto (Geist 400/500/600 via `next/font`): `text-display` 34/38 600 -3%, `text-title` 28/32, `text-section` 20/26, `text-body` 16/24, `text-secondary` 14/20, `text-caption` 12/16 500, `text-value` 18/24 500 (valores da lista de contatos).
- Espaçamento: grid de 4, degraus `1 2 3 4 5 6 8 10 14` (4…56 px) e `px-screen` (20, margem de tela). `docs/design/espacamento.md`; `npm run check:spacing` deve passar.
- Sem glass, glow ou sombra, exceto o relevo tátil dos botões (`btn-tactile`, só `box-shadow`, sem gradiente; DESIGN.md "Botões"). Ícones: `@phosphor-icons/react` (regular; `fill` no estado ativo).

## Convenções
- Contraste AA nos textos. `text-3` só para placeholder e desabilitado.
- Comandos: `npm run dev`, `npm run build` (+ `npx next start -p 3100`), `npx eslint src` (0 erros), `npm run check:spacing` e `npm run check:radius`. Capturas antigas ficam em `docs/audit/`.
- `/division-tag` (página de lista de espera) ainda usa Bricolage e cores próprias; não faz parte do perfil.
- `/lab/capas` é uma tela de seleção das capas (grade por grupo; clicar troca a prévia do topo); só existe com `NEXT_PUBLIC_PALETTE_SWITCHER=true`.
