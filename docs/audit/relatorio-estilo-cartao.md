# Estilo "Cartão": relatório

## Arquitetura
- `UserProfile` ganhou `style?: 'cracha' | 'cartao'` (padrão `cracha`), `coverImage?` e `companyLogoDark?` (logo escuro para fundo claro). `?estilo=cracha|cartao` sobrescreve o campo (`shared/resolve-style.ts`).
- `src/components/profile/`: `shared/` (formatação, `useProfileActions` com salvar/trocar/compartilhar, formulário e modal de troca, tracker, estilos comuns), `styles/cracha/` (componentes atuais, só movidos) e `styles/cartao/` (novo). `profile-view.tsx` escolhe o estilo. A cena em `src/components/badge/` ficou onde estava (também é usada por `/lab/badge`).
- Tokens do Cartão em CSS variables sob `.root[data-style="cartao"]`. Fonte: Geist 400/500/800 (`src/fonts/geist-cartao.ts`).
- Mocks: tiago = cracha, bernardo = cartao com capa (`/mock/cover-escritorio.svg`, ilustração placeholder de fachada, não é foto), leonardo = cartao sem capa (fallback em gradiente).

## JS por estilo (build de produção, `next start`)
| Rota | Scripts | Raw | Gzip |
|---|---|---|---|
| Crachá (`/tiago`, `/bernardo?estilo=cracha`) | 12 | 848 KB | 260 KB |
| Cartão (`/bernardo`, `/leonardo`, `/tiago?estilo=cartao`) | 11 | 697 KB | 207 KB |

O Cartão não carrega a cena do crachá nem a biblioteca de QR (checado nos chunks). Primeira tentativa, com `next/dynamic` num Server Component, colocou os dois estilos no bundle de todas as páginas (261 KB gzip em tudo). Corrigi tornando `ProfileView` um client component: aí o `dynamic` separa os chunks. A base de ~207 KB é o runtime do Next/React, a troca de contato e os ícones.

## Verificação
- **Crachá do tiago × v4:** captura a 375×812 comparada pixel a pixel com `perfil-tiago-375-v4.png`: 0 pixels diferentes. A tarefa pedia comparação com o v3.4; comparei com o v4, que é o estado anterior a esta mudança.
- **Overflow:** `scrollWidth` = largura da janela em 375 (375/375) e em 1440 (1425, que é a janela menos a barra de rolagem de 15 px); nenhum elemento passa da borda, em bernardo, leonardo e tiago (`?estilo=cartao`).
- **Geometria a 375:** capa 300; cartão x=12, topo 230 (70 antes do fim da capa), 351×280; CTAs 12 px de cada lado, 52 de altura; folha começa 24 px depois dos CTAs e sobe sobre a faixa. A 1440: capa 360, coluna de 520 (cartão e CTAs de 496 + 12 de margem de cada lado).
- **Contraste (WCAG):** nome/texto 17,8:1; texto secundário (65%) 5,6:1; bio (70%) 6,7:1; ícones de lista 6,7:1; botão "Trocar contato" 7,4:1; ícones de rede (#174EBC sobre #EEF4FC) 6,7:1. **Rodapé a 50% dá 3,4:1 (reprova AA)**; usei 60% (4,7:1). A seta das linhas de contato fica em 50% (decorativa).
- **Lint (`eslint src`):** 1 erro, anterior à tarefa: `shared/profile-footer.tsx` (`<a href="/division-tag">`). O Cartão usa `next/link` e não adiciona erros.

## Desvios e decisões
- **Peso 600 nos CTAs:** o Cartão carrega só 400/500/800; "Trocar/Salvar contato" usam 500 (600 cairia no 800).
- **Rodapé a 60%** em vez de 50%, pelo contraste acima.
- **Folha em largura total** (cantos superiores arredondados na largura da página) com o conteúdo na coluna de 520, para o fundo abaixo ser branco até as bordas.
- **Sem cargo e sem logo** (leonardo): a empresa aparece só no pé do cartão em 15/800; a frase não repete a empresa.
- **Troca de contato:** o overlay de troca é o mesmo do Crachá (tema escuro), compartilhado entre os estilos.
- `Redes`: o grid mantém 5 colunas; com 3 ou 4 links ficam colunas vazias à direita.

## Capturas (`docs/audit/`)
`perfil-{bernardo,leonardo}-{375,1440}-cartao.png` (+ `-completa`), `perfil-tiago-375-cartao-via-param.png` (+ `-completa`), `perfil-tiago-375-cracha-v5.png` (+ `-completa`).
