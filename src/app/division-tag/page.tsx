import type { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import { PRODUCT_NAME } from "@/lib/product";
import { WaitlistForm } from "./waitlist-form";

// Bricolage só nesta página (saiu do layout raiz; o perfil usa Geist). Local, do pacote @fontsource-variable (sem rede no build).
const bricolage = localFont({
  src: "../../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
  display: "swap",
  weight: "200 800",
});

export const metadata: Metadata = {
  title: `O que é o ${PRODUCT_NAME}`,
  description: "O cartão de visita que não termina na troca de contato.",
};

export default function DivisionTagPage() {
  return (
    <main className={`${bricolage.className} min-h-screen bg-surface px-5 py-10`}>
      <article className="mx-auto max-w-2xl text-[#0A1730]">
        <Link href="/thiago" className="text-sm text-[#174EBC] font-medium no-underline hover:underline">
          ← Voltar
        </Link>

        <h1 className="mt-6 text-3xl font-bold tracking-tight">{PRODUCT_NAME}</h1>
        <p className="mt-2 text-lg text-[#3E4C63]">
          O cartão de visita que não termina na troca de contato.
        </p>

        <h2 className="mt-10 text-xl font-semibold">O que é</h2>
        <p className="mt-2 leading-relaxed text-[#3E4C63]">
          O {PRODUCT_NAME} é um cartão físico com chip NFC e QR Code que abre o seu perfil digital completo. Basta aproximar o cartão do celular de alguém para essa pessoa ver quem você é, o que você faz e como falar com você. Sem baixar app, sem criar conta e sem digitar nada.
        </p>

        <h2 className="mt-8 text-xl font-semibold">Como funciona</h2>
        <ol className="mt-2 list-decimal pl-5 space-y-2 leading-relaxed text-[#3E4C63]">
          <li>Você cria uma conta e ativa o perfil pelo link enviado por e-mail.</li>
          <li>Personaliza o perfil com foto, links, WhatsApp, redes sociais e o que mais fizer sentido para o seu negócio.</li>
          <li>Na hora de se apresentar, é só aproximar o cartão do celular da outra pessoa ou mostrar o QR Code no verso.</li>
          <li>Se você quiser trocar de cargo, telefone ou empresa, atualiza o perfil e pronto. O cartão continua o mesmo.</li>
        </ol>

        <h2 className="mt-8 text-xl font-semibold">Para quem recebe o seu cartão</h2>
        <p className="mt-2 leading-relaxed text-[#3E4C63]">
          Quem escaneia não precisa instalar nada. Antes de ver o perfil completo, a pessoa deixa o nome e o WhatsApp, e depois pode salvar seu contato na agenda ou falar com você com um toque.
        </p>

        <h2 className="mt-8 text-xl font-semibold">O que você ganha além do cartão</h2>
        <p className="mt-2 leading-relaxed text-[#3E4C63]">
          A maioria dos cartões digitais resolve só a troca do contato. O {PRODUCT_NAME} cuida do que vem depois:
        </p>
        <ul className="mt-3 space-y-2 leading-relaxed text-[#3E4C63]">
          <li><span className="font-semibold text-[#0A1730]">Leads no seu painel:</span> todo mundo que escaneou seu cartão fica registrado, com data, horário e evento.</li>
          <li><span className="font-semibold text-[#0A1730]">Contexto da conversa:</span> você anota onde e como conheceu cada pessoa, para não esquecer quem é quem.</li>
          <li><span className="font-semibold text-[#0A1730]">Modo evento:</span> em feiras e encontros, seu perfil mostra informações pensadas para aquele momento.</li>
          <li><span className="font-semibold text-[#0A1730]">Lembrete de follow-up:</span> 24 horas depois, você recebe um aviso com uma mensagem pronta para enviar pelo WhatsApp com um clique.</li>
          <li><span className="font-semibold text-[#0A1730]">Métricas:</span> veja quantas pessoas abriram seu perfil, quais links foram clicados e quem voltou.</li>
        </ul>

        <h2 className="mt-8 text-xl font-semibold">Para empresas</h2>
        <p className="mt-2 leading-relaxed text-[#3E4C63]">
          Equipes podem ter cartões padronizados com a identidade visual da empresa. O gestor cadastra os colaboradores, acompanha os contatos gerados por toda a equipe em um painel único e exporta os leads para o CRM.
        </p>

        <h2 className="mt-8 text-xl font-semibold">Materiais</h2>
        <p className="mt-2 leading-relaxed text-[#3E4C63]">
          Cartões em PVC, alumínio, inox e bambu, para cada estilo e ocasião.
        </p>

        <h2 className="mt-10 text-xl font-semibold">Quer o seu?</h2>
        <div className="mt-4">
          <WaitlistForm />
        </div>
      </article>
    </main>
  );
}
