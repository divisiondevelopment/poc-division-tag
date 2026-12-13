# Crachá v3.4: relatório

Polimento visual em `src/components/badge/`. Mudanças fora da pasta, pedidas na tarefa: `companyLogo` em `src/types/index.ts`, no mock do tiago e na passagem de props de `profile-card.tsx` e `lab/badge/page.tsx`; asset em `public/mock/`.

## O que mudou
- **Física:** arraste ±38° → ±16°; impulso de entrada 140 → 67 °/s (pico ~4°); oscilação de scroll ±7° → ±4°. Molas e flip inalterados.
- **Limite efetivo no mobile:** a 375 px, ±16° joga as quinas do crachá para fora do viewport (medido: −68 px e 443 px). Para cumprir "nenhuma borda sai do viewport", o limite do arraste é `min(16°, ângulo em que a quina inferior ainda cabe)`, calculado no `pointerdown` com a geometria real. A 375 px dá ~3,3°; em telas largas vale 16°. O impulso de entrada é reduzido na mesma proporção (sem isso o pico de ~4° passava 6 px da borda esquerda).
- **Hífen:** `nbHyphen` troca `letra-letra` por U+2011 só na renderização de cargo e empresa; os dados não mudam. "co-fundador" não quebra mais no hífen.
- **Logo:** `companyLogo?` no tipo e no mock do tiago (`/mock/division-development.svg`, placeholder branco). Canto superior direito, alinhado ao topo da foto (top 214 = 214), máx. 32×96, `object-fit: contain`. Sem logo o canto fica vazio (bernardo, leonardo). Não aparece no verso.

## Verificação (build de produção, `next build` + `next start`, Chrome headless, 375×812 @2x)
| Item | Resultado |
|---|---|
| Arraste máximo, 375 px | esquerda: crachá x = 0 a 355,9; direita: 19,1 a 375 (viewport 375). Nenhuma borda sai |
| Entrada (intro), 375 px | extensão 0,2 a 364,3, dentro do viewport |
| Primeira tela | crachá termina em y=458, chip logo abaixo, CTA fixo começa em y=740 |
| Frente × verso | mesma altura (271,7 px); QR e legenda 32 px / 32 px do topo e da base |
| Arraste CPU 4× (~370 frames, 3 execuções) | mediana 16,7 ms, p95 17,6–17,8 ms, máximo 22,5 a 34 ms (1 a 3 frames > 20 ms por execução) |
| Lint do projeto (`eslint src`) | 1 erro, anterior a esta tarefa: `profile-footer.tsx:21` (`<a href="/division-tag">`) |

### Frames acima de 20 ms (trace)
- 17–18 ms de uma `MajorGC` (V8 mark-compact) na thread principal, logo no início do arraste: causa dos frames de ~21–22 ms.
- Duas tarefas de ~45 ms sem JS, layout ou paint dentro: é a captura de tela (`Page.captureScreenshot`) feita por mim durante a pausa no ângulo máximo. O frame de 34 ms coincide com esse momento. Inferência pelo tempo e pela ausência de trabalho filho, não confirmada isoladamente.
- Nenhum frame lento ficou ligado a Layout ou a Recalculate Style.

## Capturas (`docs/audit/`)
`perfil-{tiago,bernardo,leonardo}-{375,1440}-v3-4.png`, `perfil-tiago-375-v3-4-verso.png`, `perfil-tiago-375-v3-4-angulo-max-esq.png`, `perfil-tiago-375-v3-4-angulo-max-dir.png`, `perfil-tiago-375-v3-4-arraste.png`.
