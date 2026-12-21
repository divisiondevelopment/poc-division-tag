/** Copia o link do perfil. Devolve false se o navegador negar o acesso à área de transferência. */
export async function copyLink(url: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(url);
    return true;
  } catch {
    return false;
  }
}
