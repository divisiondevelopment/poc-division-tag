export function PoweredBy({ className = "text-xs" }: { className?: string }) {
  return (
    <p className={`text-[#7A90B0] ${className}`}>
      Powered by{" "}
      <a
        href="https://divisiondev.com.br"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-[#174EBC] no-underline hover:underline"
      >
        Division Development
      </a>
    </p>
  );
}

export function ProfileFooter() {
  return (
    <footer className="mt-4 pb-4 text-center">
      <PoweredBy />
      <p className="text-sm mt-2">
        <a href="/division-tag" className="text-[#174EBC] font-medium no-underline hover:underline">
          O que é o Division Tag?
        </a>
      </p>
    </footer>
  );
}
