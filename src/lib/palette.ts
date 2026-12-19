// Paletas em teste (DESIGN.md). O valor de cada paleta vive em globals.css, em [data-palette="nome"].
export const PALETTE_KEY = "palette";
export const DEFAULT_PALETTE = "acido";

/**
 * Script inline do <head>: define data-palette antes da primeira pintura.
 * Prioridade: ?palette= na URL (e grava no localStorage) > localStorage > padrão.
 */
export const paletteScript = `(function(){var d=document.documentElement,v="${DEFAULT_PALETTE}";try{var ok=/^[a-z0-9-]+$/,q=new URLSearchParams(location.search).get("${PALETTE_KEY}"),s=localStorage.getItem("${PALETTE_KEY}");if(q&&ok.test(q)){v=q;localStorage.setItem("${PALETTE_KEY}",q)}else if(s&&ok.test(s)){v=s}}catch(e){}d.setAttribute("data-palette",v)})()`;
