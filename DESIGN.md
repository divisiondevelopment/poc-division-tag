# Division Tag — Design System

Versão 0.3 (em teste). Vale para web e app. Nome do produto provisório; marca própria, separada da Division Development.

## Princípio

Interface neutra, cor da empresa. A estrutura usa neutros e o verde ácido do produto; o perfil público tem um slot de marca (`brand`) que recebe a cor da empresa do usuário. Padrão do slot: `#C4F24A`. Nada além do slot muda entre empresas.

No perfil público, `brand` pinta apenas o card hero e o botão principal ("Salvar contato"). No app e no restante da interface, o botão principal usa `primary`.

Texto sobre `brand` é calculado por contraste: branco ou `primary`, o que atingir no mínimo 4,5:1.

## Cores

| Token | Valor | Uso |
|---|---|---|
| `bg` | `#FFFFFF` | Fundo |
| `surface` | `#F4F5F1` | Cards neutros, botão secundário |
| `surface-tint` | `#F1FCD6` | Destaque leve, círculo de ícone, fallback de avatar |
| `accent` | `#C4F24A` | Cor do produto. Somente preenchimento: estado selecionado, aba ativa, destaques |
| `accent-deep` | `#9BCB1F` | Fim do gradiente, pressed |
| `accent-text` | `#3F6212` | Links e ícones ativos sobre fundo claro |
| `primary` | `#121411` | CTA principal, texto principal, tab bar, texto sobre `accent` |
| `brand` | `#C4F24A` (padrão) | Slot da cor da empresa no perfil público |
| `text-2` | `#585F52` | Texto secundário |
| `text-3` | `#9AA092` | Placeholder e desabilitado. Nunca em texto de leitura |
| `border` | `#E4E7DF` | Inputs, divisores, desabilitado |
| `success` | `#3F6212` | Somente estado (mesmo valor do `accent-text`) |
| `danger` | `#D93B3B` | Somente estado |

### Paletas em teste

A tabela acima é a paleta `acido` (padrão). A paleta `azul` usa os mesmos tokens com outros valores. A troca é feita por `data-palette` no `<html>`; novas paletas entram como um bloco a mais no `globals.css`.

| Token | `acido` | `azul` |
|---|---|---|
| `surface` | `#F4F5F1` | `#F3F6FB` |
| `surface-tint` | `#F1FCD6` | `#DDE8F9` |
| `accent` | `#C4F24A` | `#174EBC` |
| `accent-deep` | `#9BCB1F` | `#194184` |
| `accent-text` | `#3F6212` | `#174EBC` |
| `on-accent` | `#121411` | `#FFFFFF` |
| `accent-on-dark` | `#C4F24A` | `#9ECCFA` |
| `primary` | `#121411` | `#0A1730` |
| `text-2` | `#585F52` | `#5A6478` |
| `text-3` | `#9AA092` | `#98A1B2` |
| `border` | `#E4E7DF` | `#E4E9F2` |
| `success` | `#3F6212` | `#1F9D55` |

`brand` padrão = `accent` da paleta ativa. A cor da empresa (`brandColor`) continua sobrescrevendo `brand` em qualquer paleta.

Regras:
- `accent` nunca é usado como cor de texto ou ícone sobre fundo claro (contraste insuficiente). Para isso existe `accent-text`.
- Sobre fundo escuro (`primary`: toast, tab bar, cartão físico), ícones e destaques usam `accent-on-dark`.
- Texto sobre `accent` usa sempre o token `on-accent` (na paleta `acido`, `primary`; nunca branco).
- Vermelho só para estado, nunca decoração.
- Para não remeter à Wise: o verde é amarelado (`#C4F24A`, não verde-claro) e a tinta é quase preto neutro, não verde-escuro.
- O verde do produto deve se manter distante do verde do WhatsApp (`#25D366`), que aparece como ação no perfil.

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
- Selecionado: preenchimento `accent` + check em `on-accent`.

## Botões

- Altura 56, pílula.
- Principal: `primary`, texto branco. No perfil público: `brand`, com texto por contraste.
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

- Estilo: objetos 3D/sticker com contorno branco, em `accent`, `surface-tint`, `primary` e branco.
- Uso: onboarding, estados vazios, sucesso.
- Proibido no perfil público: ali o conteúdo é da empresa.
- Sem gamificação (medalhas, confete, conquistas).
- Avatar: foto real; fallback com iniciais sobre `surface-tint`.

Prompt base (um objeto por vez):

```
3D sticker illustration of a contactless NFC business card, soft clay style, limited palette of acid lime green, near-black and white (#C4F24A, #F1FCD6, #121411, white), thick white outline, subtle soft shadow, isolated on plain white background, centered, no text
```

## Referências

- Kipa (heyhephzy): estrutura, pílulas, cards preenchidos, tab bar flutuante
- Anything: título com palavras em dois tons
- Mailio: fundo tintado, lista de benefícios em cards
- Revolut: gradiente com propósito
- basov.design (Dribbble): perfis públicos de cartão NFC
- Wise (wise.design): sistema neutro para qualquer usuário (ver regra de cor para não parecer Wise)

## Status

- Cor do produto: em decisão com os sócios. Paletas `acido` e `azul` alternáveis no perfil (alternativa já avaliada: verde floresta #12704F)
- Nome do produto: em definição (candidato: Bippo)
- Web (perfil público): redesign implementado direto no código (Next.js), validado no navegador
- Canvas de design (Paper ou Doop): usado para registro de telas já validadas
- App: segue este sistema; design posterior