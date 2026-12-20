import { QRCodeSVG } from "qrcode.react";

/** QR em primary sobre fundo transparente (a cor vem do texto do contêiner: currentColor). */
export function QrCode({ value, size, label, className = "" }: { value: string; size: number; label: string; className?: string }) {
  return (
    <div className={`rounded-tile bg-bg p-4 text-primary ${className}`}>
      <QRCodeSVG value={value} size={size} bgColor="transparent" fgColor="currentColor" level="M" role="img" aria-label={label} />
    </div>
  );
}
