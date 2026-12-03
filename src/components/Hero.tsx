import { ArrowDown } from "lucide-react";
import type { SiteContent } from "../content/site";
import { WhatsAppLink } from "./WhatsAppLink";

export function Hero({
  hero,
  logo,
  whatsappNumber,
}: {
  hero: SiteContent["hero"];
  logo: SiteContent["logo"];
  whatsappNumber: string;
}) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_80%_40%,#311522_0%,#170f16_35%,#09090b_72%)] px-6 py-14 sm:py-20"
    >
      <div className="mx-auto mb-10 max-w-7xl">
        <img
          src={logo.image}
          alt={logo.alt}
          className="mx-auto h-auto w-full max-w-[460px] rounded-2xl object-contain shadow-2xl ring-1 ring-white/10 sm:max-w-[540px]"
        />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
            <span className="h-px w-7 bg-gold" />
            Manicure · cuidado · beleza
          </p>

          <h1 className="font-display text-[clamp(2.8rem,6vw,4.7rem)] leading-[1.05] tracking-tight text-cream">
            {hero.headline}
            <br />
            <em className="font-normal text-rose-vivid">{hero.headlineAccent}</em>
          </h1>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            {hero.description}
          </p>

          <div className="mt-8 flex max-w-lg items-start gap-3 border-l-2 border-rose-vivid bg-ink-900/80 p-4">
            <span aria-hidden="true" className="font-display text-xl text-gold">
              ✳
            </span>
            <p className="text-xs leading-relaxed text-muted">
              <strong className="font-semibold text-cream">Chegue e fique à vontade.</strong>
              <br />
              O atendimento é feito por ordem de chegada.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href="#servicos"
              className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-cream uppercase transition-colors hover:text-rose-vivid"
            >
              Descubra os serviços
              <ArrowDown aria-hidden="true" className="h-4 w-4 text-gold" />
            </a>
            <WhatsAppLink
              number={whatsappNumber}
              className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-rose-soft uppercase transition-colors hover:text-rose-vivid"
            >
              Falar pelo WhatsApp
            </WhatsAppLink>
          </div>
        </div>

        <div className="relative px-2 sm:px-6">
          <img
            src={hero.image}
            alt={hero.imageAlt}
            fetchPriority="high"
            onError={(event) => {
              event.currentTarget.src = "/images/placeholder.svg";
            }}
            className="h-[380px] w-full rounded-t-[45%] object-cover object-center sm:h-[520px]"
          />
          <div className="absolute right-0 bottom-0 flex items-center gap-4 border border-gold/50 bg-ink-900/95 px-5 py-3 shadow-2xl">
            <span aria-hidden="true" className="font-display text-3xl text-gold">
              au.
            </span>
            <span className="text-[9px] leading-relaxed tracking-[0.14em] text-muted uppercase">
              {hero.note}
            </span>
          </div>
          <span
            aria-hidden="true"
            className="absolute -top-2 left-0 font-display text-2xl text-gold"
          >
            ✳
          </span>
        </div>
      </div>
    </section>
  );
}
