export const contactConfig = {
  whatsapp: "5491136390201",
  instagram: "https://www.instagram.com/madesign.arq/",
};

export function createWhatsAppConsultationLink(whatsapp: string, entries: Record<string, string>) {
  const phone = whatsapp.replace(/\D/g, "");
  if (!phone) return null;

  const details = Object.entries(entries)
    .filter(([, value]) => value.trim())
    .map(([key, value]) => `${key}: ${value.trim()}`);
  const message = [
    "Hola, quiero realizar una consulta sobre un proyecto con MA Arquitectura & Construcción.",
    "",
    ...details,
  ].join("\n");

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
