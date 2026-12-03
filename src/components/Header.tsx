export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/90 backdrop-blur-md">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 py-4 text-xs text-muted"
      >
        <a className="transition-colors hover:text-gold-300" href="#servicos">
          Serviços
        </a>
        <a className="transition-colors hover:text-gold-300" href="#trabalhos">
          Trabalhos
        </a>
        <a className="transition-colors hover:text-gold-300" href="#sobre">
          O ateliê
        </a>
        <a className="transition-colors hover:text-gold-300" href="#bastidores">
          Bastidores
        </a>
        <a className="transition-colors hover:text-gold-300" href="#como-chegar">
          Como chegar
        </a>
      </nav>
    </header>
  );
}
