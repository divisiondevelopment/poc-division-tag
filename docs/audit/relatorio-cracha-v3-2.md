# Crachá v3.2: relatório

Só visual, em `src/components/badge/`. Material, rodapé, selo, física, flip, chip e reduced motion mantidos (swing de entrada: pico 8,39°, assenta em ~1,08 s, igual às versões anteriores).

## O que mudou
- **Largura:** mobile = `min(100vw − 32px, 400px)`; desktop 360 px. Cordão e furo continuam centralizados.
- **Altura pelo conteúdo:** a proporção fixa saiu. A frente é um bloco normal e define a altura; **o verso é absoluto sobre a mesma caixa** (`inset: 0`), então o flip nunca muda a altura (medido: frente = verso em todos os 9 cenários).
- **Frente**, padding 24:
  - sem o "DIVISION" do topo; foto + selo começam **28 px** abaixo do topo (espaço do furo);
  - foto 88 px, raio 18; selo 28 px no canto superior direito, alinhado ao topo da foto;
  - nome 20 px abaixo da foto, 32/600, ls −0,015em, até 2 linhas (folga de 4 px para os descendentes mantida);
  - campos 16 px abaixo do nome; rótulos 11/500 `#9ECCFA`; valores 17/500, branco 100%, lh 1,3, até 2 linhas;
  - rodapé 24 px abaixo dos campos; sem espaço flexível.
- **Verso:** QR e legenda centralizados no espaço acima do rodapé. O QR é dimensionado pelo espaço que sobra (flex + `aspect-ratio`, máx. 232 px), então nunca estoura a altura herdada da frente. A legenda deixou de ser forçada em 2 linhas.

## Verificação (build de produção)

| Item | Resultado |
|---|---|
| Bordas do crachá × bio/links/CTA | **375:** 16/16 px nos quatro. **768:** 184/184 nos quatro (crachá, links, CTA; bio na mesma coluna) |
| Frente × verso | mesma altura (325 Tiago, 303 Bernardo e Leonardo, 359 no pior caso) |
| Espaçamentos medidos | topo→foto 28, foto→nome 20, nome→campos 16, campos→rodapé 24, rodapé→base 24 (iguais em todos os perfis) |
| **Pior caso** (nome e cargo/empresa em 2 linhas, texto trocado só no DOM) | nada cortado; crachá com 359 px |
| **375×812, primeira tela** | crachá termina em y=511 (Tiago) e 545 no pior caso; chip em 571; **CTA fixo começa em 740**. O crachá inteiro e o chip ficam bem acima do CTA |
| Arraste, CPU 4× | **mediana 16,7 ms, p95 16,8, nenhum frame acima de 20 ms**; 0 Layout, 0 long tasks |
| Selo | 0,40 em repouso → 0,90 no arraste; parado (0,40, 0°) em reduced motion |
| Contraste AA | rótulos ≥ 7,34:1, valores ≥ 11,5:1, nome ≥ 10,2:1, legenda do verso ≥ 8,1:1; "DIVISION TAG" ≈ 3,9:1 (marca, abaixo de AA como a spec permite) |
| Leitura do QR (decodificador jsQR sobre as capturas, 3 perfis × 375/768/1440 × 1× e 2×) | **18/18 decodificam** para a URL certa |
| Lint | só o erro antigo de `profile-footer.tsx` (`<a href="/division-tag">`) |

## Pontos de atenção
- **QR menor nos perfis curtos.** Como a altura vem só da frente, o código fica com **143 px** (Tiago), **121 px** (Bernardo e Leonardo) e 177 px no pior caso. Decodifica com folga nas capturas, mas é menor que na v3.1 (~172 px). Se for um problema na leitura real, a alternativa é uma altura mínima no crachá (~360 px), à custa de deixar Leonardo e Bernardo com uma sobra de ~57 px.
- **Bernardo não quebra em 2 linhas na largura nova.** Com 343 px, "Bernardo Mesquita" cabe em 1 linha a 32 px. O caso de 2 linhas foi verificado com texto sintético ("Bernardo Mesquita Albuquerque") e sem corte.
- **Fora de `components/badge/`:** em `profile-card.tsx`, a coluna de conteúdo passou de `max-w-[480px]` para `max-w-[432px]` e o CTA do tablet de 448 para 400 px, para o crachá (máx. 400) continuar alinhado com bio, links e CTA a 768 px. Só classes de largura.
- **Paint no arraste:** 13 (antes 8); sem efeito medido nos frames.
- **Desktop:** o crachá (360) continua na coluna esquerda sticky e alinhado ao topo das ações.

## Capturas (`docs/audit/`)
- Página inteira (viewport ajustado à altura do documento): `perfil-{tiago,bernardo,leonardo}-{375,768,1440}-v3-2.png`. A de 375 usa 375×812 como largura/altura mínima.
- Tiago a 375×812 (DPR 2, com o CTA fixo como no aparelho; mostra o crachá inteiro acima dele): `perfil-tiago-375-v3-2-frente.png`, `perfil-tiago-375-v3-2-verso.png`
