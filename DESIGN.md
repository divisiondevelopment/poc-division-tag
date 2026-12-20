# Bipo — Design System

Versão 0.3 (em teste). Vale para web e app. Nome do produto provisório (constante `PRODUCT_NAME`, anteriormente "Division Tag"); marca própria, separada da Division Development.

## Princípio

Interface neutra, cor da empresa. A estrutura usa neutros e o verde ácido do produto; o perfil público tem um slot de marca (`brand`) que recebe a cor da empresa do usuário. Padrão do slot: `#C4F24A`. Nada além do slot muda entre empresas.

No perfil público, `brand` pinta apenas a capa sem foto (gradiente) e o botão principal ("Salvar contato"). No app e no restante da interface, o botão principal usa `primary`.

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

## Perfil público

Referência: perfil do Blinq. Estrutura do topo, de cima para baixo:

- **Capa**: 160 de altura, raio 32 no topo, sempre em gradiente (`brand-mesh`, preset mesh ou preset linear; ver Gradiente); a foto do usuário aparece só no avatar quadrado, nunca na capa. Compartilhar e QR são `IconButton` sobrepostos no canto superior direito. Não há header com nome.
- **Foto**: quadrado de 112 com raio 24 e borda de 4 na cor `bg`, alinhado à esquerda (margem de tela, 20), metade sobre a capa. Sem foto, iniciais sobre `surface-tint`.
- **Identidade**, à esquerda: nome em Display (até duas linhas); cargo e empresa em corpo `text-2`, um por linha, com o logo da empresa (20 de altura) antes do nome da empresa.
- **Contatos em lista** (WhatsApp, Telefone, Email, Localização): cada linha tem um quadrado de 40 (raio 12, fundo `surface-tint`, ícone `accent-text`) e o valor em Valor (18/24, 500, `primary`), truncado com reticências. A linha inteira é o link.
- **CTAs** abaixo da lista: "Salvar contato" (`brand`) e "Trocar contato" (secundário).
- Desktop: a mesma estrutura na coluna de 440, com o painel do QR ao lado.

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
| Valor | 18/24 | 500 | 0 |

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
3. Capa do perfil público: mesh gradient ou gradiente linear (ver abaixo).

**Capa do perfil público** (somente ali; a capa é sempre gradiente, nunca a foto). Dois tipos de preset:

*Mesh*:
- Feito por código: 3 a 4 `radial-gradient` sobrepostos em posições diferentes, com blur forte, mais uma camada de ruído fino (SVG `feTurbulence`, opacidade baixa) por cima. Sem imagens externas.
- `brand-mesh` (padrão): as cores saem do `brand` ativo, variando o matiz em cerca de ±20° e a luminosidade de −16 a +24. São calculadas em código (`meshColors`, `src/lib/brand.ts`) a partir do `brandColor` da empresa; sem `brandColor`, usa as cores pré-calculadas de cada paleta (`--pal-mesh-1…4`). Não se usa sintaxe de cor relativa do CSS (`hsl(from …)`), que o iOS anterior ao 18 não suporta.

*Linear* (referência: ZenShot):
- `linear-gradient` diagonal (ângulo configurável, padrão 135°) com 2 ou 3 cores e transições suaves. Sem granulado e sem blur.
- Opcional: **ponto de luz**, um `radial-gradient` branco a 40–60% de opacidade esmaecendo para transparente num canto. O ponto de luz só é permitido na capa do perfil.

Presets (`src/lib/cover-presets.ts`), em quatro grupos: **Claros** (Céu, Menta, Pêssego, Algodão, Névoa, Areia), **Vívidos** (Aurora, Oceano, Cítrico, Pôr do sol, Coral, Uva, Safira, Flamingo), **Escuros** (Noite, Grafite, Petróleo, Ameixa, Floresta, Carvão), todos lineares, e **Suaves**, os seis mesh (Névoa, Areia, Oceano, Lavanda, Entardecer, Mata). Preset inexistente cai em `brand-mesh`.
- `coverStyle` do perfil: `"brand-mesh"` ou `{ preset }`; ausente = `brand-mesh`.
- Os botões sobre a capa mantêm fundo `surface` sólido, para ficarem legíveis em qualquer capa.

Proibido: glass, glow (o ponto de luz da capa é a única exceção), blur decorativo fora da capa, gradiente em botões.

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