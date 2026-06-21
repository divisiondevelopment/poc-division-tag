export function ProfileFooter() {
  return (
    <footer className="mt-4 pb-4 text-center">
      <p className="text-[#7A90B0] text-xs">
        Powered by{" "}
        <span className="font-semibold text-[#174EBC]">Division Tag</span>
      </p>
      <p className="text-[#7A90B0] text-sm mt-2">
        Quer ter o seu?{" "}
        <a href="/signup" className="text-[#174EBC] font-medium no-underline hover:underline">
          Criar conta
        </a>
        <span className="mx-1.5">·</span>
        <a href="/login" className="text-[#174EBC] font-medium no-underline hover:underline">
          Entrar
        </a>
      </p>
    </footer>
  );
}
