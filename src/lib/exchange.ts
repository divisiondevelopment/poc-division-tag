// Formulário "Trocar contato": máscara BR, validações e E.164.

/** Dígitos nacionais (DDD + número, até 11). Aceita +55 colado: o 55 só cai se sobrar mais de 11 dígitos. */
export function nationalDigits(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
  return d.slice(0, 11);
}

/** (11) 99999-9999 / (11) 9999-9999, enquanto digita. */
export function maskPhone(raw: string): string {
  const d = nationalDigits(raw);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** +5511999999999 (só no envio). */
export const toE164 = (masked: string) => `+55${nationalDigits(masked)}`;

export const validateName = (v: string) => (v.trim() ? undefined : "Informe seu nome");
export const validatePhone = (v: string) => {
  if (!v.trim()) return undefined; // opcional (pelo menos um entre WhatsApp e e-mail)
  const n = nationalDigits(v).length;
  return n === 10 || n === 11 ? undefined : "Informe o DDD e o número";
};
export const validateEmail = (v: string) => (!v.trim() || /^\S+@\S+\.\S+$/.test(v.trim()) ? undefined : "Informe um e-mail válido");

/** Link para criar o próprio perfil, já preenchido com o que a pessoa digitou. */
export function createProfileUrl(f: { name: string; company: string; phone: string; email: string }) {
  const q = new URLSearchParams({ nome: f.name.trim(), empresa: f.company.trim(), tel: f.phone ? toE164(f.phone) : "", email: f.email.trim() });
  return `/criar?${q.toString()}`;
}
