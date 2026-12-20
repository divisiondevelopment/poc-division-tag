import type { Metadata } from "next";
import { PRODUCT_NAME } from "@/lib/product";

export const metadata: Metadata = { title: `Política de privacidade · ${PRODUCT_NAME}` };

/** Placeholder: o texto final da política ainda não existe. */
export default function PrivacyPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[440px] flex-col gap-4 bg-bg px-screen py-14 font-sans text-primary">
      <h1 className="text-title">Política de privacidade</h1>
      <p className="text-body text-text-2">
        Os dados enviados em &ldquo;Trocar contato&rdquo; vão só para a pessoa que você escolheu. O texto completo da política do {PRODUCT_NAME} será publicado aqui.
      </p>
    </main>
  );
}
