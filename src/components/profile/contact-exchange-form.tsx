"use client";

import { useState, useEffect, type FormEvent } from "react";
import { Avatar } from "@/components/ui/avatar";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { visitorUrl } from "@/lib/mock-profile";
import { QrPanel } from "@/components/profile/qr-panel";
import { ICON, fieldClass, iconButtonClass, primaryButtonClass, textLinkClass } from "@/components/profile/styles";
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

  const phoneInput = (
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
      className={`${fieldClass} placeholder:text-transparent`}
    />
  );

  return (
    <div className="profile-root fixed inset-0 z-40 overflow-y-auto bg-navy">
      <div className="relative mx-auto flex min-h-full w-full max-w-[900px] flex-col items-center justify-center gap-8 px-4 py-12 lg:flex-row lg:items-stretch">
        {/* Form */}
        <div className="relative w-full max-w-[420px] lg:w-[420px] lg:flex-none">
          <div className="glow-avatar" aria-hidden="true" />
          <section className="reveal relative flex h-full flex-col gap-6 rounded-card border border-line bg-glass p-6 shadow-glass backdrop-blur-glass">
            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-8 text-center">
                <div className="flex size-14 items-center justify-center rounded-full border border-line bg-glass-strong text-highlight">
                  <Check size={28} strokeWidth={ICON.strokeWidth} aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-2">
                  <h2 className="text-role font-semibold text-ice">Contato enviado!</h2>
                  <p className="text-body text-ice-70">
                    {profileName} receberá seus dados em breve.
                  </p>
                </div>
                <button onClick={onBack} className={`${textLinkClass} inline-flex items-center gap-2`}>
                  <ArrowLeft {...ICON} />
                  Voltar ao perfil
                </button>
              </div>
            ) : (
              <>
                <div className="absolute left-4 top-4">
                  <button onClick={onBack} aria-label="Voltar" className={iconButtonClass}>
                    <ArrowLeft {...ICON} />
                  </button>
                </div>

                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="rounded-full border-2 border-brand p-1">
                    <Avatar
                      src={profileAvatar}
                      alt={profileName}
                      fallback={profileAvatarFallback}
                      size="xl"
                      imageClassName="object-top"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-caption font-medium tracking-wide text-ice-70">
                      Division Tag Connect
                    </p>
                    <h2 className="text-role font-semibold text-ice">
                      Trocar contato com {profileName}
                    </h2>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <div className="relative">
                    <input
                      type="text"
                      required
                      aria-label="Nome · Empresa"
                      placeholder="Nome · Empresa"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`${fieldClass} placeholder:text-transparent`}
                    />
                    {!name && (
                      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-body text-ice-70">
                        Nome · Empresa <span className="text-highlight">*</span>
                      </span>
                    )}
                  </div>

                  <div className="relative">
                    {phoneInput}
                    {!phone && (
                      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-body text-ice-70">
                        Número <span className="text-highlight">*</span>
                      </span>
                    )}
                  </div>

                  <input
                    type="email"
                    inputMode="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`${fieldClass} placeholder:text-ice-70`}
                  />

                  <p className="text-caption text-ice-70">
                    Apenas <span className="font-medium text-ice">{profileName}</span> terá acesso aos seus dados.
                  </p>

                  <button type="submit" className={primaryButtonClass}>
                    Enviar
                    <ArrowRight {...ICON} />
                  </button>
                </form>
              </>
            )}
          </section>
        </div>

        {/* QR — desktop */}
        <div className="hidden flex-col items-center gap-4 lg:flex lg:flex-1">
          <div className="w-full flex-1">
            <QrPanel url={visitorUrl(page)} />
          </div>
          <PoweredBy />
        </div>
      </div>
    </div>
  );
}
