# Perfil com crachá: relatório

Integração do crachá do lab ao perfil `/[username]`, no sistema de referência Revolut: gradiente com função, superfícies opacas, padrão único de ações e um CTA dominante. Mudança só visual: os handlers de salvar contato (vCard), troca de contato (modal e tela), compartilhar, WhatsApp e Maps, os eventos (`scan`/`envio`/`pulou`), as rotas e os dados não mudaram.

## O que mudou

**0. Componentização e fontes**
- A cena do crachá saiu de `app/lab/badge/` para `src/components/badge/` (`badge-scene.tsx` e `badge.module.css`). `/lab/badge` e o perfil usam o mesmo componente; o lab só define o próprio fundo (fixo), o hero e as notas (`app/lab/badge/page.module.css`).
- General Sans (`src/fonts/general-sans.ts` e woff2) é a fonte do perfil inteiro, incluindo modal e tela de troca. O perfil carrega só 3 woff2 (400/500/600).
- O Inter saiu do projeto. A Bricolage saiu do layout raiz e passou a ser carregada só em `/division-tag`, que continua igual (verificado: `h1` em Bricolage).
- Ícones: Phosphor em todo o perfil. Removidos `lucide-react` (dependência), `profile/icons.tsx` (marcas desenhadas à mão), `profile/qr-panel.tsx` e `lib/tokens.ts`, que ficaram sem uso.

**1. Polimento do crachá**
- Wordmark "DIVISION" em `#9ECCFA` a 55%, com 24 px de respiro acima (frente e verso).
- Cordão: cada "DIVISION" é ancorado pelo fim (`textAnchor="end"`) 6 px acima da ponteira, então a palavra mais próxima do fecho aparece sempre inteira. Para caber no mobile, o cordão foi de 112 para **128 px** (no desktop continua com 140).
- Mosquetão trocado por argola em D + giratório + lobster clasp (gatilho e gradiente metálico) + argola inferior, cuja barra continua passando pelo furo.
- Frase de dica removida; só o chip "Ver QR"/"Ver frente".

**2. Página (mobile)**
- Fundo: gradiente `#174EBC → #0A1730 (40%) → #05080F` no próprio container, rolando com a página. O overscroll fica `#05080F`.
- Ordem: crachá (cordão entrando pelo topo) → chip → ações → bio → links → rodapé.
- **Ações:** círculos de 56 px na superfície opaca `color-mix(#0A1730 80%, #194184)` = `#0D1F41`, ícone Phosphor `fill` branco de 24 px, rótulo 13 px a 70%. Ordem WhatsApp, Ligar (`tel:`), E-mail (`mailto:`), Trocar (handler existente); só aparecem as que têm dado. Até 4 ficam centralizadas; com 5, distribuídas.
- **Bio:** bloco opaco, raio 20, padding 20, 15 px a 85%. Não aparece se vazia (Leonardo).
- **Links:** lista agrupada no mesmo bloco, linhas de 60 px, ícone da marca (Phosphor `fill`) num círculo de 36 px `#174EBC`, rótulo 15/500, sem seta, separadores `rgba(221,232,249,.08)` só entre itens. A linha "Visitar Site" foi removida; o site continua via "Website".
- **Rodapé:** "Powered by Division Development", 13 px a 50%.
- **CTA "Salvar contato":** pílula branca, navy 16/600, 56 px, ícone `UserPlus` à esquerda, fixo no rodapé com `safe-area`, 16 px de cada lado. Um esmaecimento `#05080F` atrás separa o CTA do conteúdo, e o fim da página reserva 96 px + safe-area.
- **Compartilhar:** círculo de 40 px na superfície opaca, no canto superior direito da página.

**3. Desktop (≥ 1024)**: duas colunas, máximo de 960 px. À esquerda, a cena do crachá, sticky com o cordão saindo do topo da viewport. À direita, ações, CTA (em fluxo), bio, links e rodapé, alinhados ao topo do crachá. O painel de QR separado foi removido.

**4. Troca de contato (modal e tela)**: diálogo opaco `#0A1730` com borda de 12%; campos de 48 px, raio 12, na superfície opaca com borda `rgba(221,232,249,.12)` e foco `#9ECCFA`; CTA em pílula branca; overlay `rgba(10,23,48,.7)` com blur. Hooks, máscaras, validação e eventos ficaram idênticos.

## Verificação (build de produção, Chrome)

| Item | Resultado |
|---|---|
| Overflow horizontal | nenhum nos 9 cenários (3 perfis × 375/768/1440) |
| Contraste AA (pixel real: texto escondido, fundo capturado, pior pixel da área dos glifos) | **0 falhas nos 9 cenários.** Piores casos: rótulos das ações 6,53:1 (desktop, sobre o azul), bio 9,8:1, links 13,2:1, CTA 17,8:1, cargo no crachá 5,21:1, **rodapé 4,51:1** |
| Modal (375) | abre sozinho com `?v=1`; General Sans; campos 48 px / raio 12 / borda 12%; foco com contorno e borda `#9ECCFA`; CTA branco 56 px |
| Arraste vs. scroll (gestos de toque sintetizados via CDP, que respeitam `touch-action`) | toque vertical começando **no crachá** rolou a página 301 px; toque horizontal girou o crachá até 24,5°, sem scroll horizontal e sem flip |
| CTA fixo vs. conteúdo (rolado até o fim, 375) | último link social termina 100 px acima do CTA; o último link do rodapé, 24 px acima; ambos clicáveis (`elementFromPoint`) |
| CTA vs. coluna | 375: 16 px de cada lado; 768: mesma largura da coluna (448); 1440: em fluxo (424) |
| **Arraste, CPU 4×** | 223 frames, **mediana 16,7 ms, p95 16,8, nenhum acima de 20 ms**; 0 Layout, 0 long tasks |
| Fontes | `/tiago`: só General Sans (3 woff2); `/division-tag`: Bricolage; `/lab/badge`: General Sans, sem a dica |

## Peso de JS da rota (gzip nível 9, chunks referenciados no HTML)

| Rota | Antes | Depois |
|---|---|---|
| `/tiago` | 193,5 KB gz (650,6 KB) | **255,4 KB gz (837,6 KB): +61,9 KB gz (+32%)** |
| `/lab/badge` | 239,7 KB gz | 239,7 KB gz |
| `/division-tag` | 184,6 KB gz | 184,6 KB gz |

O acréscimo é quase todo o chunk do crachá (58,1 KB gz: Motion, Phosphor, `qrcode.react`, cena). O `lucide-react` saiu do bundle.

Uma opção para reduzir o peso, não aplicada: carregar a cena via `next/dynamic` depois do primeiro paint. Isso troca peso inicial por risco de CLS e de atraso no LCP, porque o crachá é o elemento principal do topo.

## Decisões e desvios
- **Maps mantido:** a spec lista WhatsApp, Ligar, E-mail e Trocar. Mantive Maps como 5º quando o perfil tem `location` (Bernardo), para não remover uma ação que existia; é uma linha em `action-grid.tsx` se for para tirar.
- **"O que é o Division Tag?" mantido no rodapé**, mesmo estilo do "Powered by". É o único caminho do perfil para `/division-tag`.
- **WhatsApp sem telefone:** antes aparecia desabilitado; agora não aparece, pela regra "só as que tiverem dado".
- **Margem do rodapé:** a 50% ele passa AA com 4,51:1, no limite. Qualquer escurecimento do fundo ou fonte menor reprova; 55% daria ~5,1:1.
- **Contraste do wordmark:** "DIVISION" a 55% sobre `#194184` dá ~2,9:1. É logotipo, e a WCAG isenta logotipos da exigência de contraste.
- **Tablet:** a 768 px o CTA fixo usa a largura da coluna (448 px) em vez da viewport inteira (a spec define só o mobile).
- **Tela de troca:** também perdeu o painel de QR do desktop, já que o QR está no verso do crachá.
- **Cordão no lab:** no mobile, `/lab/badge` também ficou com o cordão de 128 px, porque a cena é compartilhada.
- **Lint:** o único erro de `eslint src` continua sendo o antigo `<a href="/division-tag">` em `profile-footer.tsx`. Não troquei por `<Link>` porque isso mudaria a navegação.
- **Componentes sem uso:** `components/ui/button`, `card`, `badge` e agora `separator` seguem no repositório. Não removi, porque não estavam no escopo.

## Capturas (`docs/audit/`, página inteira, DPR 1)
- `perfil-tiago-375-crachá.png`, `perfil-tiago-768-crachá.png`, `perfil-tiago-1440-crachá.png`
- `perfil-bernardo-375-crachá.png`, `perfil-bernardo-768-crachá.png`, `perfil-bernardo-1440-crachá.png` (5 ações, bio, GitHub)
- `perfil-leonardo-375-crachá.png`, `perfil-leonardo-768-crachá.png`, `perfil-leonardo-1440-crachá.png` (sem cargo, sem bio)
- `perfil-375-modal-crachá.png`
- `perfil-375-trocar-contato-crachá.png` (extra)

Nas capturas de página inteira o CTA fixo aparece no fim, porque o viewport é ajustado à altura do documento; é a mesma posição de quando a página está rolada até o fim.
