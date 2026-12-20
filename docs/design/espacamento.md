# Espaçamento

Grid de 4. A escala padrão do Tailwind v4 (`--spacing: 4px`) já é o grid; usamos só estes degraus:

| Utilitário | px | Uso |
|---|---|---|
| `1` | 4 | respiro mínimo (título + subtítulo) |
| `2` | 8 | ícone → rótulo, ações lado a lado |
| `3` | 12 | dentro de um grupo (botões empilhados, tiles) |
| `4` | 16 | título → conteúdo, padding horizontal de linhas |
| `5` | 20 | padding de tile |
| `6` | 24 | entre blocos do perfil, padding do hero |
| `8` | 32 | rodapé dos sheets |
| `10` | 40 | afastamentos grandes (painel do QR) |
| `14` | 56 | altura de botão e toast |

`--spacing-screen` (20 px, `px-screen`) é a margem de tela. `--spacing-gutter` (80 px, `gap-gutter`) é só o vão entre cartões do Modo Evento no lg (16 + seta de 44 + 16).

`npm run check:spacing` falha, listando arquivo e linha, se `src/components/profile`, `src/components/ui` ou `src/components/event` tiverem utilitário de margin, padding ou gap fora da escala e dos tokens `screen` e `gutter`. Valores arbitrários (`mt-[7px]`, `p-[var(--x)]`) são proibidos; a única exceção é `env(safe-area-inset-…)`. Controles baixos ganham área de toque com `.touch-target-24` (pseudo-elemento em `globals.css`), nunca com margem ou padding.
