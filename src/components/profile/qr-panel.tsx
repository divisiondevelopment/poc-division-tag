"use client";

import { QRCodeSVG } from "qrcode.react";
import { QR_BG, QR_FG } from "@/lib/tokens";

export function QrPanel({ url }: { url: string }) {
  return (
    <div
      className="reveal flex h-full w-full flex-col items-center justify-center gap-6 rounded-card border border-line bg-glass p-6 text-center shadow-glass backdrop-blur-glass"
      style={{ animationDelay: "240ms" }}
    >
      {/* QR em fundo branco para leitura */}
      <div className="rounded-control bg-white p-4">
        <QRCodeSVG value={url} size={192} bgColor={QR_BG} fgColor={QR_FG} level="M" />
      </div>
      <p className="max-w-[240px] text-body text-ice-70">
        Aponte a câmera para salvar meu contato
      </p>
    </div>
  );
}
