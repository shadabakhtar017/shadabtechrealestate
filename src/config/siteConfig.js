/**
 * Central site configuration for SHADABTECH REAL ESTATE.
 * Update phone, WhatsApp, email, and regional location here.
 */
export const SITE_CONFIG = {
  brandName: 'SHADABTECH',
  brandSuffix: 'REAL ESTATE',
  fullBrandName: 'SHADABTECH REAL ESTATE',
  tagline: 'Precision Property Stewardship & Real Estate Advisory',
  locationLabel: 'Prime Metropolitan & Coastal Markets',
  officeAddress: 'Suite 400, Architectural Quarter — By Appointment',
  phoneDisplay: '+1 (555) 019-2834',
  phoneHref: 'tel:+15550192834',
  whatsappNumber: '15550192834',
  whatsappDefaultMessage:
    'Hello SHADABTECH REAL ESTATE, I would like to discuss property management or real estate services.',
  email: 'concierge@shadabtechrealestate.com',
  hours: 'Mon – Sat · 09:00 – 19:00',
};

export function getWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(customMessage || SITE_CONFIG.whatsappDefaultMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
