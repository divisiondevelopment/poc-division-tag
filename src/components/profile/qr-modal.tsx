"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

interface QrModalProps {
  onClose: () => void;
}

export function QrModal({ onClose }: QrModalProps) {
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  // Close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-5"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl p-6 w-full max-w-[280px] shadow-[0_8px_48px_rgba(10,23,48,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <p className="font-semibold text-[#0A1730]">Meu QR Code</p>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="w-7 h-7 flex items-center justify-center rounded-full text-[#7A90B0] hover:bg-[#F4F7FB] hover:text-[#0A1730] transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* QR Code */}
        <div className="flex justify-center">
          {url ? (
            <QRCodeSVG
              value={url}
              size={208}
              bgColor="#FFFFFF"
              fgColor="#0A1730"
              level="M"
            />
          ) : (
            <div className="w-[208px] h-[208px] bg-[#F4F7FB] rounded animate-pulse" />
          )}
        </div>

        <p className="text-[11px] text-center text-[#7A90B0] mt-4 leading-snug">
          Aponte a câmera para acessar este perfil
        </p>
      </div>
    </div>
  );
}
