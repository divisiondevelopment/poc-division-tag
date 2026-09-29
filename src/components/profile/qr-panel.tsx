"use client";

import { QRCodeSVG } from "qrcode.react";

export function QrPanel({ url }: { url: string }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center px-2 md:gap-8 md:px-10">
      <div className="bg-white rounded-2xl p-6 shadow-[0_4px_32px_rgba(10,23,48,0.08)]">
        <QRCodeSVG
          value={url}
          size={192}
          bgColor="#FFFFFF"
          fgColor="#0A1730"
          level="M"
        />
      </div>

      <div className="max-w-[240px]">
        <p className="text-[#0A1730] font-semibold text-base leading-snug">
          Aponte seu celular para salvar o contato
        </p>
        <p className="text-[#7A90B0] text-sm mt-1.5">
          Escaneie o QR Code para acessar este perfil
        </p>
      </div>
    </div>
  );
}
