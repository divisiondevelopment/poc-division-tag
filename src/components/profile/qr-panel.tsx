"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

export function QrPanel() {
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  return (
    <div className="flex flex-col items-center gap-8 text-center px-10">
      <div className="bg-white rounded-2xl p-6 shadow-[0_4px_32px_rgba(10,23,48,0.08)]">
        {url ? (
          <QRCodeSVG
            value={url}
            size={192}
            bgColor="#FFFFFF"
            fgColor="#0A1730"
            level="M"
          />
        ) : (
          <div className="w-48 h-48 bg-[var(--color-surface-elevated)] rounded animate-pulse" />
        )}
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
