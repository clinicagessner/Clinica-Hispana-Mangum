import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, CalendarDays, Clock, Phone, User } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { BlogCard } from "@/components/blog/blog-card";
import { FaqSection } from "@/components/sections/faq-section";
import { JsonLdBreadcrumb, JsonLdMedicalClinicRef } from "@/components/seo/json-ld";
import { JsonLdBlogPosting } from "@/components/seo/json-ld-blog";
import { getPost, getPostSlugs, getRelatedPosts } from "@/lib/blog";
import { getServiceBySlug } from "@/lib/services";
import { HOME_FAQS } from "@/lib/home-faqs";
import { CONTACT_INFO } from "@/lib/constants";
import { formatDate, getLocalizedService } from "@/lib/utils";
import { absoluteUrl, buildAlternates } from "@/lib/seo";
import { ctaButton } from "@/lib/button-styles";
import { cn } from "@/lib/utils";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/types";
import { AvisoPausaI693 } from "@/components/ui/aviso-pausa";
import { I693_POST_SLUGS } from "@/lib/pausas";

import { metaUnica } from "@/lib/meta-unica";
export function generateStaticParams() {
  const slugs = getPostSlugs();
  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

async function metadataBase({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug, locale as Locale);
  if (!post) return {};
  return {
    title: post.metaTitle ?? post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: buildAlternates(`/blog/${slug}`, locale as Locale),
    openGraph: {
      type: "article",
      title: post.metaTitle ?? post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.dateModified ?? post.date,
      url: absoluteUrl(`/blog/${slug}`, locale as Locale),
      images: [{ url: post.cover, alt: post.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle ?? post.title,
      description: post.description,
      images: [post.cover],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale as Locale);
  const loc = (await getLocale()) as Locale;

  const post = getPost(slug, loc);
  if (!post) notFound();

  const t = await getTranslations("BlogPost");
  const url = absoluteUrl(`/blog/${slug}`, loc);
  const related = getRelatedPosts(slug, loc);
  const relatedServices = (post.relatedServices ?? [])
    .map((s) => getServiceBySlug(s))
    .filter((s) => s !== undefined)
    .map((s) => getLocalizedService(s, loc));

  return (
    <>
      <JsonLdMedicalClinicRef />
      <JsonLdBreadcrumb
        items={[
          { name: loc === "en" ? "Home" : "Inicio", url: absoluteUrl("/", loc) },
          { name: "Blog", url: absoluteUrl("/blog", loc) },
          { name: post.title, url },
        ]}
      />
      <JsonLdBlogPosting post={post} url={url} locale={loc} />

      {/* Hero del post (foto de portada si existe + overlay verde) */}
      <section className="relative isolate overflow-hidden bg-linear-to-br from-green-deep via-green-dark to-green-deep py-16 text-mint-bg lg:py-20">
        {post.hasCover ? (
          <>
            <Image
              src={post.cover}
              alt={post.coverAlt || post.title}
              fill
              priority
              sizes="100vw"
              className="absolute inset-0 -z-20 object-cover object-center"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-linear-to-r from-green-deep via-green-deep/85 to-green-deep/40"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-green-deep/35"
            />
          </>
        ) : (
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 top-0 h-72 w-72 rounded-full bg-radial from-green-primary/30 to-transparent to-70%"
          />
        )}
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-mint-bg/70 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            {t("backToBlog")}
          </Link>

          <span className="mt-6 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white">
            {post.category}
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-mint-bg/80">
            {post.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-mint-bg/70">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {formatDate(post.date, loc)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {post.readingMinutes} min
            </span>
          </div>
        </div>
      </section>

      {/* Contenido */}
      <section className="bg-mint-warm py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {I693_POST_SLUGS.includes(slug) && (
            <AvisoPausaI693 locale={loc} className="mb-6" />
          )}
          <article
            className={cn(
              "rounded-2xl border border-green-light bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-10",
              "space-y-4",
              "[&_h2]:mt-8 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-slate-dark",
              "[&_h3]:mt-6 [&_h3]:font-heading [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-slate-dark",
              "[&_p]:leading-relaxed [&_p]:text-slate-primary",
              "[&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_li]:text-slate-primary [&_li]:leading-relaxed",
              "[&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5",
              "[&_strong]:font-semibold [&_strong]:text-slate-dark",
              "[&_a]:text-green-primary [&_a]:underline [&_a]:underline-offset-2",
              "[&_table]:w-full [&_table]:border-collapse [&_table]:text-sm",
              "[&_th]:border [&_th]:border-green-light [&_th]:bg-mint-bg [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold [&_th]:text-slate-dark",
              "[&_td]:border [&_td]:border-green-light [&_td]:px-3 [&_td]:py-2 [&_td]:align-top [&_td]:text-slate-primary",
            )}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </ReactMarkdown>
          </article>

          {/* CTA */}
          <div className="mt-8 rounded-2xl bg-linear-to-br from-green-primary to-green-dark p-7 text-center text-white shadow-lg">
            <h2 className="font-heading text-xl font-bold">{t("ctaTitle")}</h2>
            <p className="mt-2 text-sm text-mint-bg/85">{t("ctaBody")}</p>
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className={cn(ctaButton({ variant: "gold", size: "lg" }), "mt-5")}
            >
              <Phone className="h-5 w-5" />
              {t("ctaCall")}
            </a>
          </div>
        </div>
      </section>

      {/* Servicios relacionados */}
      {relatedServices.length > 0 && (
        <section className="bg-mint-warm pb-14 lg:pb-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-bold text-slate-dark">
              {t("relatedServicesTitle")}
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {relatedServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="block h-full rounded-2xl border border-green-light bg-white p-5 shadow-sm transition-colors hover:border-green-primary"
                  >
                    <span className="font-heading text-base font-semibold text-slate-dark">
                      {s.title}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-slate-primary">
                      {s.shortDescription}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Relacionados */}
      {related.length > 0 && (
        <section className="bg-mint-bg py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-bold text-slate-dark">
              {t("relatedTitle")}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} className="h-full" />
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqSection items={HOME_FAQS} />
    </>
  );
}

export async function generateMetadata(props: Parameters<typeof metadataBase>[0]) {
  const { locale, slug } = await props.params;
  return metaUnica(await metadataBase(props), "blog", locale, slug);
}
