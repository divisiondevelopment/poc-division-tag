# Sistema de espaçamento

Vale para os dois estilos (Crachá e Cartão), os módulos e a troca de contato. Os tokens são CSS variables globais em `src/app/globals.css` (`:root`).

## Regra
| Onde | Valor | Token |
|---|---|---|
| Dentro de um grupo (itens de um grid, entre os dois CTAs, cartão → CTAs) | **12** | `--gap-group` |
| Entre grupos (CTAs → folha, CTAs → ações) | **24** | `--gap-between` |
| Entre seções | **40** | `--gap-section` |
| Margem lateral | **20** | `--gutter` |

**Não usar valores de espaçamento fora dos tokens.** `npm run check:spacing` falha, listando arquivo e linha, se houver `px` literal em `margin`/`padding`/`gap` nos CSS dos perfis (`src/components/profile`, `src/components/badge`) ou utilitário Tailwind de espaçamento fora da escala ou com `px` arbitrário.

## Escala
`--space-1..9` = 4, 8, 12, 16, 20, 24, 32, 40, 48 px (no Tailwind: `1, 2, 3, 4, 5, 6, 8, 10, 12`).

## Tokens semânticos
| Token | Valor | Uso |
|---|---|---|
| `--gutter` | 20 | margem lateral de tudo |
| `--gap-group` | 12 | dentro de um grupo; entre CTAs; gaps de grids e carrosséis |
| `--gap-between` | 24 | entre grupos; CTAs → folha; mínimo entre cargo e empresa no cartão |
| `--gap-section` | 40 | entre seções |
| `--gap-title` | 16 | título → conteúdo |
| `--sheet-top` | 32 | topo da folha → primeiro título |
| `--card-pad` | 20 | padding interno do cartão/crachá (da borda do cartão ao texto) |
| `--photo-inset` | 6 | recuo da foto no cartão, igual nos 4 lados (única exceção da escala: metade de 12) |
| `--row-pad` | 16 | padding vertical das linhas de lista |

### Fora do sistema (geometria, não é espaçamento)
`--hang`, `--strap` (posição do pêndulo e do cordão, `badge.module.css`), `--overlap` (o cartão começa 70 antes do fim da capa), `--r-sheet` usado como sobreposição da folha e `--badge-offset` (alinha a coluna do desktop ao topo do crachá). Valem como `var()`, não como `px` literal, então passam na guarda; não os use para espaçar conteúdo.

## Cartão (mobile, 375)
```
┌────────────── capa 300 ──────────────┐
│                                [share]│
│                                       │
│  ┌──────── cartão (≥220) ────────┐   │  ← 20 ┃ cartão ┃ 20
│  │ 20  Nome 34/800    ┌6┬─────┐ │   │     (começa 70 antes do fim da capa)
│  │     cargo na emp.  │ foto  │ │   │     foto: recuo 6 nos 4 lados
│  │     ↕ ≥24          │       │ │   │
│  │ 20  empresa (pé)   └───────┘ │   │
│  └───────────────────────────────┘   │
│               ↕ 12                    │  cartão → CTAs
│  [ Trocar contato ]↔12[ Salvar ]      │  CTAs 52, 20 de cada lado
│               ↕ 24                    │  CTAs → folha
├───────── folha branca ───────────────┤
│               ↕ 32                    │  --sheet-top
│  Sobre                                │  20 de margem
│               ↕ 16                    │  título → conteúdo
│  texto…                               │
│               ↕ 40                    │  entre seções
│  Redes                                │
│               ↕ 16                    │
│  [▢]↔12[▢]↔12[▢]↔12[▢]↔12[▢]          │  grids: gap 12
│               ↕ 40                    │
│  Contato                              │
│               ↕ 16                    │
│  ▫ ↕16 valor ↕16  ›                   │  linhas: 16 verticais
└───────────────────────────────────────┘
```
Desktop (≥ 1024): os mesmos tokens dentro da coluna de 520 (cartão, CTAs e folha com 20 de margem interna); a folha vira a coluna, com a faixa escura continuando dos lados.

## Crachá (mobile, 375)
```
        │ cordão │
   ┌────────────────────────┐
20 │ crachá (≥220)          │ 20      texto: 20 da borda; topo 32 (abaixo do furo)
   └────────────────────────┘
            ↕ 24               crachá → chip (--gap-between)
         ( Ver QR )
            ↕ 12               chip → CTAs
   [ Trocar contato ]↔12[ Salvar contato ]   20 de cada lado
            ↕ 24               CTAs → ações
        (WhatsApp) (Ligar)
            ↕ 40               ações → seções
   Sobre            ← 20 de margem
            ↕ 16
   texto…
            ↕ 40
   Redes / Destaques / FAQ / Vídeos / Contato   (blocos com gap 12)
```
No desktop o crachá e os CTAs ficam na coluna da esquerda e as seções na da direita; mesmos valores.

## Medido em produção (375 e 1440)
Ver `docs/audit/relatorio-espacamento.md`.
