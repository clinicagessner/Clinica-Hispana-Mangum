import {
  CONTACT_INFO,
  GOOGLE_REVIEWS_DATA,
  PROMOTIONS,
  SERVICE_CATEGORIES,
  SITE_CONFIG,
  SOCIAL_LINKS,
} from "@/lib/constants";
import { getAllPosts } from "@/lib/blog";
import { HOME_FAQS } from "@/lib/home-faqs";
import { getServiceFaqs } from "@/lib/service-faqs";
import { getAllServices } from "@/lib/services";
import { getLocalizedFaq, getLocalizedService } from "@/lib/utils";
import { absoluteUrl } from "@/lib/seo";
import type { Locale } from "@/types";
import { I693_AVISO, I693_PAUSADO, I693_POST_SLUGS, I693_SERVICE_SLUGS } from "@/lib/pausas";

// llms.txt y llms-full.txt se generan desde los mismos datos que las páginas
// (servicios, promociones, posts, FAQ, contacto), así no quedan desfasados.
// Solo hechos que el sitio o la ficha de Google ya publican. Toda URL va como
// enlace Markdown [texto](url).

const base = SITE_CONFIG.baseUrl;
const ADDRESS = `${CONTACT_INFO.address}, ${CONTACT_INFO.city}, ${CONTACT_INFO.state} ${CONTACT_INFO.zip}`;
const link = (text: string, path: string, locale: Locale) =>
  `[${text}](${absoluteUrl(path, locale)})`;

// Coletilla del I-693 pausado: los asistentes de IA citan llms.txt tal cual.
const pausa = (locale: Locale) =>
  I693_PAUSADO
    ? locale === "en"
      ? " (Temporarily paused until further notice.)"
      : " (Temporalmente pausado hasta nuevo aviso.)"
    : "";
const pausaServicio = (slug: string, locale: Locale) =>
  I693_SERVICE_SLUGS.includes(slug) ? pausa(locale) : "";
const pausaPost = (slug: string, locale: Locale) =>
  I693_POST_SLUGS.includes(slug) ? pausa(locale) : "";
const pausaTexto = (text: string, locale: Locale) =>
  I693_PAUSADO && /I-693/.test(text) && !/paus/i.test(text)
    ? `${text} ${
        locale === "en"
          ? "(Only the I-693 immigration exam is temporarily paused until further notice; all other services continue as usual.)"
          : "(Solo el examen de inmigración I-693 está temporalmente pausado hasta nuevo aviso; los demás servicios siguen con normalidad.)"
      }`
    : text;

const T = {
  en: {
    title: `${SITE_CONFIG.name} — Houston, TX`,
    about: "About",
    entity: `${SITE_CONFIG.name} is a Hispanic family walk-in clinic at ${ADDRESS}, in northwest Houston. It is not affiliated with other clinics of similar name. Care is given in Spanish and English, and no insurance is needed.`,
    contact: "Location and contact",
    hours: "Open seven days a week, 9:00 AM to 9:00 PM. Walk-ins welcome at any time the clinic is open.",
    facts: [
      "Immigration medical exam (Form I-693) performed by a USCIS-designated civil surgeon (service temporarily paused until further notice).",
      "Free on-site parking; wheelchair-accessible entrance, parking and restrooms.",
      "Accepts cash, credit cards and Apple Pay. No insurance needed.",
      `Google rating: ${GOOGLE_REVIEWS_DATA.averageRating.toFixed(1)} from ${GOOGLE_REVIEWS_DATA.totalReviews}+ reviews.`,
    ],
    services: "Services",
    promos: "Current promotions",
    posts: "Health guides",
    faq: "Frequently asked questions",
    phone: "Phone",
    whatsapp: "WhatsApp",
    email: "Email",
    address: "Address",
    map: "Google Maps",
    languages: "Languages: Spanish and English",
    includes: "Includes",
    more: "More",
  },
  es: {
    title: `${SITE_CONFIG.name} — Houston, TX`,
    about: "Quiénes somos",
    entity: `${SITE_CONFIG.name} es una clínica hispana familiar sin cita previa en ${ADDRESS}, en el noroeste de Houston. No tiene relación con otras clínicas de nombre parecido. Atiende en español y en inglés, y no hace falta seguro médico.`,
    contact: "Ubicación y contacto",
    hours: "Abierto los siete días de la semana de 9:00 AM a 9:00 PM. Se atiende sin cita en todo el horario.",
    facts: [
      "Examen médico de inmigración (Formulario I-693) realizado por un médico autorizado por USCIS (civil surgeon) (servicio temporalmente pausado hasta nuevo aviso).",
      "Estacionamiento gratuito; entrada, estacionamiento y baños accesibles para silla de ruedas.",
      "Acepta efectivo, tarjetas de crédito y Apple Pay. No hace falta seguro.",
      `Calificación en Google: ${GOOGLE_REVIEWS_DATA.averageRating.toFixed(1)} con más de ${GOOGLE_REVIEWS_DATA.totalReviews} reseñas.`,
    ],
    services: "Servicios",
    promos: "Promociones vigentes",
    posts: "Guías de salud",
    faq: "Preguntas frecuentes",
    phone: "Teléfono",
    whatsapp: "WhatsApp",
    email: "Correo",
    address: "Dirección",
    map: "Google Maps",
    languages: "Idiomas: español e inglés",
    includes: "Incluye",
    more: "Más",
  },
} as const;

function contactBlock(locale: Locale): string[] {
  const t = T[locale];
  return [
    `## ${t.contact}`,
    "",
    `- ${t.address}: ${ADDRESS}`,
    `- ${t.phone}: ${CONTACT_INFO.phoneDisplay}`,
    `- ${t.whatsapp}: [wa.me/${CONTACT_INFO.whatsapp}](https://wa.me/${CONTACT_INFO.whatsapp})`,
    `- ${t.email}: ${CONTACT_INFO.email}`,
    `- ${t.map}: [${SITE_CONFIG.name}](${CONTACT_INFO.googleMapsUrl})`,
    `- ${t.hours}`,
    `- ${t.languages}`,
    `- Facebook: [facebook.com/clinicahispanamangum](${SOCIAL_LINKS.facebook})`,
    `- Instagram: [instagram.com/clinicahispanamangum](${SOCIAL_LINKS.instagram})`,
    `- YouTube: [youtube.com/channel/UCPJrSlOQpLbjYNMsC8oEiqw](${SOCIAL_LINKS.youtube})`,
    `- TikTok: [tiktok.com/@clinica.hispana.m](${SOCIAL_LINKS.tiktok})`,
    `- Yelp: [yelp.com/biz/clinica-hispana-mangum-houston](${SOCIAL_LINKS.yelp})`,
    `- X: [x.com/CHispMangum](${SOCIAL_LINKS.x})`,
    `- Pinterest: [pinterest.com/clinicahispanamangum](${SOCIAL_LINKS.pinterest})`,
    `- Nextdoor: [nextdoor.com/page/clinica-hispana-mangum-houston-tx](${SOCIAL_LINKS.nextdoor})`,
    "",
    ...t.facts.map((f) => `- ${f}`),
    "",
  ];
}

function servicesBlock(locale: Locale, full: boolean): string[] {
  const t = T[locale];
  const services = getAllServices().map((s) => getLocalizedService(s, locale));
  const L: string[] = [`## ${t.services}`, ""];
  for (const c of SERVICE_CATEGORIES) {
    const items = services.filter((s) => s.category === c.value);
    if (items.length === 0) continue;
    L.push(`### ${locale === "en" ? c.labelEn : c.label}`, "");
    for (const s of items) {
      L.push(`- ${link(s.title, `/services/${s.slug}`, locale)}: ${s.shortDescription}${pausaServicio(s.slug, locale)}`);
      if (!full) continue;
      if (s.features.length) L.push(`  - ${s.features.join("; ")}`);
      for (const f of getServiceFaqs(s.slug).map((q) => getLocalizedFaq(q, locale))) {
        L.push(`  - **${f.question}** ${pausaTexto(f.answer, locale)}`);
      }
    }
    L.push("");
  }
  return L;
}

function promosBlock(locale: Locale, full: boolean): string[] {
  const t = T[locale];
  const en = locale === "en";
  const L: string[] = [`## ${t.promos}`, ""];
  for (const p of PROMOTIONS) {
    const title = en ? p.titleEn : p.title;
    const price = p.price ? ` (${p.price})` : "";
    L.push(`- ${link(title, "/promociones", locale)}${price}`);
    if (full) {
      L.push(`  - ${en ? p.blurbEn : p.blurb}`);
      L.push(`  - ${t.includes}: ${(en ? p.includesEn : p.includes).join("; ")}`);
    }
  }
  L.push("");
  return L;
}

function postsBlock(locale: Locale): string[] {
  const t = T[locale];
  return [
    `## ${t.posts}`,
    "",
    ...getAllPosts(locale).map((p) => `- ${link(p.title, `/blog/${p.slug}`, locale)}: ${p.description}${pausaPost(p.slug, locale)}`),
    "",
  ];
}

function faqBlock(locale: Locale): string[] {
  const t = T[locale];
  return [
    `## ${t.faq}`,
    "",
    ...HOME_FAQS.map((f) => getLocalizedFaq(f, locale)).flatMap((f) => [`### ${f.question}`, "", pausaTexto(f.answer, locale), ""]),
  ];
}

function header(): string[] {
  return [
    `# ${T.en.title}`,
    "",
    `> ${pausaTexto(SITE_CONFIG.descriptionEn, "en")}`,
    "",
    ...(I693_PAUSADO ? [`Notice: ${I693_AVISO.en.text} All other services continue as usual.`, ""] : []),
    `## ${T.en.about}`,
    "",
    T.en.entity,
    "",
    T.es.entity,
    "",
  ];
}

export function buildLlmsTxt(): string {
  const L = [
    ...header(),
    ...contactBlock("en"),
    ...servicesBlock("en", false),
    ...promosBlock("en", false),
    ...postsBlock("en"),
    ...faqBlock("en"),
    `## ${T.en.more}`,
    "",
    `- ${link("Services", "/services", "en")} · ${link("Walk-in care", "/walk-in", "en")} · ${link("Promotions", "/promociones", "en")} · ${link("Blog", "/blog", "en")}`,
    `- ${link("Sitio en español", "/", "es")} · [llms-full.txt](${base}/llms-full.txt)`,
    "",
  ];
  return L.join("\n");
}

export function buildLlmsFullTxt(): string {
  const L = [...header()];
  for (const locale of ["en", "es"] as const) {
    L.push(
      `# ${locale === "en" ? "English" : "Español"}`,
      "",
      ...contactBlock(locale),
      ...servicesBlock(locale, true),
      ...promosBlock(locale, true),
      ...postsBlock(locale),
      ...faqBlock(locale),
    );
  }
  return L.join("\n");
}
