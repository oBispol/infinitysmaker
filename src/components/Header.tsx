export function Header({
  shortName,
  businessName,
}: {
  shortName: string;
  businessName: string;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <a
          href="#inicio"
          className="flex items-center gap-3 self-start"
          aria-label={`${businessName} — voltar ao início`}
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold font-display text-xl text-gold">
            {shortName}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cream">
            {businessName}
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="flex flex-wrap items-center gap-x-7 gap-y-2 text-xs text-muted"
        >
          <a className="transition-colors hover:text-rose-vivid" href="#servicos">
            Serviços
          </a>
          <a className="transition-colors hover:text-rose-vivid" href="#sobre">
            O ateliê
          </a>
          <a className="transition-colors hover:text-rose-vivid" href="#como-chegar">
            Como chegar
          </a>
        </nav>
      </div>
    </header>
  );
}
