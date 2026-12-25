import type { Locale } from "@/types";

export interface PromotionsLandingContent {
  metaTitle: string;
  metaDescription: string;
  backToHome: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  limitedTime: string;
  priceLabel: string;
  includesLabel: string;
  viewDetails: string;
  ctaCall: string;
  ctaDirections: string;
  ctaForm: string;
  close: string;
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  finalTitle: string;
  finalBody: string;
}

// Contenido de UI de la página /promociones. Las promociones (título, precio,
// descripción) viven en PROMOTIONS (constants.ts) porque son datos de negocio
// que también usa el carrusel de la home.
const CONTENT: Record<Locale, PromotionsLandingContent> = {
  es: {
    metaTitle: "Promociones de la clínica en Houston | Clínica Mangum",
    metaDescription:
      "Promociones del mes en Clínica Hispana Mangum: chequeos, laboratorio y salud de la mujer y del hombre. En español, sin cita y sin seguro en Houston.",
    backToHome: "Volver al inicio",
    eyebrow: "Promociones del mes",
    title: "Promociones de la clínica",
    subtitle:
      "Estudios y consultas con precio de promoción en Mangum Rd, noroeste de Houston. Todo en español, sin cita y sin seguro; llama antes para confirmar que la oferta sigue disponible.",
    limitedTime: "Oferta por tiempo limitado",
    priceLabel: "Por solo",
    includesLabel: "Incluye",
    viewDetails: "Ver detalles",
    ctaCall: "Llamar ahora",
    ctaDirections: "Cómo llegar",
    ctaForm: "Llenar formulario",
    close: "Cerrar",
    faqTitle: "Preguntas frecuentes",
    faqs: [
      {
        question: "¿Hasta cuándo son válidas las promociones?",
        answer:
          "Cada promoción dura un tiempo limitado. Antes de venir a Mangum Rd, llámanos y te decimos cuál está vigente y si hay disponibilidad.",
      },
      {
        question: "¿Necesito cita o seguro para aprovecharlas?",
        answer:
          "Ninguno de los dos: recibimos pacientes sin cita todos los días, de 9 AM a 9 PM, tengan seguro o no.",
      },
      {
        question: "¿Cómo reservo una promoción?",
        answer:
          "Puedes venir directo y pedirla, llamar o mandarnos el formulario. En cualquier caso te atendemos 100% en español.",
      },
    ],
    finalTitle: "Aprovecha la promoción. Tu salud no espera.",
    finalBody:
      "Marca a la clínica o deja tus datos en el formulario: te atendemos hoy mismo y en español.",
  },
  en: {
    metaTitle: "Clinic promotions in Houston | Clínica Mangum",
    metaDescription:
      "This month's promotions at Clínica Hispana Mangum: checkups, lab work, and women's and men's health. In Spanish, walk-ins, no insurance, Houston.",
    backToHome: "Back to home",
    eyebrow: "This month's offers",
    title: "Clinic promotions",
    subtitle:
      "Tests and visits at promotional prices on Mangum Rd, northwest Houston. All in Spanish, no appointment and no insurance; call ahead to confirm the offer is still available.",
    limitedTime: "Limited-time offer",
    priceLabel: "For only",
    includesLabel: "Includes",
    viewDetails: "View details",
    ctaCall: "Call now",
    ctaDirections: "Get directions",
    ctaForm: "Fill out the form",
    close: "Close",
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        question: "How long are the promotions valid?",
        answer:
          "Each promotion lasts a limited time. Before coming to Mangum Rd, call us and we will tell you which one is running and whether there is availability.",
      },
      {
        question: "Do I need an appointment or insurance to use them?",
        answer:
          "Neither: we take walk-in patients every day, 9 AM to 9 PM, with or without insurance.",
      },
      {
        question: "How do I book a promotion?",
        answer:
          "You can come straight in and ask for it, call, or send us the form. Either way we see you 100% in Spanish.",
      },
    ],
    finalTitle: "Take advantage of the offer. Your health can't wait.",
    finalBody:
      "Call the clinic or leave your details in the form: we will see you today, in Spanish.",
  },
};

export function getPromotionsLandingContent(
  locale: Locale,
): PromotionsLandingContent {
  return CONTENT[locale === "en" ? "en" : "es"];
}
