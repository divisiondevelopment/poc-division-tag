export function PoweredBy({ className = "text-caption" }: { className?: string }) {
  return (
    <p className={`text-ice-70 ${className}`}>
      Powered by{" "}
      <a
        href="https://divisiondev.com.br"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-ice no-underline transition-colors hover:text-highlight hover:underline"
      >
        Division Development
      </a>
    </p>
  );
}

export function ProfileFooter() {
  return (
    <footer
      className="reveal flex flex-col items-center gap-2 pb-4 text-center text-caption"
      style={{ animationDelay: "300ms" }}
    >
      <span className="font-medium text-ice-70">Division Tag</span>
      <PoweredBy />
      <a
        href="/division-tag"
        className="text-ice-70 no-underline transition-colors hover:text-ice hover:underline"
      >
        O que é o Division Tag?
      </a>
    </footer>
  );
}
