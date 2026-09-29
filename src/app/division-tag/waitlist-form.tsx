"use client";

import { useState, type FormEvent } from "react";
import { trackEvent } from "@/lib/events";

const inputClass =
  "w-full px-4 py-3.5 rounded-lg border border-[#E2E8F4] text-base text-[#0A1730] placeholder:text-[#B0BDCF] focus:outline-none focus:border-[#174EBC] focus:ring-1 focus:ring-[#174EBC] bg-white";

export function WaitlistForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
    void trackEvent("lista", {
      name: name.trim(),
      email: email.trim(),
      whatsapp: whatsapp.replace(/\D/g, ""),
    });
  }

  if (sent) {
    return <p className="text-[#0A1730] font-medium">Você entrou na lista de espera.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md">
      <input
        required
        type="text"
        placeholder="Nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className={inputClass}
      />
      <input
        required
        type="email"
        inputMode="email"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={inputClass}
      />
      <input
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        placeholder="WhatsApp"
        value={whatsapp}
        onChange={(e) => setWhatsapp(e.target.value)}
        className={inputClass}
      />
      <button
        type="submit"
        className="w-full py-3.5 rounded-lg bg-[#174EBC] text-white text-base font-semibold hover:bg-[#1247A3] transition-colors"
      >
        Entrar na lista de espera
      </button>
    </form>
  );
}
