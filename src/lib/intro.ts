// Entrada do mascote no perfil público (DESIGN.md "Entrada do mascote").
export const INTRO_KEY = "bippo-intro";

/**
 * Script inline do <head>: marca o <html> com data-intro antes da primeira pintura.
 * "run" = a entrada vai rodar; "skip" = já rodou nesta sessão ou o usuário pede menos movimento.
 * Sem JS o atributo não existe e o CSS mantém o overlay escondido.
 */
export const introScript = `(function(){var v="run";try{if(sessionStorage.getItem("${INTRO_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)v="skip"}catch(e){}document.documentElement.setAttribute("data-intro",v)})()`;
