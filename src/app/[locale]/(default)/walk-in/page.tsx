import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  Clock,
  DoorOpen,
  HeartHandshake,
  Phone,
  Navigation,
  Wallet,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/animations/reveal";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { JsonLdBreadcrumb, JsonLdFaqPage, JsonLdMedicalClinicRef } from "@/components/seo/json-ld";
import { CONTACT_INFO } from "@/lib/constants";
import { absoluteUrl, buildAlternates, buildSocial } from "@/lib/seo";
import { ctaButton } from "@/lib/button-styles";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

// COPY local bilingüe (sin message keys), propio de esta landing.
const COPY = {
  "es": {
    "metaTitle": "Clínica Sin Cita en Houston · Abierto Domingos 9 AM–9 PM",
    "metaDescription": "Clínica hispana abierta hoy, sin cita y sin seguro. Te atendemos en español el mismo día, de lunes a domingo de 9 AM a 9 PM, en Houston, TX.",
    "eyebrow": "Noroeste de Houston · walk-in",
    "title": "¿Necesitas un doctor hoy? En Mangum Rd no pedimos cita",
    "subtitle": "Clínica Hispana Mangum atiende por llegada de lunes a domingo de 9 AM a 9 PM. Vienes, te registras y un médico te ve ese mismo día; si no tienes seguro, igual te atendemos.",
    "call": "Llamar ahora",
    "directions": "Cómo llegar",
    "benefitsTitle": "Pensado para quien no puede esperar",
    "benefits": [
      {
        "title": "Cero agenda",
        "body": "Olvídate de buscar un hueco la próxima semana."
      },
      {
        "title": "Sin póliza",
        "body": "Pagas tu visita y listo."
      },
      {
        "title": "En tu idioma",
        "body": "Preguntas y respuestas en español."
      },
      {
        "title": "Mañana, tarde y noche",
        "body": "Lunes a domingo de 9 AM a 9 PM."
      }
    ],
    "stepsTitle": "Qué pasa cuando llegas",
    "steps": [
      {
        "n": "1",
        "title": "Te registras",
        "body": "Nombre, motivo de la visita y signos vitales."
      },
      {
        "n": "2",
        "title": "Te atiende el médico",
        "body": "Revisión, diagnóstico y, si se requiere, laboratorio en la misma clínica."
      },
      {
        "n": "3",
        "title": "Sales con respuestas",
        "body": "Sabes qué tienes, qué tomar y cuándo volver."
      }
    ],
    "faqTitle": "Preguntas frecuentes",
    "faqs": [
      {
        "question": "¿Hay que reservar para que me vean hoy?",
        "answer": "No. Basta con llegar de lunes a domingo de 9 AM a 9 PM."
      },
      {
        "question": "¿Y si no tengo cobertura médica?",
        "answer": "No es requisito. Te atendemos igual."
      },
      {
        "question": "¿Qué problemas ven sin cita?",
        "answer": "Fiebre, tos, dolor de garganta, infecciones urinarias, exámenes para trabajo o escuela y análisis de sangre, entre otros."
      }
    ],
    "finalTitle": "Hoy mismo, en Mangum Rd.",
    "finalBody": "2912 Mangum Rd Ste. A, Houston, TX 77092"
  },
  "en": {
    "metaTitle": "Walk-in Clinic in Houston · Open Sundays 9 AM–9 PM",
    "metaDescription": "Hispanic clinic open today, no appointment and no insurance needed. Same-day care in Spanish, Monday to Sunday 9 AM to 9 PM, in Houston, TX.",
    "eyebrow": "Northwest Houston · walk-in",
    "title": "Need a doctor today? No appointments on Mangum Rd",
    "subtitle": "Clínica Hispana Mangum works on arrival Monday to Sunday from 9 AM to 9 PM. You come, register and a physician sees you that same day; without insurance, we still see you.",
    "call": "Call now",
    "directions": "Get directions",
    "benefitsTitle": "Built for people who can't wait",
    "benefits": [
      {
        "title": "Zero scheduling",
        "body": "Forget hunting for an opening next week."
      },
      {
        "title": "No policy",
        "body": "You pay for your visit and that's it."
      },
      {
        "title": "In your language",
        "body": "Questions and answers in Spanish."
      },
      {
        "title": "Morning, afternoon, evening",
        "body": "Monday to Sunday from 9 AM to 9 PM."
      }
    ],
    "stepsTitle": "What happens when you arrive",
    "steps": [
      {
        "n": "1",
        "title": "You register",
        "body": "Name, reason for the visit and vital signs."
      },
      {
        "n": "2",
        "title": "The physician sees you",
        "body": "Exam, diagnosis and, if required, lab work in the same clinic."
      },
      {
        "n": "3",
        "title": "You leave with answers",
        "body": "You know what you have, what to take and when to return."
      }
    ],
    "faqTitle": "Frequently asked questions",
    "faqs": [
      {
        "question": "Must I book to be seen today?",
        "answer": "No. Just arrive Monday to Sunday from 9 AM to 9 PM."
      },
      {
        "question": "What if I have no medical coverage?",
        "answer": "It isn't a requirement. We see you anyway."
      },
      {
        "question": "Which problems do you see as walk-ins?",
        "answer": "Fever, cough, sore throat, urinary infections, work or school exams and blood tests, among others."
      }
    ],
    "finalTitle": "Today, on Mangum Rd.",
    "finalBody": "2912 Mangum Rd Ste. A, Houston, TX 77092"
  }
} as const;

const BENEFIT_ICONS = [DoorOpen, Wallet, HeartHandshake, Clock];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = COPY[locale === "en" ? "en" : "es"];
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: buildAlternates("/walk-in", locale as Locale),
    ...buildSocial({ title: c.metaTitle, description: c.metaDescription, path: "/walk-in", locale: locale as Locale }),
  };
}

export default async function WalkInPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const loc = locale as Locale;
  const c = COPY[loc === "en" ? "en" : "es"];

  return (
    <>
      <JsonLdMedicalClinicRef />
      <JsonLdBreadcrumb
        items={[
          { name: loc === "en" ? "Home" : "Inicio", url: absoluteUrl("/", loc) },
          { name: c.eyebrow, url: absoluteUrl("/walk-in", loc) },
        ]}
      />
      <JsonLdFaqPage
        faqs={c.faqs.map((f) => ({ question: f.question, answer: f.answer }))}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-green-primary via-green-dark to-green-deep py-20 text-mint-bg lg:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-16 h-96 w-96 rounded-full bg-radial from-gold-accent/15 to-transparent to-70%"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-accent-light">
              {c.eyebrow}
            </span>
            <h1 className="mx-auto mt-6 max-w-3xl font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {c.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-mint-bg/85">
              {c.subtitle}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className={cn(ctaButton({ variant: "gold", size: "lg" }))}
              >
                <Phone className="h-5 w-5" />
                {c.call}
              </a>
              <a
                href={CONTACT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(ctaButton({ variant: "white", size: "lg" }))}
              >
                <Navigation className="h-5 w-5" />
                {c.directions}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Beneficios */}
      <section className="bg-linear-to-b from-mint-warm to-mint-bg py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-extrabold tracking-tight text-slate-dark">
            {c.benefitsTitle}
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i];
              return (
                <Reveal key={b.title} delay={i * 70}>
                  <div className="h-full rounded-2xl border border-green-light bg-white p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint-bg text-green-primary">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-slate-dark">
                      {b.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                      {b.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="bg-linear-to-b from-mint-bg to-mint-warm py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-extrabold tracking-tight text-slate-dark">
            {c.stepsTitle}
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {c.steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="relative h-full rounded-2xl border border-green-light bg-white p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-primary font-heading text-lg font-extrabold text-white">
                    {s.n}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-slate-dark">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-linear-to-b from-mint-warm to-mint-bg py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-extrabold tracking-tight text-slate-dark">
            {c.faqTitle}
          </h2>
          <div className="mt-8 rounded-2xl border border-green-light bg-white px-6 py-2 shadow-sm">
            <FaqAccordion
              items={c.faqs.map((f) => ({ question: f.question, answer: f.answer }))}
            />
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-linear-to-b from-mint-bg to-green-deep py-16 text-center">
        <div className="mx-auto max-w-3xl rounded-4xl bg-linear-to-br from-green-deep via-green-dark to-green-deep px-6 py-12 text-mint-bg shadow-2xl shadow-green-deep/20 sm:px-10">
          <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
            {c.finalTitle}
          </h2>
          <p className="mt-3 text-mint-bg/80">{c.finalBody}</p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className={cn(ctaButton({ variant: "gold", size: "lg" }))}
            >
              <Phone className="h-5 w-5" />
              {CONTACT_INFO.phoneDisplay}
            </a>
            <Link
              href="/services"
              className={cn(ctaButton({ variant: "white", size: "lg" }))}
            >
              {loc === "en" ? "View services" : "Ver servicios"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
