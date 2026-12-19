# Division Tag — Design System

Versão 0.1 (em teste). Vale para web e app. Primeira aplicação: páginas web do perfil público.

## Princípio

Interface neutra, cor da empresa. A estrutura usa azul Division e neutros; o perfil público tem um slot de marca (`brand`) que recebe a cor da empresa do usuário. Padrão do slot: `#174EBC`. Nada além do slot muda entre empresas.

## Cores

| Token | Valor | Uso |
|---|---|---|
| `bg` | `#FFFFFF` | Fundo |
| `surface` | `#F3F6FB` | Cards neutros, botão secundário |
| `surface-tint` | `#DDE8F9` | Destaque leve, círculo de ícone, fallback de avatar |
| `highlight` | `#9ECCFA` | Estado selecionado, aba ativa |
| `primary` | `#0A1730` | CTA principal, texto principal, tab bar |
| `accent` | `#174EBC` | Links, ícones ativos |
| `accent-deep` | `#194184` | Fim do gradiente, pressed |
| `brand` | `#174EBC` (padrão) | Slot da cor da empresa no perfil público |
| `text-2` | `#5A6478` | Texto secundário |
| `text-3` | `#98A1B2` | Placeholder e desabilitado. Nunca em texto de leitura (contraste 2,6:1, abaixo do AA) |
| `border` | `#E4E9F2` | Inputs, divisores, desabilitado |
| `success` | `#1F9D55` | Somente estado |
| `danger` | `#D93B3B` | Somente estado |

Regra: verde e vermelho só para estado, nunca decoração.

## Tipografia

Fonte: Geist. Pesos permitidos: 400, 500, 600.

| Estilo | Tamanho/Altura | Peso | Tracking |
|---|---|---|---|
| Display | 34/38 | 600 | -3% |
| Título | 28/32 | 600 | -2% |
| Seção | 20/26 | 600 | -1% |
| Corpo | 16/24 | 400 | 0 |
| Secundário | 14/20 | 400 | 0 |
| Legenda | 12/16 | 500 | 0 |

Títulos de destaque podem misturar palavras em `text-2` e `primary`. Sem gradiente em texto.

## Espaçamento

Grid de 4: `4, 8, 12, 16, 20, 24, 32, 40, 56`.

- Margem de tela: 20 (mobile), 24 (web)
- Padding de card: 20
- Gap entre cards: 12
- Gap entre seções: 32

## Raios e bordas

| Raio | Uso |
|---|---|
| 12 | Chips, badges |
| 16 | Inputs, tiles de ícone |
| 24 | Cards |
| 32 | Card hero, bottom sheets, modais |
| full | Botões, avatares, botões de ícone |

- Cards sem borda; separação por preenchimento.
- Borda de 1px `border` só em inputs.
- Selecionado: preenchimento `highlight` + check.

## Botões

- Altura 56, pílula.
- Principal: `primary`, texto branco.
- Secundário: `surface`, texto `primary`.
- Terciário: só texto `primary`, peso 600.
- Desabilitado: `border`, texto `text-3`.
- Botão de ícone: círculo 44, `surface`.

## Gradiente

Permitido apenas em:

1. Card/tag do usuário: `brand` para versão escura do `brand` (padrão `accent` para `accent-deep`), 135 graus.
2. Fundo de onboarding e login: `surface-tint` para `bg`, vertical.

Proibido: glass, glow, blur decorativo, gradiente em botões.

## Ícones

Phosphor. Peso regular na interface, fill no estado ativo, 24px.

- Web: `@phosphor-icons/react`
- App: `phosphor-react-native`

Lucide não é mais usado.

## Figuras

- Estilo: objetos 3D/sticker com contorno branco, monocromáticos (`accent`, `highlight`, `surface-tint`, branco).
- Uso: onboarding, estados vazios, sucesso.
- Proibido no perfil público: ali o conteúdo é da empresa.
- Sem gamificação (medalhas, confete, conquistas).
- Avatar: foto real; fallback com iniciais sobre `surface-tint`.

Prompt base (um objeto por vez):

```
3D sticker illustration of a contactless NFC business card, soft clay style, monochrome blue palette (#174EBC, #9ECCFA, #DDE8F9, white), thick white outline, subtle soft shadow, isolated on plain white background, centered, no text
```

## Referências

- Kipa (heyhephzy): estrutura, pílulas, cards preenchidos, tab bar flutuante
- Anything: título com palavras em dois tons
- Mailio: fundo tintado, lista de benefícios em cards
- Revolut: gradiente com propósito
- basov.design (Dribbble): perfis públicos de cartão NFC
- Wise (wise.design): sistema neutro para qualquer usuário

## Status

- Web (perfil público): redesign implementado direto no código (Next.js), validado no navegador
- Canvas de design (Paper ou Doop): usado para registro de telas já validadas
- App: segue este sistema; design posterior