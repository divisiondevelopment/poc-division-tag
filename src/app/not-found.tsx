import type { Metadata } from "next";
import { BippoMascot } from "@/components/brand/BippoMascot";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Cartão não encontrado" };

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[440px] flex-col items-center justify-center gap-6 bg-bg px-screen py-14 text-center font-sans text-primary">
      <BippoMascot size={96} interactive />
      <div className="flex flex-col gap-2">
        <h1 className="text-title">Esse cartão não existe</h1>
        <p className="text-body text-text-2">
          O link pode estar errado ou o cartão foi removido.
        </p>
      </div>
      <ButtonLink href="/">Ir para o início</ButtonLink>
    </main>
  );
}
