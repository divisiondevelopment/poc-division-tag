# Crachá v3 premium: relatório

Só visual, em `src/components/badge/`, que vale para o perfil e para o `/lab/badge`. Física, flip, arraste, chip e reduced motion não mudaram; o swing de entrada continua com pico de 8,40° e assenta em ~1,1 s.

## O que mudou
1. **Removidos** o padrão de "D" e o wordmark "DIVISION" grande, na frente e no verso.
2. **Material** (frente e verso):
   - gradiente `#194184 → #0A1730`;
   - grão `feTurbulence` como `background-image` a 4%, estático e rasterizado junto com a face;
   - filete interno de 1 px `rgba(158,204,250,.18)` a 8 px da borda (raio 12);
   - borda de PVC, sombra projetada e reflexo mantidos.
3. **Frente**, padding lateral de 24:
   - "DIVISION" 11/500, espaçamento 0,24em, a 60%, na linha do furo;
   - retrato 3:4 na largura útil, raio 14, borda 1 px, `object-position: center top`;
   - nome 30/600 com até 2 linhas (`line-clamp`);
   - campos em lista de definição (`<dl>`): rótulo 11/500 `#9ECCFA` e valor 15/400 a 90%; sem cargo, EMPRESA ocupa a linha;
   - rodapé com separador de 10%, "DIVISION TAG" a 50% e ícone Phosphor `ContactlessPayment` 16 px;
   - selo holográfico de 28 px, raio 6.
4. **Proporção:** largura mantida (270 px no mobile, 300 px no desktop). A altura agora é `retrato (largura útil × 4/3) + 290 px`. Os 290 px foram medidos no pior caso: nome e valores em 2 linhas pedem ~287 px. Resultado: 586 px a 375 e 626 px a 1440. Furo e fecho continuam alinhados, porque o topo não mudou.
5. **Verso:** mesmo material, filete e rodapé; QR centralizado em quadro branco de raio 16, com legenda abaixo.

**Selo:** a lâmina cônica (`#9ECCFA`/`#174EBC`/`#DDE8F9`) é maior que o quadrado e só **gira e desliza** por `transform`, acompanhando a rotação (×6) e o yaw (×18, mais 1,6 px/°). A opacidade vai de 40% em repouso até 90% conforme a velocidade. Com reduced motion fica parado em 40%. Medido: 0,40 em repouso, 0,76 num arraste moderado, ângulo entre −95° e +13°; com reduced motion, 0,40 e 0° o tempo todo.

## Verificação (build de produção)

| Item | Resultado |
|---|---|
| Arraste, CPU 4× | **mediana 16,7 ms, p95 16,7, nenhum frame acima de 20 ms**; 0 Layout, **8 Paint** no arraste inteiro (grão e selo não repintam por frame) |
| Contraste: rótulos CARGO/EMPRESA | pior 7,47:1 ✓ |
| Contraste: valores | pior 8,60:1 ✓ |
| Contraste: nome | pior 11,48:1 ✓ |
| Contraste: legenda do verso | pior 7,87:1 ✓ |
| Marca: "DIVISION" (topo) / "DIVISION TAG" | 3,74:1 / 3,98:1, abaixo de AA, como a spec permite para elementos de marca |
| Ajuste do conteúdo | nenhum texto cortado em tiago, bernardo e leonardo a 375 e 1440. Sobra mínima de 3 px (Bernardo a 375: nome e cargo em 2 linhas) |
| Overflow / erros | nenhum nos 6 cenários; `/lab/badge` sem erros |

O contraste foi medido no pixel real: texto escondido, fundo capturado, pior pixel da área dos glifos.

## Observações
- **CTA cobrindo o crachá no mobile:** a 375×812, com o crachá mais alto (586 px), o rodapé do crachá fica sob o CTA fixo do perfil na primeira tela (o crachá termina em y≈772 e o CTA começa em 740). Rolando, ele aparece inteiro; em telas mais altas (844, 932) não acontece. Opções, se incomodar: retrato 4:5 em vez de 3:4, ou cordão mais curto no mobile (hoje 128 px, mínimo para "DIVISION" caber inteiro).
- **Sobra no Leonardo:** sem cargo, há ~57 px de folga entre o nome e EMPRESA, porque os campos ficam ancorados embaixo para alinhar com o selo e o rodapé.
- **Selo:** ganhou uma faixa própria (28 px) entre os campos e o rodapé. No mesmo nível dos campos, ele cobriria o valor de EMPRESA.
- **Valores:** limitados a 2 linhas. A coluna de cargo é um pouco mais larga (1,2fr × 1fr) para "Desenvolvedor e co-fundador" caber em 2 linhas a 270 px.
- **Lint:** o único erro de `eslint src` continua sendo o antigo `<a href="/division-tag">` em `profile-footer.tsx`.

## Capturas (`docs/audit/`)
- Página inteira (DPR 1):
  - `perfil-tiago-375-v3.png`, `perfil-tiago-1440-v3.png`
  - `perfil-bernardo-375-v3.png`, `perfil-bernardo-1440-v3.png` (nome em 2 linhas)
  - `perfil-leonardo-375-v3.png`, `perfil-leonardo-1440-v3.png` (sem cargo)
- Crachá do Tiago (DPR 2): `perfil-tiago-375-v3-frente.png`, `perfil-tiago-375-v3-verso.png`
