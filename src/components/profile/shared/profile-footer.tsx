import Link from "next/link";

export function PoweredBy({ className = "" }: { className?: string }) {
  return (
    <p className={`text-caption text-ice-50 ${className}`}>
      Powered by{" "}
      <a
        href="https://divisiondev.com.br"
        target="_blank"
        rel="noopener noreferrer"
        className="no-underline transition-colors hover:text-ice hover:underline"
      >
        Division Development
      </a>
    </p>
  );
}

export function ProfileFooter({ className = "" }: { className?: string }) {
  return (
    <footer className={`flex flex-col items-center gap-2 text-center ${className}`}>
      <PoweredBy />
      <Link
        href="/division-tag"
        className="text-caption text-ice-50 no-underline transition-colors hover:text-ice hover:underline"
      >
        O que é o Division Tag?
      </Link>
    </footer>
  );
}
