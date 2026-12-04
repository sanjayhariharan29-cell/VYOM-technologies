export const WHATSAPP_PREFILL_TEXT =
  "Hi Vyom Technology, I would like to talk about a project.";

export function getWhatsAppNumber(): string {
  return (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
}

export function getWhatsAppUrl(): string {
  const digits = getWhatsAppNumber();
  const encodedText = encodeURIComponent(WHATSAPP_PREFILL_TEXT);
  return digits
    ? `https://wa.me/${digits}?text=${encodedText}`
    : `https://wa.me/?text=${encodedText}`;
}
