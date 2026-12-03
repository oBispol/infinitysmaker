import { useState, type ReactNode } from "react";
import { buildWhatsAppUrl } from "../lib/whatsapp";

/**
 * Link para o WhatsApp. Se o número ainda não foi preenchido no conteúdo,
 * o link fica desativado e avisa onde configurar — nunca inventamos contato.
 */
export function WhatsAppLink({
  number,
  className,
  children,
  ariaLabel,
}: {
  number: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const [showHint, setShowHint] = useState(false);
  const href = buildWhatsAppUrl(number);

  if (!href) {
    return (
      <span className="relative inline-flex">
        <button
          type="button"
          aria-disabled="true"
          className={`${className ?? ""} cursor-help opacity-70`}
          onClick={() => setShowHint(true)}
        >
          {children}
        </button>
        {showHint ? (
          <span
            role="status"
            className="absolute bottom-full left-0 z-50 mb-2 w-max max-w-[240px] rounded-lg border border-gold/40 bg-ink-800 px-3 py-2 text-[11px] text-cream shadow-xl"
          >
            Preencha `whatsappNumber` em src/content/site.ts.
          </span>
        ) : null}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </a>
  );
}
