import type { SiteContent } from "../content/site";

export function About({ about }: { about: SiteContent["about"] }) {
  return (
    <section
      id="sobre"
      className="bg-[linear-gradient(115deg,#121015,#1a1118)] px-6 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative max-w-lg">
          <img
            src={about.image}
            alt={about.imageAlt}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.src = "/images/placeholder.svg";
            }}
            className="h-[360px] w-full object-cover sm:h-[440px]"
          />
          <span className="absolute -top-3 -left-3 h-24 w-24 border-t border-l border-gold" />
          <p className="absolute right-0 bottom-0 left-0 bg-ink-950/90 px-4 py-3 text-[9px] tracking-[0.14em] text-gold uppercase">
            Espaço para foto profissional ou do ateliê
          </p>
        </div>

        <div>
          <p className="mb-4 text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
            {about.eyebrow}
          </p>
          <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl">
            {about.title}
            <br />
            <em className="text-rose-vivid">{about.titleAccent}</em>
          </h2>
          <p className="mt-5 font-display text-lg leading-relaxed text-cream">
            {about.lead}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">{about.body}</p>

          <div className="mt-7 grid max-w-xl gap-3 sm:grid-cols-2">
            <div className="border-l-2 border-rose-vivid bg-white/5 p-3">
              <p className="text-[9px] font-bold tracking-[0.14em] text-gold uppercase">
                Formação
              </p>
              <p className="mt-1 text-xs text-cream">{about.formation}</p>
            </div>
            <div className="border-l-2 border-rose-vivid bg-white/5 p-3">
              <p className="text-[9px] font-bold tracking-[0.14em] text-gold uppercase">
                Experiência
              </p>
              <p className="mt-1 text-xs text-cream">{about.experience}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
