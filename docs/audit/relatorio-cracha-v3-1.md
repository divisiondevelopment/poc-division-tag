# Crachá v3.1: relatório

Só visual, em `src/components/badge/`. Material (gradiente, grão, filete), rodapé, rótulos CARGO/EMPRESA, física, flip, chip e reduced motion mantidos.

## O que mudou
- **Proporção fixa de 0,68:** 270×397 no mobile e 300×441 no desktop. Saiu o cálculo de altura a partir do retrato.
- **Foto:** quadrada de 96 px, raio 18, borda 1 px de 12% por cima da imagem, `cover` / `center top`, à esquerda, 16 px abaixo da linha "DIVISION".
- **Selo holográfico:** no canto superior direito, alinhado ao topo da foto (`align-items: flex-start` na mesma linha), com o mesmo tamanho e comportamento. A faixa própria que ele ocupava saiu.
- **Nome:** 34/600, espaçamento −0,015em, até 2 linhas, ancorado acima dos campos. A sobra de altura fica entre a foto e o nome (`margin-top: auto` no nome).
- **Campos:** logo abaixo do nome, com 16 px entre a linha do nome e os rótulos; o rodapé ficou como estava.
- **Verso:** mesma proporção; QR e legenda centralizados verticalmente acima do rodapé.

Achado e corrigido na verificação: com `line-height` 1,08 a 34 px, o `overflow: hidden` do `line-clamp` cortava os descendentes ("g" de "Roglio"). O nome ganhou 4 px de `padding-bottom` dentro da área recortada, e a margem dos campos caiu de 16 para 12, então o espaço visual de 16 px se mantém.

## Verificação (build de produção)

| Item | Resultado |
|---|---|
| Pior caso (nome **e** cargo/empresa em 2 linhas; texto trocado no DOM, dados intactos) | nada cortado; sobra de **55 px** entre foto e nome a 375 e 99 px a 1440 |
| Perfis reais | sobra entre foto e nome: Tiago 92/136 px, Bernardo 55/119 px (nome em 2 linhas), Leonardo 112/156 px (sem cargo, EMPRESA na linha inteira), a 375/1440; nenhum texto ou conteúdo cortado |
| **375×812, primeira tela** | crachá termina em y=583 e chip em 643; topo do CTA fixo em **740**, então o crachá inteiro aparece acima do CTA (ver `perfil-tiago-375x812-primeira-tela-v3-1.png`) |
| Arraste, CPU 4× | **mediana 16,7 ms, p95 16,8, nenhum frame acima de 20 ms**; 0 Layout, 8 Paint |
| Selo | 0,40 em repouso → até 0,87 no arraste, gira junto; com reduced motion fica estático (0,40, 0°) |
| Contraste AA | rótulos ≥ 7,50:1, valores ≥ 8,60:1, nome ≥ 10,69:1, legenda do verso 8,11:1 |
| Lint | só o erro antigo de `profile-footer.tsx` (`<a href="/division-tag">`) |

## Capturas (`docs/audit/`)
- Página inteira (DPR 1):
  - `perfil-tiago-375-v3-1.png`, `perfil-tiago-1440-v3-1.png`
  - `perfil-bernardo-375-v3-1.png`, `perfil-bernardo-1440-v3-1.png` (nome em 2 linhas)
  - `perfil-leonardo-375-v3-1.png`, `perfil-leonardo-1440-v3-1.png` (sem cargo)
- Crachá do Tiago a 375×812 (DPR 2): `perfil-tiago-375-v3-1-frente.png`, `perfil-tiago-375-v3-1-verso.png`
- Primeira tela a 375×812 com o CTA fixo: `perfil-tiago-375x812-primeira-tela-v3-1.png`
