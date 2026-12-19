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

`--spacing-screen` (20 px, `px-screen`) é a margem de tela.

`npm run check:spacing` falha, listando arquivo e linha, se `src/components/profile` ou `src/components/ui` tiverem utilitário de espaçamento fora da escala ou com `px` arbitrário.
