import type { ServiceItem } from "../content/site";
import { ServiceCard } from "./ServiceCard";

export function Services({ services }: { services: ServiceItem[] }) {
  return (
    <section id="servicos" className="px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
              Um momento para você
            </p>
            <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl">
              Cuidados que <em className="text-gold-metallic">fazem bem.</em>
            </h2>
          </div>
          <p className="font-display text-base leading-relaxed text-muted italic">
            Escolha seu cuidado favorito
            <br />
            e venha nos visitar.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <p className="mt-5 text-[11px] text-muted">
          ✳ Imagens ilustrativas. Substitua pelas fotos reais dos serviços quando receber os arquivos da cliente.
        </p>
      </div>
    </section>
  );
}
