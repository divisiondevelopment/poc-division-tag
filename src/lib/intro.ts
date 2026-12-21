// Entrada do mascote no perfil público (DESIGN.md "Entrada do mascote").
export const INTRO_KEY = "bippo-intro";

/** Cor do corpo do mascote (avatar `bauhaus/bippo` de @winkfold/avatars). O brilho do fundo da entrada usa esta cor, não a paleta. */
export const MASCOT_BODY = "#E8743B";

/** Frases da entrada ({nome} = primeiro nome). A ordem vale como número: html[data-intro-phrase="N"] mostra a N-ésima (de 1 a 6). */
export const INTRO_PHRASES = [
  "Conectando você a {nome}",
  "{nome} quer se conectar com você",
  "Uma nova conexão começa aqui",
  "Toda boa conexão começa com um Bippo",
  "Bip! Prazer, {nome}",
  "Abrindo o cartão de {nome}",
] as const;

const DEV = process.env.NODE_ENV === "development";
// Só em desenvolvimento: ?intro=1 ignora o sessionStorage e roda a entrada sempre; com ele, ?phrase=N força a frase N.
// Em produção esses trechos nem entram no script, então os parâmetros não fazem nada.
const FORCED = DEV ? `/[?&]intro=1(&|$)/.test(location.search)` : "false";
const SEEN = DEV
  ? `!${FORCED}&&sessionStorage.getItem("${INTRO_KEY}")`
  : `sessionStorage.getItem("${INTRO_KEY}")`;
const FORCED_PHRASE = DEV
  ? `if(${FORCED}){var m=/[?&]phrase=(\\d+)/.exec(location.search);if(m&&+m[1]>=1&&+m[1]<=${INTRO_PHRASES.length})p=+m[1]}`
  : "";

/**
 * Script inline do <head>: antes da primeira pintura, marca o <html> com
 * - data-intro: "run" = a entrada vai rodar; "skip" = já rodou nesta sessão ou o usuário pede menos movimento;
 * - data-intro-phrase: índice sorteado (1 a N) da frase, a cada carregamento. O CSS mostra só a frase correspondente,
 *   então não há sorteio no React (sem mismatch de hidratação nem repetição por cache).
 * Sem JS os atributos não existem e o CSS mantém o overlay escondido.
 */
export const introScript = `(function(){var v="run",p=Math.floor(Math.random()*${INTRO_PHRASES.length})+1;try{if(${SEEN}||matchMedia("(prefers-reduced-motion: reduce)").matches)v="skip";${FORCED_PHRASE}}catch(e){}var d=document.documentElement;d.setAttribute("data-intro",v);d.setAttribute("data-intro-phrase",p)})()`;
