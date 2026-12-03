export function Footer({
  businessName,
  tagline,
  instagramUrl,
}: {
  businessName: string;
  tagline: string;
  instagramUrl: string;
}) {
  const instagramHandle = instagramUrl
    ? instagramUrl.replace(/\/+$/, "").split("/").pop()
    : "";

  return (
    <footer className="border-t border-white/10 bg-ink-950 px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-3xl text-cream">{businessName}</p>
          <p className="mt-2 text-sm text-muted">{tagline}</p>
          <p className="mt-4 text-xs font-semibold tracking-[0.14em] text-gold uppercase">
            Atendimento por ordem de chegada · sem agendamento
          </p>
        </div>

        <div className="text-left sm:text-right">
          {instagramUrl ? (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gold-200 underline underline-offset-4 hover:text-gold-300"
            >
              Instagram · @{instagramHandle}
            </a>
          ) : null}
          <p className="mt-3 text-xs text-muted">
            © {new Date().getFullYear()} {businessName}
          </p>
        </div>
      </div>
    </footer>
  );
}
