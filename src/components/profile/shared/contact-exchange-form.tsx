"use client";

import { useState, useEffect, type FormEvent } from "react";
import { Avatar } from "@/components/ui/avatar";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from "@phosphor-icons/react";
import { ICON_SIZE, ctaClass, fieldClass, iconButtonClass, textLinkClass } from "@/components/profile/shared/styles";
import { PoweredBy } from "@/components/profile/shared/profile-footer";
import { trackEvent } from "@/lib/events";
import light from "./exchange-light.module.css";

interface Props {
  profileName: string;
  page: string;
  profileAvatar?: string;
  profileAvatarFallback?: string;
  onBack: () => void;
  variant?: "dark" | "light"; // "light" = estilo Cartão
}

const dark = {
  root: "profile-root profile-bg fixed inset-0 z-40 overflow-y-auto",
  wrap: "relative mx-auto flex min-h-full w-full max-w-[440px] flex-col items-center justify-center gap-6 px-4 py-12",
  panel: "relative flex flex-col gap-6 rounded-card border border-line bg-navy p-6 shadow-cta",
  doneIcon: "flex size-14 items-center justify-center rounded-full bg-surface-opaque text-highlight",
  title: "text-role font-semibold text-ice",
  text: "text-body text-ice-70",
  eyebrow: "text-caption font-medium tracking-wide text-ice-70",
  link: `${textLinkClass} inline-flex items-center gap-2`,
  iconBtn: iconButtonClass,
  ring: "rounded-full border-2 border-brand p-1",
  fieldHidden: `${fieldClass} placeholder:text-transparent`,
  fieldEmail: `${fieldClass} placeholder:text-ice-70`,
  ph: "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-body text-ice-70",
  star: "text-highlight",
  note: "text-caption text-ice-70",
  strong: "font-medium text-ice",
  cta: `${ctaClass} mt-1 w-full`,
};
const lightCls = {
  root: light.overlay,
  wrap: "",
  panel: `${light.panel} ${light.stack}`,
  doneIcon: light.done,
  title: light.title,
  text: light.text,
  eyebrow: "",
  link: light.link,
  iconBtn: light.iconBtn,
  ring: "",
  fieldHidden: `${light.field} ${light.fieldHidden}`,
  fieldEmail: light.field,
  ph: light.ph,
  star: light.star,
  note: light.note,
  strong: light.strong,
  cta: light.cta,
};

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
  variant = "dark",
}: Props) {
  const c = variant === "light" ? lightCls : dark;
  const isLight = variant === "light";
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
      className={c.fieldHidden}
    />
  );

  return (
    <div className={c.root}>
      <div className={isLight ? "contents" : c.wrap}>
        {/* Form: o QR agora está no verso do crachá, sem painel separado */}
        <div className={isLight ? "contents" : "relative w-full"}>
          <section className={c.panel}>
            {submitted ? (
              <div className="flex flex-col items-center gap-4 py-8 text-center">
                <div className={c.doneIcon}>
                  <CheckIcon size={28} weight="bold" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-2">
                  <h2 className={c.title}>Contato enviado!</h2>
                  <p className={c.text}>
                    {profileName} receberá seus dados em breve.
                  </p>
                </div>
                <button onClick={onBack} className={c.link}>
                  <ArrowLeftIcon size={ICON_SIZE} weight="bold" />
                  Voltar ao perfil
                </button>
              </div>
            ) : (
              <>
                <div className={isLight ? light.back : "absolute left-4 top-4"}>
                  <button onClick={onBack} aria-label="Voltar" className={c.iconBtn}>
                    <ArrowLeftIcon size={ICON_SIZE} weight="bold" />
                  </button>
                </div>

                <div className="flex flex-col items-center gap-4 text-center">
                  {isLight ? (
                    <div className={light.avatarSq}>
                      {profileAvatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={profileAvatar} alt={profileName} />
                      ) : (
                        <span>{profileAvatarFallback}</span>
                      )}
                    </div>
                  ) : (
                    <div className={c.ring}>
                      <Avatar
                        src={profileAvatar}
                        alt={profileName}
                        fallback={profileAvatarFallback}
                        size="xl"
                        imageClassName="object-top"
                      />
                    </div>
                  )}
                  <div className="flex flex-col gap-2">
                    {!isLight && <p className={c.eyebrow}>Division Tag Connect</p>}
                    <h2 className={c.title}>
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
                      className={c.fieldHidden}
                    />
                    {!name && (
                      <span className={c.ph}>
                        Nome · Empresa <span className={c.star}>*</span>
                      </span>
                    )}
                  </div>

                  <div className="relative">
                    {phoneInput}
                    {!phone && (
                      <span className={c.ph}>
                        Número <span className={c.star}>*</span>
                      </span>
                    )}
                  </div>

                  <input
                    type="email"
                    inputMode="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={c.fieldEmail}
                  />

                  <p className={c.note}>
                    Apenas <span className={c.strong}>{profileName}</span> terá acesso aos seus dados.
                  </p>

                  <button type="submit" className={c.cta}>
                    Enviar
                    <ArrowRightIcon size={ICON_SIZE} weight="bold" />
                  </button>
                </form>
              </>
            )}
          </section>
        </div>

        {isLight ? null : <PoweredBy />}
      </div>
    </div>
  );
}
