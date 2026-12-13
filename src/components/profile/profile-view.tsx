"use client";

// Client component de propósito: next/dynamic só separa os estilos em chunks de carga sob demanda
// quando é chamado a partir do cliente (em Server Component os dois entram no bundle da rota).
import dynamic from "next/dynamic";
import { geist } from "@/fonts/geist";
import { geistCartao } from "@/fonts/geist-cartao";
import { ContactExchangeModal } from "@/components/profile/shared/contact-exchange-modal";
import { EventTracker } from "@/components/profile/shared/event-tracker";
import cartaoStyles from "@/components/profile/styles/cartao/cartao.module.css";
import type { ProfileStyle, UserProfile } from "@/types";

// Cada estilo é um chunk próprio: Motion e a cena do crachá não entram no Cartão.
const CrachaProfile = dynamic(() => import("@/components/profile/styles/cracha/cracha-profile"));
const CartaoProfile = dynamic(() => import("@/components/profile/styles/cartao/cartao-profile"));

export function ProfileView({
  profile,
  page,
  qrUrl,
  style,
}: {
  profile: UserProfile;
  page: string;
  qrUrl: string;
  style: ProfileStyle;
}) {
  const shared = (
    <>
      <ContactExchangeModal
        profileName={profile.name}
        page={page}
        variant={style === "cartao" ? "light" : "dark"}
      />
      <EventTracker page={page} />
    </>
  );

  if (style === "cartao") {
    return (
      <div data-style="cartao" className={`${geistCartao.variable} ${cartaoStyles.root}`}>
        <CartaoProfile profile={profile} page={page} />
        {shared}
      </div>
    );
  }

  return (
    <div
      data-style="cracha"
      className={`${geist.variable} profile-root profile-bg relative min-h-screen overflow-x-clip`}
    >
      <CrachaProfile profile={profile} page={page} qrUrl={qrUrl} />
      {shared}
    </div>
  );
}
