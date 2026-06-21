import { type HTMLAttributes } from "react";

interface SeparatorProps extends HTMLAttributes<HTMLHRElement> {
  orientation?: "horizontal" | "vertical";
}

export function Separator({ orientation = "horizontal", className = "", ...props }: SeparatorProps) {
  if (orientation === "vertical") {
    return (
      <div
        className={["w-px self-stretch bg-[var(--color-border)]", className].join(" ")}
        role="separator"
        aria-orientation="vertical"
      />
    );
  }

  return (
    <hr
      className={["border-none h-px bg-[var(--color-border)]", className].join(" ")}
      {...props}
    />
  );
}
