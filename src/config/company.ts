// Central brand & contact configuration.
// Update these values when the final client identity is confirmed.

export const company = {
  name: "ZENTA",
  tagline: "CONSTRUCTION MÉTALLIQUE",
  descriptionShort:
    "Charpente métallique, chaudronnerie et tuyauterie industrielle au Maroc.",
  country: "Maroc",
  // city: editable when a verified address is confirmed
  language: "fr",
  contactName: "Bouagad Abdelkader",
  phone: "+212 661 528 384",
  phoneRaw: "+212661528384",
  whatsapp: "212661528384",
  whatsappMessage:
    "Bonjour, je souhaite discuter d'un projet de construction métallique.",
  email: "abdelkaderbouagad@gmail.com",
} as const;

export const whatsappUrl = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
  company.whatsappMessage,
)}`;
export const telUrl = `tel:${company.phoneRaw}`;
export const mailUrl = `mailto:${company.email}`;
