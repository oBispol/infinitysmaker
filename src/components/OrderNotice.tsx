export function OrderNotice() {
  return (
    <div className="border-y border-gold/40 bg-ink-900 px-6 py-7 text-center">
      <p className="font-display text-xl text-cream sm:text-2xl">
        Seu tempo de cuidado, <em className="text-gold-metallic">no seu ritmo.</em>
      </p>
      <p className="mt-2 text-[10px] font-semibold tracking-[0.2em] text-gold uppercase">
        Sem agendamento <span className="px-2">·</span> por ordem de chegada
      </p>
    </div>
  );
}
