import { useId, type ComponentPropsWithoutRef } from "react";

type InputProps = Omit<ComponentPropsWithoutRef<"input">, "id"> & {
  label: string;
  /** Mensagem de erro: troca a borda para danger. */
  error?: string;
};

/** Campo de texto: 56 px, raio 16, borda border; foco em accent-text, erro em danger. */
export function Input({ label, error, className = "", ...rest }: InputProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-secondary text-text-2">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`h-14 w-full rounded-input border-[1.5px] bg-bg px-4 text-body text-primary placeholder:text-text-3 focus-visible:outline-none ${
          error ? "border-danger" : "border-border focus-visible:border-accent-text"
        } ${className}`}
        {...rest}
      />
      {error && (
        <p id={errorId} className="text-caption text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
