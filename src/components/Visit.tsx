import { useState } from "react";
import { Clock, MapPin, Navigation, Sparkles } from "lucide-react";
import type { SiteContent } from "../content/site";

function MapEmbed({ query }: { query: string }) {
  const [show, setShow] = useState(false);
  const [hint, setHint] = useState(false);
  const hasQuery = query.trim().length > 0;

  const mapsUrl = hasQuery
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
    : "#";

  return (
    <div>
      <div className="relative min-h-[230px] overflow-hidden rounded-2xl border border-gold/40 bg-ink-900">
        {show && hasQuery ? (
          <iframe
            title="Mapa com a localização do ateliê"
            src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => (hasQuery ? setShow(true) : setHint(true))}
            className="absolute inset-0 grid place-items-center bg-[repeating-linear-gradient(33deg,transparent_0_48px,#d5b45e22_49px_50px,transparent_51px_96px)] p-6 text-center"
          >
            <span>
              <span aria-hidden="true" className="block font-display text-4xl text-rose-vivid">
                ⌖
              </span>
              <span className="mt-2 block text-[10px] font-bold tracking-[0.18em] text-gold uppercase">
                Clique para ver o mapa
              </span>
            </span>
          </button>
        )}
      </div>

      {hint ? (
        <p role="status" className="mt-2 text-xs text-rose-soft">
          Preencha `visit.mapQuery` em src/content/site.ts.
        </p>
      ) : null}

      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-gold underline underline-offset-4 hover:text-rose-vivid"
      >
        <Navigation aria-hidden="true" className="h-4 w-4" />
        Abrir no Google Maps
      </a>
    </div>
  );
}

export function Visit({ visit }: { visit: SiteContent["visit"] }) {
  return (
    <section id="como-chegar" className="bg-ink-900 px-6 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="mb-4 text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
            Estamos por aqui
          </p>
          <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl">
            Vai ser bom <em className="text-rose-vivid">receber você.</em>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            Venha durante o horário de funcionamento. O atendimento é por ordem de chegada.
          </p>
        </div>

        <div className="grid gap-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex gap-3">
              <MapPin aria-hidden="true" className="h-5 w-5 shrink-0 text-rose-vivid" />
              <p className="whitespace-pre-line text-sm leading-relaxed text-cream">
                <span className="mb-1 block text-[9px] font-bold tracking-[0.16em] text-gold uppercase">
                  Endereço
                </span>
                {visit.address}
              </p>
            </div>
            <div className="flex gap-3">
              <Clock aria-hidden="true" className="h-5 w-5 shrink-0 text-rose-vivid" />
              <div>
                <p className="mb-1 text-[9px] font-bold tracking-[0.16em] text-gold uppercase">
                  Horários
                </p>
                {visit.hours.map((hour) => (
                  <p key={hour.label} className="text-sm text-cream">
                    <span className="text-muted">{hour.label}: </span>
                    {hour.value}
                  </p>
                ))}
              </div>
            </div>
            <div className="flex gap-3 sm:col-span-2">
              <Sparkles aria-hidden="true" className="h-5 w-5 shrink-0 text-rose-vivid" />
              <p className="text-sm leading-relaxed text-cream">
                <span className="mb-1 block text-[9px] font-bold tracking-[0.16em] text-gold uppercase">
                  Ponto de referência
                </span>
                {visit.reference}
              </p>
            </div>
          </div>

          <MapEmbed query={visit.mapQuery} />
        </div>
      </div>
    </section>
  );
}
