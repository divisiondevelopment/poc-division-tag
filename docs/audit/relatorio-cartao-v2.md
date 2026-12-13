# Cartão v2: troca clara e capa real

## Troca de contato clara
- `ContactExchangeModal` e `ContactExchangeForm` ganharam `variant?: "dark" | "light"`; a lógica (máscaras, validação, `trackEvent`, estados) é a mesma, só muda o mapa de classes. `light` usa `shared/exchange-light.module.css`; o Crachá segue com `dark` (verificado: modal escuro idêntico ao anterior).
- Variante clara: fundo #FFF; overlay rgba(10,23,48,.5) com blur 8px; bottom sheet no mobile (raio 16 só nos cantos superiores, medido `16px 16px 0 0`), diálogo centralizado com raio 16 a partir de 640 px; título 20/800 #0A1730; inputs 48 px, raio 10, #EEF4FC, sem borda, foco com anel de 2px #174EBC (medido: `solid 2px rgb(23,78,188)`); CTA "Enviar" #174EBC, raio 10, 52 px; "Agora não" #0A1730 a 65%; Geist 400/500/800 do Cartão.
- A "tela" de troca usa o mesmo bottom sheet sobre o overlay (com voltar, foto, título e o campo de e-mail), em vez de página cheia.
- No formulário-tela da variante clara o "Powered by" do rodapé não aparece (o do Crachá é texto claro sobre fundo escuro).

## Contraste (WCAG, sobre #EEF4FC / #FFF)
| Item | Razão |
|---|---|
| Placeholder a 50% | 3,3:1, **reprova** |
| Placeholder a 60% (adotado) | 4,6:1 |
| Asterisco #174EBC sobre #EEF4FC | 6,7:1 |
| Texto secundário / nota / "Agora não" a 65% sobre #FFF | 5,6:1 |
| Título e valores #0A1730 sobre #FFF | 17,8:1 |
| "Enviar": branco sobre #174EBC | 7,4:1 |

## Capa
- `public/mock/cover-escritorio.jpg`, 1600×1000, 251 KB (JPG progressivo, q78), recortada do original em retrato. O SVG placeholder foi removido.
- **Crédito:** foto "Glass facade of a modern office building" de Fabian Kleiser, Unsplash (https://unsplash.com/photos/glass-facade-of-a-modern-office-building-V5vF94h52r0), licença Unsplash (uso livre; atribuição não obrigatória, registrada aqui).
- O degradê da base (transparente a 40% → #0A1730) funcionou sem ajuste: a fachada já é azul-escura e a transição para a faixa não ficou marcada a 375 nem a 1440.

## Verificação (build de produção)
- Bernardo a 375 e 1440: sem overflow horizontal (`scrollWidth` 375/375 e 1425, janela de 1440 menos 15 px de barra de rolagem).
- Modal (`?v=1`) e tela de troca a 375: sem overflow; medidas do modal confirmadas por `getComputedStyle` (raio do painel, altura/raio/fundo/borda do input, altura/cor do CTA, família Geist).
- Lint (`eslint src`): 1 erro anterior à tarefa, `shared/profile-footer.tsx` (`<a href="/division-tag">`).

## Capturas (`docs/audit/`)
`perfil-bernardo-375-cartao-v2.png` (+ `-completa`), `perfil-bernardo-1440-cartao-v2.png`, `troca-modal-375-cartao-v2.png` (+ `-foco`), `troca-tela-375-cartao-v2.png` (+ `-foco`), `troca-modal-375-cracha-escuro.png`.
