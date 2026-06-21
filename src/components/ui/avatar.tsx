import { type HTMLAttributes } from "react";

interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: "sm" | "md" | "lg" | "xl";
  imageClassName?: string;
}

const sizeClasses = {
  sm: "w-10 h-10 text-sm",
  md: "w-14 h-14 text-base",
  lg: "w-20 h-20 text-xl",
  xl: "w-[88px] h-[88px] text-2xl",
};

export function Avatar({ src, alt, fallback, size = "md", className = "", imageClassName = "", ...props }: AvatarProps) {
  return (
    <div
      className={[
        "relative rounded-full overflow-hidden bg-[var(--color-surface-elevated)] border-2 border-[var(--color-border)] flex items-center justify-center shrink-0",
        sizeClasses[size],
        className,
      ].join(" ")}
      {...props}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt ?? ""} className={`w-full h-full object-cover ${imageClassName}`} />
      ) : (
        <span className="font-semibold text-[var(--color-text-muted)] select-none">
          {fallback}
        </span>
      )}
    </div>
  );
}
