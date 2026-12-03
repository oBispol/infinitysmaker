import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { SiteContent } from "../content/site";

export function Gallery({ gallery }: { gallery: SiteContent["gallery"] }) {
  const items = gallery.items;
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? null : items[open];

  const close = () => setOpen(null);
  const prev = () =>
    setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
  const next = () =>
    setOpen((i) => (i === null ? i : (i + 1) % items.length));

  useEffect(() => {
    if (open === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  useEffect(() => {
    if (open === null) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <section id="trabalhos" className="px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
              {gallery.eyebrow}
            </p>
            <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl">
              {gallery.title}{" "}
              <em className="text-gold-metallic">{gallery.titleAccent}</em>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            {gallery.description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((item, index) => (
            <button
              key={item.image}
              type="button"
              onClick={() => setOpen(index)}
              aria-label={`Ampliar ${item.alt}`}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900 transition-colors hover:border-gold/60"
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.src = "/images/placeholder.svg";
                }}
                className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
              />
            </button>
          ))}
        </div>
      </div>

      {current ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={close}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative"
          >
            <img
              src={current.image}
              alt={current.alt}
              className="max-h-[85vh] max-w-[92vw] rounded-2xl border border-gold/30 object-contain"
            />

            <button
              type="button"
              onClick={close}
              autoFocus
              aria-label="Fechar imagem"
              className="absolute -top-3 -right-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-ink-950 text-gold transition-colors hover:bg-ink-800"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={prev}
              aria-label="Foto anterior"
              className="absolute top-1/2 -left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/50 bg-ink-950/90 text-gold transition-colors hover:bg-ink-800 sm:-left-14"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Próxima foto"
              className="absolute top-1/2 -right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/50 bg-ink-950/90 text-gold transition-colors hover:bg-ink-800 sm:-right-14"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
