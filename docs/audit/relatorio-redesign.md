# Redesign visual do perfil: relatório

Escopo: só aparência. Hooks, handlers, eventos, rotas, dados e a abertura automática do modal (`?v=1`, 800 ms, `sessionStorage`) não foram alterados. As mudanças de lógica se limitam a mover o `handleShare` para uma função de módulo (mesmo corpo) para o botão de compartilhar poder viver fora do grid.

## O que mudou

**Tokens** (`src/app/globals.css`, `@theme`)
- Paleta: `brand #174EBC`, `highlight #9ECCFA`, `brand-deep #194184`, `navy #0A1730`, `ice #DDE8F9`.
- Neutros derivados: `ice-70`, `ice-50`, `line` (`rgb(221 232 249 / .12)`), `glass` (.06), `glass-strong` (.08), `scrim` (`rgb(10 23 48 / .7)`).
- Hover da primária: `color-mix(brand 80%, highlight)`. Pressed: `brand-deep`. `#1247A3` saiu do perfil.
- Tipografia: Bricolage Grotesque só no `h1` do nome (`font-display`); resto em Inter (`next/font`, `font-ui`). Escala 32 / 18 / 15 / 13 (`text-name/role/body/caption`).
- Raios: 24 card, 16 botões e itens, 12 campos, `rounded-full` avatar e pílulas. Espaçamento só em 4/8/12/16/24/32/48. Alturas: botão 52, campo 48, quick action 56, linha de link 56, ícone 40.
- Zero hex nos arquivos do perfil. Única exceção: `src/lib/tokens.ts` (`QR_FG`, `QR_BG`), porque o `qrcode.react` não resolve `var(--x)` em atributos SVG.

**Fundo e marca**
- `#0A1730` em tela cheia, brilho radial de `#174EBC` (42%) atrás do avatar e um segundo, mais fraco (28%), no rodapé, em CSS puro, sem imagem.
- Logo decorativo removido. A marca ficou no rodapé (13 px).

**Card (vidro)**: `bg glass`, borda `line`, `backdrop-blur 20px`, raio 24, padding 24, 420 px, coluna única. Ordem: avatar 96 (anel 2 px `brand`, respiro 4 px) → nome → cargo · empresa → bio → ações.

**Ações**: "Salvar contato" primária (52, `brand`); "Trocar contato" em vidro; quick actions 56 px com rótulo 13 px abaixo; links em linhas de 56 px (ícone, rótulo, seta, divisor `line`). Ícones todos a 20 px, traço 1.75. Compartilhar virou botão de ícone no topo do card. Foco visível `#9ECCFA` 2 px em tudo que é clicável (regra única em `.profile-root`).

**Modal e tela de troca**: mesmo vidro sobre `#0A1730`, overlay `scrim` + blur 8 px, campos 48 px / raio 12 / borda `line` / foco `highlight`, mesmos botões, mesmo painel de QR (a tela de troca agora reutiliza `QrPanel`).

**Desktop ≥ 1024 px**: card (420) + painel de QR (flex-1) em vidro, mesma altura, gap 32, conjunto de 900 px centralizado. QR em fundo branco, raio 16, legenda "Aponte a câmera para salvar meu contato". Abaixo de 1024 o QR fica abaixo do card (como antes).

**Movimento**: fade + 8 px, 300 ms, escalonado a cada 60 ms por bloco; hovers com `transition-colors` (150 ms). `prefers-reduced-motion` desliga a animação e zera as transições (verificado: `animation-name: none`).

## Verificação
- `tsc` e `npm run build`: passam.
- `eslint src`: **1 erro que já existia no HEAD** (`<a href="/division-tag">` em `profile-footer.tsx`, regra `no-html-link-for-pages`). Não corrigi porque trocar por `<Link>` muda a navegação (de carga completa para client-side). Nenhum erro novo.
- Sem overflow horizontal em nenhum dos 9 cenários (3 perfis × 3 larguras). Sem erros de console (o 503 de `/api/events` é esperado sem `SHEETS_WEBAPP_URL`).
- Contraste (calculado sobre o fundo efetivo, incluindo vidro sobre o brilho):

| Texto | Fundo | Razão |
|---|---|---|
| `ice` | pior caso: vidro sobre brilho | 8,83:1 |
| `ice-70` (cargo, bio, legendas, rodapé) | vidro sobre brilho | 5,21:1 |
| `ice-70` (placeholder) | campo sobre card sobre brilho | 4,57:1 |
| `ice-70` | modal (vidro sobre navy) | 6,80:1 |
| `highlight` (asteriscos, foco) | pior caso | 5,47:1 |
| branco sobre `brand` / hover / pressed | | 7,36 / 5,36 / 9,86:1 |

  Todos ≥ 4,5:1.
- Foco medido: `outline 2px solid rgb(158,204,250)`.

## Desvios da spec
- **Texto secundário a 50% não foi usado.** `#DDE8F9` a 50% dá 4,44:1 no navy, 4,08:1 sobre vidro e 3,28:1 sobre o brilho, ou seja, reprova AA. Placeholder e rodapé usam 70%. O token `ice-50` existe, mas só para elementos que não são texto (seta dos links, ponto separador).
- **Ícones de marca:** o `lucide-react` v1 não tem LinkedIn, GitHub nem Instagram. Foram desenhados em `profile/icons.tsx` no mesmo estilo (traço, 20 px, 1.75). WhatsApp usa `MessageCircle` do Lucide, que não é o logo da marca.
- Asterisco de campo obrigatório: era vermelho `#DC2626` (reprova contraste no escuro); virou `highlight`.

## Pulado por depender de lógica ou conteúdo
- **Ligar e Email** (quick actions): não existem hoje; criá-los é comportamento novo (`tel:`, `mailto:`).
- **Botão "Meu QR Code"**: não existe e exigiria novo diálogo. No mobile o painel de QR continua abaixo do card.
- **"Visitar Site"** não está na spec. Mantive a ação (era um botão) como a primeira linha da lista de links. No mock, ela duplica a linha "Website".
- **Quebra "co-/fundador"** no cargo do Tiago: depende do texto do dado (hífen), não de estilo.
- **Foco, `role="dialog"`, foco inicial e armadilha de foco no modal:** pertencem à lógica de acessibilidade e não foram tocados. Só o foco visual foi tratado.
- O e-mail digitado na tela de troca continua sem ir no evento `envio` (achado da auditoria; é lógica).
- Fontes: o `<html>` mantém `bricolage.className` para não alterar `/division-tag`; o Inter é aplicado só sob `.profile-root`.

## Outras notas
- A regra global `* { border-color }` foi movida para `@layer base`: fora de camada ela vencia as utilities (as bordas do vidro saíam brancas). `/division-tag` usa bordas com cor explícita, então não é afetado.
- `public/brand/division.png` ficou sem uso.
- Capturas de página inteira a 768/1440: o `fullPage` do Playwright perdia o painel de QR (artefato de captura; no navegador renderiza certo). Por isso as imagens usam o viewport ajustado à altura do documento.

## PNGs (`docs/audit/`, sufixo `-redesign`)
- `perfil-tiago-375-redesign.png`, `perfil-tiago-768-redesign.png`, `perfil-tiago-1440-redesign.png`
- `perfil-bernardo-375-redesign.png`, `perfil-bernardo-768-redesign.png`, `perfil-bernardo-1440-redesign.png`
- `perfil-leonardo-375-redesign.png`, `perfil-leonardo-768-redesign.png`, `perfil-leonardo-1440-redesign.png` (sem cargo)
- `perfil-375-modal-redesign.png`, `perfil-375-modal-solo-redesign.png`
- `perfil-375-trocar-contato-redesign.png`
- extra: `perfil-1440-trocar-contato-redesign.png`
