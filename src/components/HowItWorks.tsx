const steps = [
  {
    number: "01",
    title: "Escolha seu momento",
    description: "Confira os dias e horários de funcionamento.",
  },
  {
    number: "02",
    title: "Venha até o ateliê",
    description: "Atendemos conforme a chegada. Não precisa marcar horário.",
  },
  {
    number: "03",
    title: "Aproveite seu cuidado",
    description: "Curta essa pausa para você.",
  },
];

export function HowItWorks({ note }: { note: string }) {
  return (
    <section className="bg-[radial-gradient(ellipse_at_50%_20%,#1a1509,#09090b_65%)] px-6 py-20 text-center sm:py-24">
      <div className="mx-auto max-w-4xl">
        <p className="mb-5 text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
          Para sua visita
        </p>
        <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl">
          Chegue como está.
          <br />
          <em className="text-gold-metallic">A gente cuida do resto.</em>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted">{note}</p>

        <div className="mt-12 grid gap-8 text-left sm:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="border-t border-gold/40 pt-5">
              <p className="font-display text-xl text-gold-300">{step.number}</p>
              <p className="mt-2 text-sm font-semibold text-cream">{step.title}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
