"use client";

import { useState, useEffect, type FormEvent } from "react";
import { CheckIcon, XIcon } from "@phosphor-icons/react";
import { ICON_SIZE, ctaClass, fieldClass, iconButtonClass, textLinkClass } from "@/components/profile/shared/styles";
import { trackEvent } from "@/lib/events";
import light from "./exchange-light.module.css";

interface Props {
  profileName: string;
  page: string;
  variant?: "dark" | "light"; // "light" = estilo Cartão
}

const dark = {
  overlay: "profile-root fixed inset-0 z-50 flex items-center justify-center bg-scrim px-4 backdrop-blur-scrim",
  panel: "w-full max-w-[400px] rounded-card border border-line bg-navy p-6 shadow-cta",
  title: "text-role font-semibold text-ice",
  text: "text-body text-ice-70",
  doneIcon: "flex size-14 items-center justify-center rounded-full bg-surface-opaque text-highlight",
  link: textLinkClass,
  iconBtn: iconButtonClass,
  fieldHidden: `${fieldClass} placeholder:text-transparent`,
  ph: "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-body text-ice-70",
  star: "text-highlight",
  note: "text-caption text-ice-70",
  strong: "font-medium text-ice",
  cta: `${ctaClass} mt-1 w-full`,
  skip: "rounded-full px-3 py-2 text-body text-ice-70 transition-colors hover:text-ice",
};
const lightCls = {
  overlay: light.overlay,
  panel: light.panel,
  title: light.title,
  text: light.text,
  doneIcon: light.done,
  link: light.link,
  iconBtn: light.iconBtn,
  fieldHidden: `${light.field} ${light.fieldHidden}`,
  ph: light.ph,
  star: light.star,
  note: light.note,
  strong: light.strong,
  cta: light.cta,
  skip: light.skip,
};

function maskPhone(raw: string): string {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function ContactExchangeModal({ profileName, page, variant = "dark" }: Props) {
  const c = variant === "light" ? lightCls : dark;
  const sessionKey = `contact-exchange-shown:${page}`;
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Auto-open after 800ms, once per session, only in visitor mode (?v=1)
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("v") !== "1") return;
    if (sessionStorage.getItem(sessionKey)) return;
    const t = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem(sessionKey, "1");
    }, 800);
    return () => clearTimeout(t);
  }, [sessionKey]);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Escape to close
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function close() {
    setOpen(false);
  }

  function skip() {
    setOpen(false);
    void trackEvent("pulou", { page });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    void trackEvent("envio", { page, name: name.trim(), whatsapp: phone.replace(/\D/g, "") });
  }

  if (!open) return null;

  return (
    <div
      className={c.overlay}
      onClick={close}
    >
      <div
        className={c.panel}
        onClick={(e) => e.stopPropagation()}
      >
        {submitted ? (
          <div className="flex flex-col items-center gap-4 py-4 text-center">
            <div className={c.doneIcon}>
              <CheckIcon size={28} weight="bold" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-2">
              <h2 className={c.title}>Contato enviado!</h2>
              <p className={c.text}>
                {profileName} receberá seus dados em breve.
              </p>
            </div>
            <button onClick={close} className={c.link}>
              Fechar
            </button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-2">
                <h2 className={c.title}>
                  Trocar contato com {profileName}
                </h2>
                <p className={c.text}>
                  Deixe seus dados e {profileName} entra em contato
                </p>
              </div>
              <button onClick={close} aria-label="Fechar" className={c.iconBtn}>
                <XIcon size={ICON_SIZE} weight="bold" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
              <div className="relative">
                <input
                  type="text"
                  required
                  aria-label="Nome · Empresa"
                  placeholder="Nome · Empresa"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={c.fieldHidden}
                />
                {!name && (
                  <span className={c.ph}>
                    Nome · Empresa <span className={c.star}>*</span>
                  </span>
                )}
              </div>
              <div className="relative">
                <input
                  name="phone"
                  type="tel"
                  required
                  inputMode="numeric"
                  aria-label="WhatsApp"
                  placeholder="WhatsApp"
                  value={phone}
                  onChange={(e) => setPhone(maskPhone(e.target.value))}
                  className={c.fieldHidden}
                />
                {!phone && (
                  <span className={c.ph}>
                    WhatsApp — (11) 99999-9999 <span className={c.star}>*</span>
                  </span>
                )}
              </div>

              <p className={c.note}>
                Apenas <span className={c.strong}>{profileName}</span> terá acesso aos seus dados.
              </p>

              <button type="submit" className={c.cta}>
                Enviar
              </button>
            </form>

            {/* Dismiss */}
            <div className="mt-3 text-center">
              <button
                onClick={skip}
                className={c.skip}
              >
                Agora não
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
