# Crachá v2 (`/lab/badge`): relatório

Só visual. As molas (entrada, arraste/soltar, scroll, flip), o arraste, o toque e o `prefers-reduced-motion` ficaram iguais. Confirmação: o swing de entrada continua com pico de 8,39° e assenta em 1084 ms, idêntico à v1.

## O que mudou

| # | Pedido | Como ficou |
|---|---|---|
| 1 | Frente | Foto 88 px à esquerda, abaixo do furo (padding 24). Nome 28/600 e cargo/empresa 15/400 a 75% alinhados à esquerda, empurrados para o terço inferior (`margin-top: auto`). Wordmark "DIVISION" 400 em caixa alta, branco 90%, ocupando a largura útil numa linha. Linha divisória e "Division Tag" removidos. |
| 2 | Padrão | "D" de 48 px em grid reto de 60 px (sem rotação), 14%, centrado no crachá para os cortes nas bordas ficarem simétricos. Máscara `linear-gradient(#000 0%, transparent 55%)`: nome e rodapé limpos. |
| 3 | Cor | Frente `#174EBC → #194184` vertical. Verso mantém o tom escuro, com o mesmo padrão e wordmark. |
| 4 | Botões | Botões das faces removidos. Abaixo do crachá: dica + chip "Ver QR"/"Ver frente" (pílula 36 px, vidro com blur, Phosphor `QrCode`/`IdentificationCard`, foco `#9ECCFA`). O chip fica fora das faces, então **mantém o foco** após o flip; o rótulo é anunciado via `aria-live`. O toque no crachá continua virando. Depois do primeiro flip, a dica recolhe a largura (300 ms) e o chip re-centraliza. |
| 5 | Profundidade | `rotateY` (yaw) = −velocidade angular × 0,04, limitado a ±6° e suavizado por mola, somado ao `rotateY` do flip; 0 em repouso e em reduced motion. Borda de 1,5 px `rgba(221,232,249,.25)` (inset). Sombra projetada: caixa `#000` a 30%, blur 28 px, 22 px abaixo, girando em torno do mesmo pivô com ganho de 1,15×, o que a desloca na horizontal além do crachá. |
| 6 | Cordão | Fita de 36 px, "DIVISION" 13 px a 80%, ponteira maior. Mosquetão 1,29× maior (44×95); a pendurada (`--hang`) foi de 46 para 58 px para a barra continuar passando pelo furo. |
| 7 | Reflexo | Opacidade 0,35 em repouso, subindo até 1 com a velocidade (swing + 0,5 × flip, cheio a 200°/s), por mola. |

## Verificação (build de produção, Chrome)

| Item | Resultado |
|---|---|
| Arraste, CPU 4× | 223 frames, **mediana 16,7 ms, p95 16,7, máx 16,8, nenhum acima de 20 ms**; 0 Layout, 0 long tasks |
| Arraste, CPU 1× | igual (224 frames, 16,7 ms) |
| Yaw | até 5,2° num arraste rápido, 1,8° no swing de entrada; 0° em repouso; 0° em reduced motion |
| Reflexo | 0,35 em repouso; até 0,77 no arraste |
| Chip | 36 px de altura; Enter vira e o foco fica no chip; rótulo alterna |
| Toque no crachá | continua virando e desvirando; arraste não vira |
| Centralização após a dica recolher | centro do chip em 187,5 px, com viewport de 375 px |
| CLS | **0** (o recolhimento da dica acontece logo após input do usuário e fica fora do CLS; somando tudo: 0,0044) |
| Reduced motion | rotação 0 na entrada; flip por opacidade; transições da dica e do chip desligadas |

O custo extra por frame no arraste foi de ~130 para ~220 recálculos de estilo, porque yaw, reflexo e sombra também são escritos a cada frame. Repinturas (~95) e o tempo de frame não mudaram.

## Desvios
- **Tamanho do wordmark:** "DIVISION" em General Sans 400 mede 4,2525 em (medido na rota). Para ocupar a largura útil, a fonte fica em **52 px** no crachá de 280 px (mobile) e **59 px** no de 300 px (desktop), não ~44 px. Segui o critério "ocupar a largura útil numa linha"; o tamanho é `calc((largura − 48px) / 4,27)`, então acompanha o crachá.
- **Mídia já versionada:** além de entrar no `.gitignore`, os dois arquivos de mídia do commit anterior (`lab-badge-swing-flip.gif/.mp4`) foram retirados do índice com `git rm --cached` e continuam no disco. Sem isso, o `.gitignore` não teria efeito sobre eles.

## Capturas (`docs/audit/`)
- `lab-badge-375-frente-v2.png`, `lab-badge-375-verso-v2.png` (DPR 2)
- `lab-badge-1440-v2.png`
- `lab-badge-v2-swing-flip.mp4` (7,9 s; entrada → arraste → soltar → flip → volta): local, ignorado pelo git
