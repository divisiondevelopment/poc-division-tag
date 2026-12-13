# Crachá v4 + página: relatório

## O que mudou
- **Fonte:** General Sans → Geist (`next/font/google`, 400/500/600/800) em `src/fonts/geist.ts`, usada no perfil e no lab. Arquivos da General Sans (woff2, licença, `general-sans.ts`) removidos: nada mais os usava.
- **Crachá, frente:** duas colunas. Foto 40% × 100%, sangrando em cima, à esquerda e embaixo (cortada pelo raio do crachá), `cover` / `center top`. Coluna de texto com padding 20 (topo 36, ver abaixo): nome 28/800, ls −0,03em, lh 1,0, até 2 linhas; "{cargo} na {empresa}" 14/400 em ice 75%, até 3 linhas, U+2011 mantido; logo no pé da coluna (24 px de altura). Rótulos CARGO/EMPRESA removidos. Altura pelo conteúdo, mínimo 220 (frente = verso = 220 px nos três perfis a 375).
- **Furo do cordão:** fica no centro e cai na coluna de texto (começa em 40%). A 375 a foto termina 12 px antes do furo; no desktop (360) ≈ 13 px. Escolhi isso em vez de deslizar a foto porque mantém a foto sangrando por inteiro; o preço é o topo da coluna de texto com 36 px (e não 20) para o nome passar do furo (y 14–26).
- **Física:** arraste ±10° em todas as larguras; cálculo geométrico do v3.4 removido; swing de entrada com pico ~4° (67 °/s). `overflow-x: clip` na cena abaixo de 1024 px (no desktop a coluna é estreita e o recorte cortaria o crachá; a página já corta em x).
- **CTAs** logo abaixo do chip, na largura do crachá, lado a lado (1fr 1fr), 52 px, raio 16: "Trocar contato" (`#174EBC`) e "Salvar contato" (superfície opaca). Handlers reaproveitados. CTA fixo branco, esmaecimento e espaço reservado removidos; "Trocar" saiu da linha circular.
- **Seções:** "Sobre" (texto direto no fundo), "Redes", "Contato" (telefone `+55 (51) 9582-9213`, e-mail, endereço quando existem; ícone Phosphor bold, seta à direita; `tel:`/`mailto:`/Maps). Linha circular: WhatsApp, Ligar, E-mail (+ Maps).
- **Logo oficial:** não havia arquivo novo em `public/mock/`; o placeholder `division-development.svg` foi mantido.

## Verificação (`next build` + `next start`, Chrome headless 375×812 e 1440×900 @2x)
| Item | Resultado |
|---|---|
| Arraste máximo a 375 (esq. e dir.) | `scrollWidth` do documento = 375 = viewport: sem scroll horizontal. O crachá passa da borda (x −29,7 e 404,7), como pedido |
| Swing de entrada a 375 | x de −2,6 a 365,3 (passa ~3 px da borda por um instante; sem scroll) |
| Arraste CPU 4× | mediana 16,7 ms, p95 17,6 ms, máx. 28,9 ms, 1 frame > 20 ms (início do arraste; execuções anteriores: 20,4 ms) |
| CTAs a 375 | 165,5 × 52 cada, x 16 e 193,5 (12 de vão), alinhados às bordas do crachá |
| Contraste (cálculo WCAG) | descrição 7,9:1; nome 16,3:1; "Trocar contato" branco/#174EBC 7,4:1; "Salvar contato" 16,3:1; bio 10,6:1; rótulos das ações 7,7:1. A seta decorativa das linhas de contato (ice 50%) tem 4,3:1 |
| Lint (`eslint src`) | 1 erro anterior à tarefa: `profile-footer.tsx:21` |

O frame de 28,9 ms não foi investigado em trace nesta rodada; nas rodadas do v3.4 os frames lentos vieram de GC e da captura de tela.

## Capturas (`docs/audit/`)
`perfil-{tiago,bernardo,leonardo}-{375,1440}-v4.png`, `perfil-{tiago,bernardo,leonardo}-375-v4-completa.png`, `perfil-tiago-375-v4-verso.png`, `perfil-tiago-375-v4-angulo-max-{esq,dir}.png`, `perfil-tiago-375-v4-arraste.png`.
