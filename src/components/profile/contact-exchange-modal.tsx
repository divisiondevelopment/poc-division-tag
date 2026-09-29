"use client";

import { useState, useEffect, type FormEvent } from "react";
import { X } from "lucide-react";
import { trackEvent } from "@/lib/events";

interface Props {
  profileName: string;
  page: string;
}

function maskPhone(raw: string): string {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

const inputClass =
  "w-full px-4 py-3 rounded-lg border border-[#E2E8F4] text-sm text-[#0A1730] placeholder:text-[#B0BDCF] focus:outline-none focus:border-[#174EBC] focus:ring-1 focus:ring-[#174EBC] transition-colors bg-white";

export function ContactExchangeModal({ profileName, page }: Props) {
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-5"
      onClick={close}
    >
      <div
        className="w-full max-w-[360px] bg-white rounded-[20px] p-6 shadow-[0_8px_48px_rgba(0,0,0,0.15)]"
        onClick={(e) => e.stopPropagation()}
      >
        {submitted ? (
          <div className="flex flex-col items-center text-center py-4 gap-4">
            <div className="w-14 h-14 rounded-full bg-[#EEF4FF] flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#174EBC"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0A1730]">Contato enviado!</h2>
              <p className="text-[#7A90B0] text-sm mt-1.5 leading-snug">
                {profileName} receberá seus dados em breve.
              </p>
            </div>
            <button
              onClick={close}
              className="text-sm text-[#174EBC] font-medium hover:underline"
            >
              Fechar
            </button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold text-[#0A1730] leading-snug">
                  Trocar contato com {profileName}
                </h2>
                <p className="text-[#7A90B0] text-sm mt-1 leading-snug">
                  Deixe seus dados e {profileName} entra em contato
                </p>
              </div>
              <button
                onClick={close}
                aria-label="Fechar"
                className="shrink-0 w-7 h-7 flex items-center justify-center rounded-full text-[#7A90B0] hover:bg-[#F4F7FB] hover:text-[#0A1730] transition-colors mt-0.5"
              >
                <X size={16} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 mt-5">
              <div className="relative">
                <input
                  type="text"
                  required
                  aria-label="Nome · Empresa"
                  placeholder="Nome · Empresa"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`${inputClass} placeholder:text-transparent`}
                />
                {!name && (
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#B0BDCF] text-sm">
                    Nome · Empresa <span className="text-[#DC2626]">*</span>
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
                  className={`${inputClass} placeholder:text-transparent`}
                />
                {!phone && (
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#B0BDCF] text-sm">
                    WhatsApp — (11) 99999-9999 <span className="text-[#DC2626]">*</span>
                  </span>
                )}
              </div>

              <p className="text-xs text-[#7A90B0]">
                Apenas <span className="font-medium">{profileName}</span> terá acesso aos seus dados.
              </p>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#174EBC] text-white text-sm font-semibold hover:bg-[#1247A3] transition-colors"
              >
                Enviar
              </button>
            </form>

            {/* Dismiss */}
            <div className="text-center mt-3">
              <button
                onClick={skip}
                className="text-sm text-[#7A90B0] hover:text-[#0A1730] transition-colors"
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
