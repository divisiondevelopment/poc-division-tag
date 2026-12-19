import { QRCodeSVG } from "qrcode.react";

/** QR em primary sobre fundo transparente (a cor vem do texto do contêiner: currentColor). */
export function QrCode({ value, size, label }: { value: string; size: number; label: string }) {
  return (
    <div className="rounded-input bg-bg p-4 text-primary">
      <QRCodeSVG value={value} size={size} bgColor="transparent" fgColor="currentColor" level="M" role="img" aria-label={label} />
    </div>
  );
}
