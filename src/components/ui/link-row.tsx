import type { ReactNode } from "react";
import { IconTile } from "@/components/ui/icon-tile";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";

type LinkRowProps = {
  /** Link externo (abre em nova aba). Sem `href`, a linha é um botão e usa `onClick`. */
  href?: string;
  onClick?: () => void;
  /** Ícone Phosphor (24 px) dentro do IconTile, ou um nó já pronto em `tile`. */
  icon?: ReactNode;
  /** Substitui o IconTile padrão (ex.: avatar). */
  tile?: ReactNode;
  label: string;
  detail?: string;
  /** Final da linha; padrão: seta de link externo. */
  trailing?: ReactNode;
  /** Descrição em quantas linhas precisar, sem reticências. */
  wrapDetail?: boolean;
  "aria-current"?: "true";
};

const row =
  "-mx-4 flex w-[calc(100%+2rem)] items-center gap-4 px-4 py-3 text-left transition-[background-color,box-shadow] hover:bg-bg/60 active:shadow-[inset_0_1px_2px_0_rgb(0_0_0/0.06)]";

/** Linha de link: ícone em IconTile, rótulo, endereço e seta. Com `href` abre em nova aba; com `onClick` é um botão. */
export function LinkRow({
  href,
  onClick,
  icon,
  tile,
  label,
  detail,
  trailing,
  wrapDetail,
  ...rest
}: LinkRowProps) {
  const content = (
    <>
      {tile ?? <IconTile>{icon}</IconTile>}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-body font-semibold">{label}</span>
        {detail && (
          <span className={`text-secondary text-text-2 ${wrapDetail ? "" : "truncate"}`}>{detail}</span>
        )}
      </span>
      {trailing ?? (
        <ArrowUpRightIcon
          size={20}
          aria-hidden="true"
          className="shrink-0 text-text-2"
        />
      )}
    </>
  );
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={row}
        {...rest}
      >
        {content}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={row} {...rest}>
      {content}
    </button>
  );
}
