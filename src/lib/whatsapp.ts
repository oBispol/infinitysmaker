/** Mensagem padrão: dúvida sobre os serviços — nunca um pedido de agendamento. */
export const DEFAULT_WHATSAPP_MESSAGE =
  "Olá! Vim pelo site e gostaria de tirar uma dúvida sobre os serviços.";

/**
 * Monta o link wa.me. Retorna null quando o número não foi preenchido,
 * para não inventar contato.
 */
export function buildWhatsAppUrl(
  rawNumber: string,
  message: string = DEFAULT_WHATSAPP_MESSAGE,
): string | null {
  const digits = rawNumber.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
