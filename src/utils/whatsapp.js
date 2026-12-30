const DEFAULT_WHATSAPP = (import.meta.env.VITE_WHATSAPP_NUMBER || '919822000000').replace(/\D/g, '');

export function getWhatsAppUrl(productName = '') {
  const baseMessage = productName
    ? `Hello ADOLF Solutions Team, I would like a technical quote and datasheet for: ${productName}.`
    : 'Hello ADOLF Solutions Team, I would like to inquire about your precision control cards and power automation solutions.';

  return `https://wa.me/${DEFAULT_WHATSAPP}?text=${encodeURIComponent(baseMessage)}`;
}

export const CONTACT_INFO = {
  email: import.meta.env.VITE_CONTACT_EMAIL || 'info@adolfsolutions.com',
  phone: import.meta.env.VITE_CONTACT_PHONE || '+91 98220 00000',
  whatsappDisplay: `+${DEFAULT_WHATSAPP}`,
};
