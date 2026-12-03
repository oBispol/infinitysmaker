import { MessageCircle } from "lucide-react";
import { WhatsAppLink } from "./WhatsAppLink";

export function WhatsAppButton({ number }: { number: string }) {
  return (
    <div className="fixed right-5 bottom-5 z-50">
      <WhatsAppLink
        number={number}
        ariaLabel="Falar com o ateliê pelo WhatsApp — tire dúvidas sobre os serviços"
        className="inline-flex min-h-12 items-center gap-2 rounded-full border border-gold-300/70 bg-gold-metallic px-5 text-sm font-semibold text-ink-950 shadow-[0_10px_30px_#000a] transition-transform hover:-translate-y-1"
      >
        <MessageCircle aria-hidden="true" className="h-5 w-5 fill-current" />
        Fale pelo WhatsApp
      </WhatsAppLink>
    </div>
  );
}
