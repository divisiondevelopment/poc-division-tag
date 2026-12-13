@AGENTS.md

# Division Tag: perfil digital

Páginas de perfil `/[username]` (dados em `src/lib/mock-profile.ts`) com **dois estilos visuais**. Pt-BR, mobile first.

## Estilos
| Estilo | Visual | Onde fica |
|---|---|---|
| **Crachá** (`cracha`, padrão) | fundo azul-marinho, crachá pendurado por um cordão, físico (arraste, flip, QR no verso) | `src/components/profile/styles/cracha/` + a cena em `src/components/badge/` |
| **Cartão** (`cartao`) | capa + cartão branco sobreposto + folha branca | `src/components/profile/styles/cartao/` |

- **`shared/`** (`src/components/profile/shared/`): tudo que os dois estilos usam: `format.ts` (telefone, `nbHyphen`, vCard), `use-profile-actions.ts` (salvar, trocar, compartilhar), formulário e modal de troca de contato (`variant="dark" | "light"`), tracker de eventos, `resolve-style.ts`, `modules/` (carrossel, lite YouTube, tipos de conteúdo, renderer).
- **`profile-view.tsx`** é um client component que escolhe o estilo e carrega cada um com `next/dynamic` (por isso precisa ser client: em Server Component os dois entram no bundle). `src/app/[username]/page.tsx` só resolve o estilo e renderiza `ProfileView`.
- **Estilo do perfil:** campo `style?: 'cracha' | 'cartao'` (padrão `cracha`). `?estilo=cracha|cartao` na URL sobrescreve o campo (preview).
- **Regra:** o Cartão **não pode importar** a cena do crachá (`components/badge`, Motion, `qrcode.react`) nem nada de `styles/cracha/`. Isso mantém o JS do Cartão menor (~216 KB gzip contra ~269 KB do Crachá). `shared/` também não importa de nenhum dos estilos. Depois de mexer em imports, confira o JS por rota (build + `next start`; o Cartão não deve trazer `QRCodeSVG`/Motion).
- `/lab/badge` usa só a cena do crachá.

## Módulos de conteúdo
`modules?: ProfileModule[]` no perfil (`src/types/index.ts`): `featured`, `gallery`, `faq`, `videos`, `map`. Renderizados na ordem do array, só se tiverem conteúdo, entre "Redes" e "Contato". Dados e comportamento são compartilhados (`shared/modules/`); cada estilo entrega a sua "pele" (`ModuleSkin`) em `styles/<estilo>/modules/`. Vídeos usam lite embed (o iframe `youtube-nocookie` só nasce depois do toque); mapa é imagem estática + link do Google Maps.

Outros campos opcionais do perfil: `companyLogo` (claro, Crachá), `companyLogoDark` (escuro, Cartão), `coverImage` e `photoFocus {x, y, zoom}` (Cartão).

## Tokens
**Crachá** (tema Tailwind em `src/app/globals.css`, classes `.profile-root`/`.profile-bg`): `brand #174EBC`, `brand-deep #194184`, `navy #0A1730`, `ink #05080F`, `ice #DDE8F9`, `highlight #9ECCFA`; superfície opaca `#0D1F41` (navy 80% + brand-deep); raios 24 diálogo, 20 bloco, 12 campo; ícones Phosphor `bold` nas listas e `fill` nas ações. O material do crachá fica em `components/badge/badge.module.css`.

**Cartão** (CSS variables em `cartao.module.css`, escopo `.root[data-style="cartao"]`): folha `#FFFFFF`, bloco `#EEF4FC`, texto `#0A1730` (secundário 65%, corpo 70%), borda `rgba(10,23,48,.10)`, destaque `#174EBC`, faixa `#0A1730`; raios cartão 12, foto 8, botão 10, bloco 12, folha 24 (só o topo); ícones Phosphor `light` nas listas e `fill` só nos blocos de redes. A troca de contato clara usa `shared/exchange-light.module.css` (cores literais).

## Espaçamento
Escala e tokens em `docs/design/espacamento.md` (definidos em `src/app/globals.css`): 12 dentro de grupo, 24 entre grupos, 40 entre seções, 20 de margem lateral. **Não usar valores de espaçamento fora dos tokens** (no CSS use `var(--space-*)`/`var(--gap-*)`; no Tailwind, a escala `1…12` ou `[var(--token)]`). `npm run check:spacing` verifica isso e deve passar.

## Convenções
- **Fonte:** Geist via `next/font/google` (`src/fonts/geist.ts` no Crachá, 400/500/600/800; `geist-cartao.ts` no Cartão, 400/500/800). **Ícones:** `@phosphor-icons/react`.
- Contraste AA nos textos (ex.: texto a 50% sobre branco dá 3,4:1, não passa; use ≥ 60%). Nomes `ice-*`, `surface-opaque` etc. são do Crachá.
- Só `src/components/ui/avatar.tsx` sobrou de `ui/`; não recrie componentes genéricos sem uso.
- Comandos: `npm run dev`, `npm run build` (+ `npx next start -p 3100` para testar produção), `npx eslint src` (0 erros) e `npm run check:spacing`. Capturas e relatórios de cada versão ficam em `docs/audit/`.
