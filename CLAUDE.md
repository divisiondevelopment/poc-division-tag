@AGENTS.md

# Division Tag: perfil digital

Página pública `/[username]` (dados em `src/lib/mock-profile.ts`). Pt-BR, mobile first. Um único visual, definido pelo design system do app (Paper: "Division Tag - App Design System").

## Estrutura da página
Mobile: barra superior (logo da empresa, compartilhar, QR) → card hero (raio 32, gradiente `brand` → `accent-deep` a 135°, foto, nome, cargo, empresa) → "Salvar contato" (gera vCard, mostra toast) → "Trocar contato" (bottom sheet) → grade 2x2 de tiles (WhatsApp, Ligar, Email, Localização; só os que têm dado) → Links → Sobre → módulos de conteúdo → rodapé. A partir de `lg`: coluna do perfil de 440 px e, ao lado, painel `surface` com o QR grande.
Compartilhar e QR abrem o mesmo sheet (QR, copiar link, compartilhar). Nenhum sheet abre sozinho.

- `src/components/profile/`: `profile-view.tsx` (página), `exchange-sheet.tsx`, `share-sheet.tsx`, `qr-code.tsx`, `actions.ts` (vCard, copiar, compartilhar), `format.ts`, `event-tracker.tsx`.
- Módulos de conteúdo: `modules?: ProfileModule[]` no perfil (`src/types/index.ts`): `featured`, `gallery`, `faq`, `videos`, `map`. Renderizados em `components/profile/modules/` na ordem do array, depois de "Sobre", só se tiverem conteúdo. Destaques usam `QuickTile`, o botão do mapa usa `ButtonLink`; vídeos usam lite embed (o iframe `youtube-nocookie` só nasce depois do toque); mapa é imagem estática + link do Google Maps.
- `src/components/ui/`: `Button` e `ButtonLink` (primary/secondary/disabled), `IconButton`, `QuickTile`, `LinkRow`, `BottomSheet`, `Toast` (+ `useToast`), `Input`.
- Cor da empresa: `--color-brand` (padrão `#174EBC`) pinta o hero e o botão principal. `profile.brandColor` a sobrescreve por perfil: `src/lib/brand.ts` escolhe o texto sobre a cor por contraste (branco ou `primary`, mínimo 4,5:1 nos dois extremos do gradiente, `--color-on-brand`) e deriva o fim do gradiente (`--color-brand-deep`). `npm run check:brand` testa #174EBC, #F5C518 e #0A1730.

## Tokens (`src/app/globals.css`, `@theme`)
As cores, os tamanhos de texto e os raios padrão do Tailwind foram zerados: só existem os tokens abaixo.
- Cores: `bg #FFFFFF`, `surface #F3F6FB`, `surface-tint #DDE8F9`, `highlight #9ECCFA`, `primary #0A1730`, `accent #174EBC`, `accent-deep #194184`, `text-2 #5A6478`, `text-3 #98A1B2`, `border #E4E9F2`, `success #1F9D55`, `danger #D93B3B`, `brand`.
- Raios: `rounded-chip` 12, `rounded-input` 16, `rounded-card` 24, `rounded-hero` 32, `rounded-full` (botões, avatares). Cards sem borda.
- Texto (Geist 400/500/600 via `next/font`): `text-display` 34/38 600 -3%, `text-title` 28/32, `text-section` 20/26, `text-body` 16/24, `text-secondary` 14/20, `text-caption` 12/16 500.
- Espaçamento: grid de 4, degraus `1 2 3 4 5 6 8 10 14` (4…56 px) e `px-screen` (20, margem de tela). `docs/design/espacamento.md`; `npm run check:spacing` deve passar.
- Sem glass, glow ou sombra. Ícones: `@phosphor-icons/react` (regular; `fill` no estado ativo).

## Convenções
- Contraste AA nos textos. `text-3` só para placeholder e desabilitado.
- Comandos: `npm run dev`, `npm run build` (+ `npx next start -p 3100`), `npx eslint src` (0 erros) e `npm run check:spacing`. Capturas antigas ficam em `docs/audit/`.
- `/division-tag` (página de lista de espera) ainda usa Bricolage e cores próprias; não faz parte do perfil.
