// Constantes do site - PERSONALIZE AQUI

export const SITE_CONFIG = {
  name: "Studio Vita Pilates",
  shortName: "Studio Vita Pilates",
  location: "Méier",
  fullLocation: "Méier - Rio de Janeiro/RJ",

  // IMPORTANTE: Substitua pelo número real do WhatsApp (com DDI e DDD)
  // Formato: 5521999999999 (55 = Brasil, 21 = Rio, 999999999 = número)
  whatsapp: "5521999999999",

  // Mensagem padrão do WhatsApp
  whatsappMessage: "Olá! Gostaria de agendar uma avaliação de Pilates.",

  // Contatos
  email: "contato@studiovitapilates.com.br",
  phone: "(21) 99999-9999",

  // Endereço (DEMO - substitua pelo endereço real)
  address: {
    street: "Rua Exemplo",
    number: "123",
    complement: "Sala 1",
    neighborhood: "Méier",
    city: "Rio de Janeiro",
    state: "RJ",
    zip: "20720-000",
    // Coordenadas para o mapa (substitua pelas coordenadas reais)
    lat: -22.9035,
    lng: -43.2096,
  },

  // Horários de funcionamento
  hours: {
    weekdays: "Segunda a Sexta: 6h às 21h",
    saturday: "Sábado: 8h às 13h",
    sunday: "Domingo: Fechado",
  },

  // Redes sociais (adicione os links reais)
  social: {
    instagram: "https://instagram.com/studiovitapilates",
    facebook: "https://facebook.com/studiovitapilates",
  },

  // SEO
  url: "https://studiovitapilates.com.br",
  description: "Pilates com cuidado e resultado no Méier. Profissionais qualificados, turmas reduzidas e ambiente seguro. Agende sua avaliação.",
  keywords: ["pilates", "méier", "rio de janeiro", "pilates integrativo", "fisioterapia", "reabilitação"],
};

// URLs úteis
export const getWhatsAppURL = (customMessage?: string) => {
  const message = customMessage || SITE_CONFIG.whatsappMessage;
  return `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
};

export const getGoogleMapsURL = () => {
  return `https://www.google.com/maps?q=${SITE_CONFIG.address.lat},${SITE_CONFIG.address.lng}`;
};

export const getGoogleMapsEmbedURL = () => {
  return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.2!2d${SITE_CONFIG.address.lng}!3d${SITE_CONFIG.address.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${SITE_CONFIG.address.lat}!5e0!3m2!1spt-BR!2sbr!4v1234567890`;
};
