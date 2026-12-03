import type { ServiceItem } from "../content/site";

export function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-900 transition-colors hover:border-rose-vivid/60">
      <img
        src={service.image}
        alt={service.imageAlt}
        loading="lazy"
        onError={(event) => {
          event.currentTarget.src = "/images/placeholder.svg";
        }}
        className="aspect-[4/3] w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[9px] font-semibold tracking-[0.16em] text-gold uppercase">
          {service.label}
        </p>
        <h3 className="mt-2 font-display text-2xl text-cream">{service.title}</h3>
        <p className="mt-3 text-xs leading-relaxed text-muted">{service.description}</p>
        <p className="mt-auto border-t border-white/10 pt-4 text-[9px] tracking-[0.14em] text-rose-soft uppercase">
          Imagem ilustrativa
        </p>
      </div>
    </article>
  );
}
