import { BLUR } from "@/lib/blur-data";

/** Props de placeholder blur do next/image para imagens de public/ (data URI gerada em blur-data.ts). */
export function blurProps(src?: string): { placeholder: "blur"; blurDataURL: string } | Record<string, never> {
  const data = src ? BLUR[src] : undefined;
  return data ? { placeholder: "blur", blurDataURL: data } : {};
}
