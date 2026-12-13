# Sistema de espaçamento: relatório

Documentação em `docs/design/espacamento.md`; tokens em `src/app/globals.css`; guarda em `scripts/check-spacing.mjs` (`npm run check:spacing`).

## Implementação
- `--space-1..9` (4…48) e os tokens semânticos (`--gutter 20`, `--gap-group 12`, `--gap-between 24`, `--gap-section 40`, `--gap-title 16`, `--sheet-top 32`, `--card-pad 20`, `--photo-inset 6`, `--row-pad 16`) como variables globais.
- Todos os `margin/padding/gap` de `cartao.module.css`, `modules.module.css` (Cartão), `exchange-light.module.css` e `badge.module.css` usam tokens. No Tailwind (Crachá, módulos do Crachá, troca escura) só restaram utilitários na escala 1–12; os valores fora dela (`gap-1.5`, `mt-0.5`, `px-4`→gutter etc.) foram trocados e os espaçamentos semânticos viraram `[var(--token)]`.
- Guarda: falha se achar `px` literal em margin/padding/gap nos CSS, ou utilitário de espaçamento arbitrário/fora da escala nos TSX. Passa.
- Cartão: altura pelo conteúdo, mínimo 220 (sem altura derivada da foto); foto com recuo 6 nos 4 lados; empresa no pé com no mínimo 24 do cargo; folha sem sobreposição (CTAs → folha = 24, com o raio da folha sobre a faixa escura para os cantos mostrarem o fundo escuro).
- Crachá: margem lateral 20 (largura do crachá = viewport − 40, máx. 400), CTAs/ações/seções com 20; chip → CTAs 12; CTAs → ações 24; ações → seções e entre seções 40; título → conteúdo 16.

## Medido em produção (`next start`, Chrome headless; px)
| Distância | Token | bernardo 375 | bernardo 1440 | leonardo 375 | leonardo 1440 | tiago 375 (Crachá) | tiago 1440 (Crachá) |
|---|---|---|---|---|---|---|---|
| Margem esq./dir.: cartão ou crachá | 20 | 20 / 20 | col. 520 centrada (472,5) | 20 / 20 | col. 520 (472,5) | 20 / 20 | 2 colunas |
| Margem: CTAs | 20 | 20 / 20 | col. | 20 / 20 | col. | 20 / 20 | 2 colunas |
| Margem: títulos da folha / ações / seções | 20 | 20 | col. | 20 | col. | 20 / 20 / 20 | 2 colunas |
| Cartão → CTAs / chip → CTAs (Crachá) | 12 | 12 | 12 | 12 | 12 | 12 | 12 |
| Entre os CTAs | 12 | 12 | 12 | 12 | 12 | 12 | 12 |
| CTAs → folha (Cartão) / CTAs → ações (Crachá) | 24 | 24 | 24 | 24 | 24 | 24 | n/a (colunas) |
| Topo da folha → 1º título | 32 | 32 | 32 | 32 | 32 | n/a | n/a |
| Título → conteúdo | 16 | 16 (8 seções) | 16 | 16 (2) | 16 | 16 (6) | 16 (6) |
| Entre seções | 40 | 40 (7) | 40 | 40 (1) | 40 | 40 (5) + 40 ações → 1ª seção | 40 + 40 |
| Gap dos grids (redes, destaques) | 12 | 12 / 12 | 12 / 12 | 12 | 12 | n/a | n/a |
| Padding vertical das linhas (Cartão) | 16 | 16/16 | 16/16 | 16/16 | 16/16 | n/a | n/a |
| Recuo da foto (topo/dir./base) | 6 | 6/6/6 | 6/6/6 | 6/6/6 | 6/6/6 | n/a | n/a |
| Padding do texto do cartão (borda → texto) | 20 | 20 | 20 | 20 | 20 | n/a | n/a |
| Altura do cartão / crachá | ≥ 220 | 220 | 220 | 220 | 220 | 222,8 | 220 |
| Cargo → empresa (mín. 24) | 24 | 38,3 | 54,4 | sem cargo | sem cargo | n/a | n/a |
| `scrollWidth` = largura da janela | | 375 | 1425 (=1440 − barra) | 375 | 1425 | 375 | 1425 |

## Foto do bernardo
O cálculo do enquadramento (modelo de `object-position` + `scale` com origem no ponto de foco) bateu com a medição: o exemplo `{50, 18, 1.35}` deixava **0% livre a 375 e cortava a testa a 1440**. A foto-fonte só tem 4,6% de margem acima da cabeça, então o zoom parte do topo: com `{x:50, y:0, zoom:1.8}` o espaço livre acima do cabelo, medido nas capturas do recorte, é **8,4% a 375 e 12,1% a 1440** (≥ 8%).

## Decisões e desvios
- **Nome do cartão:** `font-size: min(34px, 8.6vw)`. Com margem de 20 (cartão de 335) a coluna de texto ficou 5 px mais estreita e "Mesquita" a 34/800 quebrava no meio da palavra; a 375 o nome sai com ~32 px, e a partir de ~395 px de largura volta a 34.
- **Cartão nos 375:** a altura caiu de ~245 para o mínimo de 220; o cargo ainda tem 38 px de distância da empresa.
- **Topo do texto do crachá:** 36 → 32 (36 não está na escala; continua abaixo do furo, que termina em y=26).
- `--photo-inset: 6` é a única exceção da escala (definição do token). Geometria (`--hang`, `--strap`, `--overlap`, `--badge-offset`) fica fora do sistema e está listada na documentação.
- No Crachá o indicador do carrossel (galeria/vídeos) fica 16 abaixo do trilho (o gap do título), não 12.
- `lint` do projeto: 0 erros.

## Capturas (`docs/audit/`)
`perfil-{bernardo,leonardo,tiago}-{375,1440}-espacamento.png`, `perfil-{bernardo,leonardo,tiago}-375-espacamento-completa.png`, `troca-modal-375-espacamento.png` (modal claro do Cartão; igual ao anterior).
