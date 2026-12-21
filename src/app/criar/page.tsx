import type { Metadata } from "next";
import { PRODUCT_NAME } from "@/lib/product";

export const metadata: Metadata = { title: `Criar meu ${PRODUCT_NAME}` };

/** Placeholder: recebe ?nome=&empresa=&tel=&email= (preenchidos no "Trocar contato") para o cadastro futuro. */
export default function CreatePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[440px] flex-col gap-4 bg-bg px-screen py-14 font-sans text-primary">
      <h1 className="text-title">Criar meu {PRODUCT_NAME}</h1>
      <p className="text-body text-text-2">Em breve você cria seu cartão aqui, em 2 minutos.</p>
    </main>
  );
}
