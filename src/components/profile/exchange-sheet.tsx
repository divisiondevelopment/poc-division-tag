"use client";

import { useState, type FormEvent } from "react";
import { PaperPlaneRightIcon } from "@phosphor-icons/react";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trackEvent } from "@/lib/events";

type ExchangeSheetProps = {
  open: boolean;
  onClose: () => void;
  profileName: string;
  page: string;
  onSent: () => void;
};

function maskPhone(raw: string): string {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

type Errors = { name?: string; phone?: string; email?: string };

/** Bottom sheet "Trocar contato": o visitante deixa nome, telefone e e-mail para quem é dono do perfil. */
export function ExchangeSheet({ open, onClose, profileName, page, onSent }: ExchangeSheetProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    const next: Errors = {};
    if (!name.trim()) next.name = "Informe seu nome";
    if (digits.length < 10) next.phone = "Informe o DDD e o número";
    if (email && !/^\S+@\S+\.\S+$/.test(email)) next.email = "Informe um e-mail válido";
    setErrors(next);
    if (Object.keys(next).length) return;

    void trackEvent("envio", { page, name: name.trim(), whatsapp: digits, email: email.trim() || undefined });
    setName("");
    setPhone("");
    setEmail("");
    onSent();
  }

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Trocar contato"
      description={`Deixe seus dados e ${profileName} entra em contato.`}
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Input
          label="Nome"
          name="name"
          autoComplete="name"
          placeholder="Seu nome e empresa"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
        />
        <Input
          label="Telefone"
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="(11) 99999-9999"
          value={phone}
          onChange={(e) => setPhone(maskPhone(e.target.value))}
          error={errors.phone}
        />
        <Input
          label="E-mail"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <p className="text-caption text-text-2">Apenas {profileName} terá acesso aos seus dados.</p>
        <Button type="submit" icon={<PaperPlaneRightIcon size={20} aria-hidden="true" />}>
          Enviar meus dados
        </Button>
      </form>
    </BottomSheet>
  );
}
