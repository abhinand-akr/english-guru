const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER;

export function openWhatsApp(message) {
  if (!WHATSAPP_NUMBER) {
    console.error("VITE_WHATSAPP_NUMBER is not set. Add it to your .env file.");
    return;
  }
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
}
