"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { CircleNotchIcon } from "@phosphor-icons/react/dist/ssr/CircleNotch";
import { PaperPlaneRightIcon } from "@phosphor-icons/react/dist/ssr/PaperPlaneRight";
import { UserPlusIcon } from "@phosphor-icons/react/dist/ssr/UserPlus";
import { BippoMascot } from "@/components/brand/BippoMascot";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  createProfileUrl,
  maskPhone,
  toE164,
  validateEmail,
  validateName,
  validatePhone,
} from "@/lib/exchange";
import { sendExchange } from "@/lib/events";
import { PRODUCT_NAME } from "@/lib/product";
import { useVirtualKeyboard } from "@/lib/virtual-keyboard";

export type Recipient = { name: string; page: string };

type Props = {
  open: boolean;
  onClose: () => void;
  recipient: Recipient;
  /** Modo Evento: mostra "Enviar para toda a equipe (N)". */
  team?: { members: Recipient[] };
  /** Slug do evento (Modo Evento), gravado na coluna Evento da planilha. */
  eventSlug?: string;
  /** Contato de quem recebe já baixado nesta sessão. */
  saved: boolean;
  onSave: () => void;
};

type Errors = { name?: string; phone?: string; email?: string };
type Status = "idle" | "sending" | "success" | "error";

const firstName = (name: string) => name.split(" ")[0];

/** Bottom sheet "Trocar contato": formulário, envio e tela de sucesso (DESIGN.md "Trocar contato"). */
export function ExchangeSheet({
  open,
  onClose,
  recipient,
  team,
  eventSlug,
  saved,
  onSave,
}: Props) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [toTeam, setToTeam] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [contactMissing, setContactMissing] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [sentToTeam, setSentToTeam] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const mascot = useRef<SVGSVGElement>(null);
  const requestId = useRef<{ id: string; key: string } | null>(null);
  const hintId = useId();
  const first = firstName(recipient.name);
  const sending = status === "sending";
  const success = status === "success";
  // teclado virtual aberto sobre o formulário: o botão sai do rodapé fixo e vai para o fim do formulário
  const keyboard = useVirtualKeyboard(form, open && !success);

  // Foco no Nome só com mouse/teclado físico: no celular o teclado não abre sozinho.
  useEffect(() => {
    if (open && window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      nameInput.current?.focus();
  }, [open]);

  function handleClose() {
    onClose();
    if (status === "success") {
      // reabrir começa um formulário novo
      setName("");
      setCompany("");
      setPhone("");
      setEmail("");
      setToTeam(false);
      setStatus("idle");
    }
    setErrors({});
    setContactMissing(false);
  }

  const setError = (field: keyof Errors, message?: string) =>
    setErrors((e) => ({ ...e, [field]: message }));

  // Enter avança para o próximo campo; no último, envia.
  function onKeyDown(e: KeyboardEvent<HTMLFormElement>) {
    const target = e.target as HTMLElement;
    if (
      e.key !== "Enter" ||
      target.tagName !== "INPUT" ||
      (target as HTMLInputElement).type === "checkbox"
    )
      return;
    const fields = [
      ...e.currentTarget.querySelectorAll<HTMLInputElement>(
        'input:not([type="checkbox"])',
      ),
    ];
    const i = fields.indexOf(target as HTMLInputElement);
    if (i >= 0 && i < fields.length - 1) {
      e.preventDefault();
      fields[i + 1].focus();
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const next: Errors = {
      name: validateName(name),
      phone: validatePhone(phone),
      email: validateEmail(email),
    };
    const missing = !phone.trim() && !email.trim();
    setErrors(next);
    setContactMissing(missing);
    if (next.name || next.phone || next.email || missing) {
      const field = next.name
        ? "name"
        : next.phone || missing
          ? "phone"
          : "email";
      form.current
        ?.querySelector<HTMLInputElement>(`input[name="${field}"]`)
        ?.focus();
      return;
    }

    setStatus("sending");
    // um id por tentativa de envio, mantido nas repetições (a planilha ignora linhas já gravadas)
    const targets = toTeam && team ? team.members : [recipient];
    // (se a pessoa mudou os dados depois de uma falha, é um envio novo)
    const key = JSON.stringify([
      targets.map((t) => t.page),
      name.trim(),
      company.trim(),
      phone,
      email.trim(),
    ]);
    if (requestId.current?.key !== key)
      requestId.current = { id: crypto.randomUUID(), key };
    const ok = await sendExchange({
      id: requestId.current.id,
      recipients: targets.map((t) => t.page),
      name: name.trim(),
      company: company.trim() || undefined,
      whatsapp: phone.trim() ? toE164(phone) : undefined,
      email: email.trim() || undefined,
      eventSlug: team ? eventSlug : undefined,
    });
    if (ok) {
      requestId.current = null;
      setSentToTeam(toTeam && !!team);
      setStatus("success");
    } else {
      setStatus("error");
    }
  }

  // O "bip" do mascote é o mesmo do clique: um clique sintético, uma vez por sucesso.
  useEffect(() => {
    if (!success || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame = requestAnimationFrame(() => {
      mascot.current?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    return () => cancelAnimationFrame(frame);
  }, [success]);

  const submit = (
    <Button
      key="submit"
      type="submit"
      aria-busy={sending}
      disabled={sending}
      icon={
        sending ? (
          <CircleNotchIcon
            size={20}
            className="animate-spin"
            aria-hidden="true"
          />
        ) : (
          <PaperPlaneRightIcon size={20} aria-hidden="true" />
        )
      }
      className="disabled:opacity-80"
    >
      {sending
        ? "Enviando…"
        : toTeam && team
          ? "Enviar para a equipe"
          : `Enviar para ${first}`}
    </Button>
  );
  const privacy = (
    <p key="privacy" className="text-caption text-text-2">
      {toTeam && team
        ? "Só a equipe recebe seus dados."
        : `Só ${first} recebe seus dados.`}{" "}
      <Link
        href="/privacidade"
        className="font-medium text-primary underline underline-offset-2"
      >
        Política de privacidade
      </Link>
    </p>
  );

  const successBody = (
    <div className="flex flex-col gap-6">
      <div className="flex justify-center">
        <BippoMascot size={88} interactive tone="neutral" svgRef={mascot} />
      </div>
      {!saved && !sentToTeam && (
        <Button
          icon={<UserPlusIcon size={20} aria-hidden="true" />}
          onClick={onSave}
        >
          Salvar contato de {first}
        </Button>
      )}
      <Card className="flex flex-col gap-4 p-5">
        <div className="flex flex-col gap-1">
          <h3 className="text-section">Crie seu {PRODUCT_NAME} grátis</h3>
          <p className="text-body text-text-2">
            Tenha um cartão como este em 2 minutos.
          </p>
        </div>
        <ButtonLink
          variant="secondary"
          href={createProfileUrl({ name, company, phone, email })}
        >
          Criar meu {PRODUCT_NAME}
        </ButtonLink>
      </Card>
    </div>
  );

  return (
    <BottomSheet
      open={open}
      onClose={handleClose}
      title={success ? "Contato enviado" : "Trocar contato"}
      description={
        success
          ? sentToTeam
            ? "A equipe recebeu seus dados."
            : `${first} recebeu seus dados.`
          : `Envie seu contato para ${first}. Você já tem o contato salvo aqui.`
      }
    >
      {success ? (
        successBody
      ) : (
        <form
          ref={form}
          onSubmit={handleSubmit}
          onKeyDown={onKeyDown}
          noValidate
          className="flex flex-col gap-4"
        >
          {status === "error" && (
            <p
              role="alert"
              className="rounded-tile bg-surface px-4 py-3 text-secondary font-semibold text-danger"
            >
              Não foi possível enviar. Tente de novo.
            </p>
          )}
          <Input
            ref={nameInput}
            label="Nome"
            name="name"
            autoComplete="name"
            autoCapitalize="words"
            enterKeyHint="next"
            placeholder="Seu nome"
            required
            disabled={sending}
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => setError("name", validateName(name))}
            error={errors.name}
          />
          <Input
            label="Empresa (opcional)"
            name="company"
            autoComplete="organization"
            autoCapitalize="words"
            enterKeyHint="next"
            placeholder="Onde você trabalha"
            disabled={sending}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
          <Input
            label="WhatsApp"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            placeholder="(11) 99999-9999"
            aria-describedby={hintId}
            disabled={sending}
            value={phone}
            onChange={(e) => {
              setPhone(maskPhone(e.target.value));
              if (contactMissing) setContactMissing(false);
            }}
            onBlur={() => setError("phone", validatePhone(phone))}
            error={errors.phone}
          />
          <Input
            label="E-mail"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            enterKeyHint="send"
            placeholder="seu@email.com"
            aria-describedby={hintId}
            disabled={sending}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (contactMissing) setContactMissing(false);
            }}
            onBlur={() => setError("email", validateEmail(email))}
            error={errors.email}
          />
          <p
            id={hintId}
            className={`-mt-2 text-caption ${contactMissing ? "text-danger" : "text-text-2"}`}
          >
            Preencha pelo menos um
          </p>
          {team && (
            <label className="flex min-h-11 items-center gap-3 text-body">
              <input
                type="checkbox"
                checked={toTeam}
                disabled={sending}
                onChange={(e) => setToTeam(e.target.checked)}
                className="size-5 shrink-0 accent-brand-text"
              />
              Enviar para toda a equipe ({team.members.length})
            </label>
          )}
          {/* Teclado fechado: botão fixo no rodapé do sheet (sticky), com o texto de privacidade abaixo.
              Teclado aberto: no fluxo, no fim do formulário, depois do texto de privacidade; a área visível fica para os
              campos (Enter no último campo envia). As chaves mantêm o mesmo botão no DOM nas duas posições. */}
          <div className={`flex flex-col gap-3 pt-3 ${keyboard ? "" : "sticky bottom-0 bg-bg"}`}>
            {keyboard ? [privacy, submit] : [submit, privacy]}
          </div>
        </form>
      )}
    </BottomSheet>
  );
}
