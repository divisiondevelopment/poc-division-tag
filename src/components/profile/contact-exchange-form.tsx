"use client";

import { useState, useEffect, type FormEvent } from "react";
import { Avatar } from "@/components/ui/avatar";
import { QRCodeSVG } from "qrcode.react";
import { visitorUrl } from "@/lib/mock-profile";
import { PoweredBy } from "@/components/profile/profile-footer";
import { trackEvent } from "@/lib/events";

interface Props {
  profileName: string;
  page: string;
  profileAvatar?: string;
  profileAvatarFallback?: string;
  onBack: () => void;
}

function nationalDigits(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("55")) d = d.slice(2);
  return d.slice(0, 11);
}

function maskBrPhone(raw: string): string {
  const d = nationalDigits(raw);
  if (d.length === 0) return "+55 ";
  if (d.length <= 2) return `+55 (${d}`;
  if (d.length <= 6) return `+55 (${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `+55 (${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `+55 (${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

const inputClass =
  "w-full px-4 py-3.5 rounded-lg border border-[#E2E8F4] text-base text-[#0A1730] placeholder:text-[#B0BDCF] focus:outline-none focus:border-[#174EBC] focus:ring-1 focus:ring-[#174EBC] transition-colors bg-white";

export function ContactExchangeForm({
  profileName,
  page,
  profileAvatar,
  profileAvatarFallback,
  onBack,
}: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem("phone");
    if (input instanceof HTMLInputElement) {
      const digits = nationalDigits(phone);
      input.setCustomValidity(
        digits.length === 10 || digits.length === 11 ? "" : "Informe o DDD e o número",
      );
    }
    if (!e.currentTarget.reportValidity()) return;
    setSubmitted(true);
    void trackEvent("envio", { page, name: name.trim(), whatsapp: phone.replace(/\D/g, "") });
  }

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-[#174EBC] md:bg-[var(--color-background)]">
      <div className="min-h-full flex flex-col md:flex-row md:min-h-screen">

        {/* Left panel — form */}
        <div className="flex flex-col flex-1 md:items-center md:justify-center md:py-16 md:px-8">

          {/* Card wrapper: full-screen on mobile, contained on desktop */}
          <div className="flex flex-col flex-1 md:flex-none md:w-full md:max-w-[440px] md:rounded-[24px] md:overflow-hidden md:shadow-[0_4px_40px_rgba(10,23,48,0.12)]">

            {/* Blue header */}
            <div className="h-[220px] bg-[#174EBC] relative shrink-0">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-10">
                <Avatar
                  src={profileAvatar}
                  alt={profileName}
                  fallback={profileAvatarFallback}
                  size="xl"
                  className="ring-4 ring-white shadow-lg"
                  imageClassName="object-top"
                />
              </div>
            </div>

            {/* White card */}
            <div className="flex-1 bg-white rounded-t-3xl md:rounded-none relative pt-[60px] px-6 pb-12">
              {submitted ? (
                <div className="flex flex-col items-center text-center py-8 gap-4">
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
                    <h2 className="text-xl font-bold text-[#0A1730]">Contato enviado!</h2>
                    <p className="text-[#7A90B0] text-sm mt-1.5 leading-snug">
                      {profileName} receberá seus dados em breve.
                    </p>
                  </div>
                  <button
                    onClick={onBack}
                    className="mt-2 text-sm text-[#174EBC] font-medium hover:underline"
                  >
                    ← Voltar ao perfil
                  </button>
                </div>
              ) : (
                <>
                  {/* Back arrow — inside white card */}
                  <button
                    onClick={onBack}
                    aria-label="Voltar"
                    className="absolute top-5 left-5 w-8 h-8 flex items-center justify-center rounded-full text-[#7A90B0] hover:bg-[#F4F7FB] hover:text-[#0A1730] transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="19" y1="12" x2="5" y2="12" />
                      <polyline points="12 19 5 12 12 5" />
                    </svg>
                  </button>

                  {/* Header */}
                  <div className="text-center mb-6">
                    <p className="text-xs font-medium text-[#7A90B0] mb-1.5 tracking-wide">
                      Division Tag Connect
                    </p>
                    <h2 className="text-xl font-semibold text-[#0A1730] leading-snug">
                      Trocar contato com {profileName}
                    </h2>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="flex flex-col gap-3">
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
                        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#B0BDCF]">
                          Nome · Empresa <span className="text-[#DC2626]">*</span>
                        </span>
                      )}
                    </div>

                    <div className="relative">
                      <input
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        required
                        aria-label="Número"
                        placeholder="Número"
                        value={phone}
                        onPointerDown={() => {
                          if (nationalDigits(phone).length > 0) return;
                          setPhone("+55 ");
                        }}
                        onFocus={(e) => {
                          requestAnimationFrame(() => {
                            const len = e.target.value.length;
                            if (len > 0) e.target.setSelectionRange(len, len);
                          });
                        }}
                        onBlur={(e) => {
                          if (nationalDigits(e.target.value).length === 0) setPhone("");
                        }}
                        onChange={(e) => {
                          const next = maskBrPhone(e.target.value);
                          setPhone(next);
                          const digits = nationalDigits(next);
                          e.target.setCustomValidity(
                            digits.length === 10 || digits.length === 11 ? "" : "Informe o DDD e o número",
                          );
                        }}
                        className={`${inputClass} placeholder:text-transparent`}
                      />
                      {!phone && (
                        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#B0BDCF]">
                          Número <span className="text-[#DC2626]">*</span>
                        </span>
                      )}
                    </div>

                    <input
                      type="email"
                      inputMode="email"
                      placeholder="seu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />

                    <p className="text-xs text-[#7A90B0] -mt-0.5">
                      Apenas <span className="font-medium">{profileName}</span> terá acesso aos seus dados.
                    </p>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-lg bg-[#174EBC] text-white text-base font-semibold hover:bg-[#1247A3] transition-colors mt-1"
                    >
                      Enviar →
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right panel — QR code, desktop only */}
        <div className="hidden md:flex md:flex-1 md:items-center md:justify-center bg-[var(--color-surface-elevated)] border-l border-[var(--color-border)] min-h-screen">
          <div className="flex flex-col items-center gap-6 text-center px-10">
            <div>
              <p className="font-semibold text-[#0A1730] text-base">Aponte seu celular</p>
              <p className="text-[#7A90B0] text-sm mt-1">
                Escaneie o QR Code para acessar este perfil
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-[0_4px_32px_rgba(10,23,48,0.08)]">
              <QRCodeSVG
                value={visitorUrl(page)}
                size={192}
                bgColor="#FFFFFF"
                fgColor="#0A1730"
                level="M"
              />
            </div>

            <PoweredBy />
          </div>
        </div>
      </div>
    </div>
  );
}
