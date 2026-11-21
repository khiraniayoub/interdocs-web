import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  LOCALES,
  CITIES,
  BLOG_POSTS,
  translations,
  SITE_URL,
  type Locale,
  getLocaleFromPath,
  getSlugFromPath,
  getCityBySlug,
  getLocaleForCitySlug,
  getBlogPostBySlug,
  getLocaleForBlogSlug,
} from "@/data/content";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import ServicesList from "@/components/ServicesList";
import ServiceAreas from "@/components/ServiceAreas";
import FAQSection from "@/components/FAQSection";
import ContactForm from "@/components/ContactForm";
import BlogSection from "@/components/BlogSection";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import GoogleReviewsStrip from "@/components/GoogleReviewsStrip";
import InsuranceLogos from "@/components/InsuranceLogos";
import WhatWeTreat from "@/components/WhatWeTreat";
import Footer from "@/components/Footer";
import PrescriptionLanding from "@/components/PrescriptionLanding";
import {
  PRESCRIPTION_PAGES,
  getPrescriptionPageBySlug,
  getPrescriptionHubHref,
  type PrescriptionPageData,
} from "@/data/prescriptions";

export const revalidate = 86400;

// ────────────────────────────────────────────────────────────
// Static params generation
// ────────────────────────────────────────────────────────────
export function generateStaticParams() {
  const paths: { slug: string[] }[] = [];

  // Home: "/" → empty slug
  paths.push({ slug: [] });

  // Locale homes: /es, /de, /fr
  for (const locale of LOCALES) {
    if (locale !== "en") {
      paths.push({ slug: [locale] });
    }
  }

  // City pages per locale
  for (const city of CITIES) {
    for (const [locale, localeSlug] of Object.entries(city.localeSlugs)) {
      if (locale === "en") {
        paths.push({ slug: [localeSlug] });
      } else {
        paths.push({ slug: [locale, localeSlug] });
      }
    }
  }

  // Online Prescription pages (All Spain Hubs across 11 locales + English Destinations)
  for (const p of PRESCRIPTION_PAGES) {
    if (!p.locale || p.locale === "en") {
      paths.push({ slug: [p.slug] });
    } else {
      paths.push({ slug: [p.locale, p.slug] });
    }
  }

  // Blog index per locale
  paths.push({ slug: ["blog"] });
  for (const locale of LOCALES) {
    if (locale !== "en") {
      paths.push({ slug: [locale, "blog"] });
    }
  }

  // Blog posts per locale
  for (const post of BLOG_POSTS) {
    for (const [locale, localeSlug] of Object.entries(post.localeSlugs)) {
      if (locale === "en") {
        paths.push({ slug: ["blog", localeSlug] });
      } else {
        paths.push({ slug: [locale, "blog", localeSlug] });
      }
    }
  }

  return paths;
}

// ────────────────────────────────────────────────────────────
// Route resolution
// ────────────────────────────────────────────────────────────
type PageType =
  | { type: "home"; locale: Locale }
  | { type: "city"; locale: Locale; city: (typeof CITIES)[0] }
  | { type: "prescription"; locale: Locale; pageData: PrescriptionPageData }
  | { type: "blog-index"; locale: Locale }
  | { type: "blog-post"; locale: Locale; post: (typeof BLOG_POSTS)[0] }
  | { type: "not-found" };

function resolvePage(segments: string[]): PageType {
  if (segments.length === 0) return { type: "home", locale: "en" };

  // English Online Prescription landing pages
  if (segments.length === 1) {
    const prescriptionPage = getPrescriptionPageBySlug(segments[0], "en");
    if (prescriptionPage) {
      return { type: "prescription", locale: "en", pageData: prescriptionPage };
    }
  }

  const locale = getLocaleFromPath(segments);
  const slug = getSlugFromPath(segments);

  if (!slug) return { type: "home", locale };

  // Localized Online Prescription Master Hub pages (/de/rezept-spanien-online-qr, etc.)
  const localizedPrescription = getPrescriptionPageBySlug(slug, locale);
  if (localizedPrescription) {
    return { type: "prescription", locale, pageData: localizedPrescription };
  }

  // Blog index
  if (slug === "blog") return { type: "blog-index", locale };

  // Blog post
  if (slug.startsWith("blog/")) {
    const postSlug = slug.replace("blog/", "");
    const post = getBlogPostBySlug(postSlug);
    if (post) {
      const postLocale = getLocaleForBlogSlug(postSlug) || locale;
      return { type: "blog-post", locale: postLocale, post };
    }
  }

  // City page
  const city = getCityBySlug(slug);
  if (city) {
    const cityLocale = getLocaleForCitySlug(slug) || locale;
    return { type: "city", locale: cityLocale, city };
  }

  return { type: "not-found" };
}

const HOME_META: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "24/7 Urgent Care & Doctor Near You in Marbella & Costa del Sol",
    description:
      "Urgent care near you: English-speaking private doctor visits your hotel room, villa or apartment in Marbella & Costa del Sol in 30–60 min. Call 24/7.",
  },
  es: {
    title: "Médico y Urgencias Cerca de Ti en Marbella",
    description:
      "Médico privado 24/7 en tu hotel o domicilio en Marbella y Costa del Sol en 30–60 min. Informes médicos oficiales y Fit to Fly. Llama o escribe ahora.",
  },
  de: {
    title: "Arzt & Notfalldienst in Ihrer Nähe in Marbella",
    description:
      "Arzt in Ihrer Nähe gesucht? Privatarzt besucht Ihr Hotel oder Apartment an der Costa del Sol in 30–60 Min. 24/7 erreichbar mit Versicherungsnachweis.",
  },
  fr: {
    title: "Médecin & Urgences Près de Vous à Marbella",
    description:
      "Besoin d'un médecin près de vous ? Médecin privé se déplaçant à votre hôtel ou appartement sur la Costa del Sol en 30–60 min. Facture d'assurance.",
  },
  fi: {
    title: "Lääkäri & Päivystys Lähelläsi Marbellassa",
    description:
      "Tarvitsetko lääkäriä lähelläsi? Yksityislääkäri vierailee hotellihuoneessasi tai asunnossasi Costa del Solilla 30–60 minuutissa. Kuitit vakuutukseen.",
  },
  ar: {
    title: "طبيب خاص في فندقك في ماربيا وكوستا ديل سول 24/7",
    description:
      "طبيب خاص يزور غرفتك في الفندق أو شقتك أو فيلتك في ماربيا وكوستا ديل سول خلال 30–60 دقيقة. تنسيق ودعم ترجمة طبية باللغة العربية وتقارير للتأمين 24/7.",
  },
  no: {
    title: "Lege & Akutthjelp i Nærheten i Marbella",
    description:
      "Trenger du lege i nærheten? Privatlege besøker ditt hotellrom eller leilighet på Costa del Sol innen 30–60 min. Rapport for reiseforsikring.",
  },
  da: {
    title: "Læge & Akuthjælp Nær Dig i Marbella",
    description:
      "Har du brug for en læge nær dig? Privatlæge besøger dit hotelværelse eller feriebolig på Costa del Sol inden for 30–60 min. Forsikringsrapporter.",
  },
  sv: {
    title: "Läkare & Akutvård Nära Dig i Marbella",
    description:
      "Behöver du läkare nära dig? Privatläkare besöker ditt hotellrum eller lägenhet på Costa del Sol inom 30–60 min. Läkarintyg för försäkring.",
  },
  ru: {
    title: "Частный врач рядом с вами в Марбелье",
    description:
      "Нужен врач рядом с вами? Частный доктор приедет в ваш отель или апартаменты на Коста-дель-Соль за 30–60 минут. Документы для страховки.",
  },
  nl: {
    title: "Arts & Spoedzorg in de Buurt in Marbella",
    description:
      "Arts in de buurt nodig? Meertalige privéarts bezoekt uw hotelkamer of appartement aan de Costa del Sol binnen 30–60 min. Declaratie voor verzekering.",
  },
};

// ────────────────────────────────────────────────────────────
// Google Maps Entity & Schema Helpers
// ────────────────────────────────────────────────────────────
const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/Interdocs+Medical+-+Doctor+Home+%26+Hotel+Visits/@36.5852582,-4.7515889,10z/data=!3m1!4b1!4m6!3m5!1s0xa523e2833cf68091:0x24b8d10697f305a!8m2!3d36.5852582!4d-4.7515889!16s%2Fg%2F11nw7l0nyg?entry=ttu";

export function buildCitySchema(
  city: (typeof CITIES)[0],
  locale: Locale,
  canonical: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${canonical}#medicalbusiness`,
    name: `Urgent Care 24H · Doctor in ${city.name}`,
    alternateName: [
      "Interdocs Medical",
      "Interdocs Medical - Doctor Home & Hotel Visits",
      `Doctor & Urgent Care in ${city.name}`,
      `Urgent Care Near You - ${city.name}`,
      `Private Doctor ${city.name}`,
    ],
    legalName: "Interdocs Medical",
    medicalSpecialty: ["Emergency", "GeneralPractice", "PrimaryCare"],
    description: city.description[locale],
    url: canonical,
    telephone: "+34637255224",
    email: "contact@urgentcare24h.com",
    priceRange: "€€",
    paymentAccepted: "Cash, Credit Card, Travel Insurance",
    currenciesAccepted: "EUR",
    address: {
      "@type": "PostalAddress",
      addressLocality: city.name,
      addressRegion: "Andalucía",
      addressCountry: "ES",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: city.geo.lat,
      longitude: city.geo.lng,
    },
    hasMap: GOOGLE_MAPS_URL,
    sameAs: [
      GOOGLE_MAPS_URL,
      "https://www.trustpilot.com/review/urgentcare24h.com",
      "https://wa.me/34637255224",
      "https://www.instagram.com/urgentcare24h",
      "https://www.instagram.com/interdocsmedical",
      "https://www.linkedin.com/company/urgentcare24h",
    ],
    areaServed: { "@type": "City", name: city.name },
    availableLanguage: [
      "English",
      "Spanish",
      "German",
      "French",
      "Finnish",
      "Arabic",
      "Norwegian",
      "Danish",
      "Swedish",
      "Russian",
      "Dutch",
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+34637255224",
      email: "contact@urgentcare24h.com",
      contactType: "customer service",
      availableLanguage: ["English", "Spanish"],
      areaServed: "ES",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "5",
      bestRating: "5",
      worstRating: "1",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Medical Services & Online Prescriptions in ${city.name}`,
      itemListElement: [
        {
          "@type": "Offer",
          price: "90.00",
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
          url: canonical,
          areaServed: { "@type": "Country", name: "Spain" },
          itemOffered: {
            "@type": "MedicalProcedure",
            name: "Express Online Consultation + Official Spanish QR Prescription & Medical Report",
            description:
              "15-minute phone or WhatsApp consultation with a licensed doctor in Spain. Includes official Spanish electronic prescription with QR code valid at all 22,000+ pharmacies in Spain and signed medical report with ICD-10 diagnosis for travel insurance reimbursement.",
          },
        },
        ...(city.slug === "nerja"
          ? []
          : city.slug === "marbella" || city.slug === "estepona"
            ? [
              {
                "@type": "Offer",
                price: "140.00",
                priceCurrency: "EUR",
                availability: "https://schema.org/InStock",
                url: canonical,
                areaServed: { "@type": "City", name: city.name },
                itemOffered: {
                  "@type": "MedicalProcedure",
                  name: `24/7 Home & Hotel Doctor Visit in ${city.name} (Flat Rate)`,
                  description: `24/7 in-person private doctor visit to your hotel room, apartment or villa in ${city.name} within 30–60 minutes, including physical examination, official Spanish prescription and signed travel insurance medical report.`,
                },
              },
            ]
            : [
              {
                "@type": "Offer",
                price: "130.00",
                priceCurrency: "EUR",
                availability: "https://schema.org/InStock",
                url: canonical,
                areaServed: { "@type": "City", name: city.name },
                itemOffered: {
                  "@type": "MedicalProcedure",
                  name: `Daytime Home & Hotel Doctor Visit in ${city.name} (Mon–Fri 10:00–21:00)`,
                  description: `In-person private doctor visit to your hotel room, apartment or villa in ${city.name} within 30–60 minutes, including physical examination, official Spanish prescription and signed travel insurance medical report.`,
                },
              },
              {
                "@type": "Offer",
                price: "140.00",
                priceCurrency: "EUR",
                availability: "https://schema.org/InStock",
                url: canonical,
                areaServed: { "@type": "City", name: city.name },
                itemOffered: {
                  "@type": "MedicalProcedure",
                  name: `Night, Weekend & Holiday Home & Hotel Doctor Visit in ${city.name} (24/7)`,
                  description: `24/7 after-hours, night, weekend and public holiday private doctor visit to your hotel or home in ${city.name}, including examination, prescription and itemized travel insurance invoice.`,
                },
              },
            ]),
      ],
    },
  };
}

export function buildCityBreadcrumbs(
  city: (typeof CITIES)[0],
  siteUrl: string,
  canonical: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: city.name,
        item: canonical,
      },
    ],
  };
}

export function buildBlogPostSchema(
  post: (typeof BLOG_POSTS)[0],
  locale: Locale,
  siteUrl: string,
  canonical: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title[locale],
    description: post.excerpt[locale],
    url: canonical,
    datePublished: post.date,
    dateModified: post.dateModified,
    author: {
      "@type": "MedicalBusiness",
      name: "Interdocs Medical · Urgent Care 24H",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Interdocs Medical",
      url: siteUrl,
      logo: `${siteUrl}/mi_logo.webp`,
    },
  };
}

export function buildBlogBreadcrumbs(
  post: (typeof BLOG_POSTS)[0],
  locale: Locale,
  siteUrl: string,
  canonical: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: post.title[locale], item: canonical },
    ],
  };
}

export function buildPharmacyBlogFaqSchema(locale: Locale) {
  const isEs = locale === "es";
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: isEs
          ? "¿Son válidas las recetas del Reino Unido (NHS), EE. UU. o países fuera de la UE en las farmacias de España?"
          : "Can I use a UK NHS or non-EU prescription in a Spanish pharmacy?",
        acceptedAnswer: {
          "@type": "Answer",
          text: isEs
            ? "No. Tras el Brexit, las recetas británicas del NHS y las recetas de EE. UU., Canadá o fuera de la UE no tienen validez legal en las farmacias de España. Mediante nuestra Teleconsulta Express de 90€ (en 15 minutos por teléfono/WhatsApp), un médico colegiado en España emite tu Receta Electrónica Oficial con código QR válida en las 22.000+ farmacias de toda España más el Informe Médico CIE-10 para tu seguro."
            : "No. Following Brexit, UK NHS paper prescriptions, NHS App barcodes, and non-EU prescriptions (USA, Canada, Australia) are not legally accepted in Spanish pharmacies. Through our €90 Express Online Consultation (15 minutes via phone/WhatsApp), a licensed doctor in Spain issues an Official Spanish Electronic Prescription (QR Code) valid at all 22,000+ pharmacies across Spain, plus a Signed ICD-10 Medical Report for your travel insurance.",
        },
      },
      {
        "@type": "Question",
        name: isEs
          ? "¿Cómo conseguir antibióticos para infección de orina (Monurol / Fosfomicina), otitis (Cetraxal) o inhaladores (Ventolin) en España?"
          : "How can a tourist get antibiotics for a UTI (Monurol / Fosfomicina), ear drops (Cetraxal), or an inhaler (Ventolin) in Spain?",
        acceptedAnswer: {
          "@type": "Answer",
          text: isEs
            ? "En España está prohibida la venta sin receta de antibióticos (Monurol / Fosfomicina, Amoxicilina, Augmentine, Ciprofloxacino), gotas óticas antibióticas (Cetraxal Plus) e inhaladores (Ventolin / Salbutamol). Nuestro médico evalúa tus síntomas en 15 minutos y te envía al móvil la Receta Electrónica Oficial con código QR junto con el Informe Médico para tu seguro (90€)."
            : "Spanish pharmacies are legally prohibited from selling oral antibiotics (Monurol / Fosfomicina, Amoxicillin, Augmentin, Ciprofloxacin), antibiotic ear/eye drops (Cetraxal Plus, Tobrex), or asthma inhalers (Ventolin / Salbutamol) over the counter. Our doctor evaluates your symptoms in 15 minutes and sends an Official Spanish QR Prescription + Travel Insurance Medical Report directly to your phone (€90).",
        },
      },
      {
        "@type": "Question",
        name: isEs
          ? "¿Qué hago si olvidé o perdí mi medicación habitual de vacaciones en España?"
          : "What if I lost or forgot my regular medication on holiday in Spain?",
        acceptedAnswer: {
          "@type": "Answer",
          text: isEs
            ? "Si la aerolínea extravió tu maleta o olvidaste tu medicación crónica (hipertensión, tiroides / Eutirox, colesterol, diabetes), un médico colegiado revisa tu tratamiento en 15 minutos y te envía por WhatsApp una Receta Oficial Española con código QR válida en cualquier farmacia de Península, Baleares y Canarias (90€)."
            : "If your luggage was delayed or you forgot your daily medication (blood pressure, thyroid / levothyroxine, cholesterol, diabetes), our licensed Spanish doctor verifies your treatment in 15 minutes and issues an Official Spanish QR Prescription via WhatsApp valid at any pharmacy in Mainland Spain, the Balearic Islands, and the Canary Islands (€90).",
        },
      },
      {
        "@type": "Question",
        name: isEs
          ? "¿Se entrega informe médico y factura oficial para el seguro de viaje en la Teleconsulta de 90€?"
          : "Do I receive a signed medical report and official invoice for my travel insurance with the €90 Online Consultation?",
        acceptedAnswer: {
          "@type": "Answer",
          text: isEs
            ? "Sí. Tras la valoración médica telemática por 90€, además de la Receta Electrónica Oficial con código QR (bajo indicación médica), recibes un Informe Médico Clínico firmado con código diagnóstico CIE-10 / ICD-10 y factura oficial desglosada para que puedas tramitar la solicitud de reembolso ante tu seguro de viaje conforme a las condiciones de tu póliza."
            : "Yes. Following the €90 online doctor consultation, in addition to the Official Spanish QR Prescription (when medically indicated), you receive a Signed Clinical Medical Report with ICD-10 diagnosis code and an itemized official invoice so you can submit a reimbursement claim to your travel insurance provider according to your policy terms.",
        },
      },
    ],
  };
}

// ────────────────────────────────────────────────────────────
// Metadata generation
// ────────────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug = [] } = await params;
  const page = resolvePage(slug);

  const siteUrl = SITE_URL;

  if (page.type === "home") {
    const t = translations[page.locale];
    const meta = HOME_META[page.locale] ?? HOME_META.en;
    const canonical =
      page.locale === "en" ? siteUrl : `${siteUrl}/${page.locale}`;
    return {
      title: meta.title,
      description: meta.description,
      alternates: {
        canonical,
        languages: {
          en: siteUrl,
          es: `${siteUrl}/es`,
          de: `${siteUrl}/de`,
          fr: `${siteUrl}/fr`,
          fi: `${siteUrl}/fi`,
          ar: `${siteUrl}/ar`,
          no: `${siteUrl}/no`,
          da: `${siteUrl}/da`,
          sv: `${siteUrl}/sv`,
          ru: `${siteUrl}/ru`,
          nl: `${siteUrl}/nl`,
          "x-default": siteUrl,
        },
      },
      openGraph: {
        title: meta.title,
        description: meta.description,
        url: canonical,
        images: [{ url: "/hero.png", width: 1200, height: 630 }],
      },
      twitter: {
        card: "summary_large_image",
        title: meta.title,
        description: meta.description,
        images: ["/hero.png"],
      },
    };
  }

  if (page.type === "city") {
    const { city, locale } = page;
    const localeSlug = city.localeSlugs[locale];
    const canonical =
      locale === "en"
        ? `${siteUrl}/${localeSlug}`
        : `${siteUrl}/${locale}/${localeSlug}`;

    const altLangs: Record<string, string> = {};
    for (const [loc, ls] of Object.entries(city.localeSlugs)) {
      altLangs[loc] =
        loc === "en" ? `${siteUrl}/${ls}` : `${siteUrl}/${loc}/${ls}`;
    }
    altLangs["x-default"] = `${siteUrl}/${city.localeSlugs.en}`;

    return {
      title: city.metaTitle[locale],
      description: city.metaDesc[locale],
      alternates: {
        canonical,
        languages: altLangs,
      },
      openGraph: {
        title: city.h1[locale],
        description: city.metaDesc[locale],
        url: canonical,
        images: [{ url: `${siteUrl}/hero.png`, width: 1200, height: 630, alt: `Private Doctor in ${city.name}` }],
      },
      twitter: {
        card: "summary_large_image",
        title: city.h1[locale],
        description: city.metaDesc[locale],
        images: [`${siteUrl}/hero.png`],
      },
    };
  }

  if (page.type === "blog-index") {
    const { locale } = page;
    const t = translations[locale];
    const canonical =
      locale === "en"
        ? `${siteUrl}/blog`
        : `${siteUrl}/${locale}/blog`;
    return {
      title: t.blog.title,
      description: t.blog.subtitle,
      alternates: {
        canonical,
        languages: {
          en: `${siteUrl}/blog`,
          es: `${siteUrl}/es/blog`,
          de: `${siteUrl}/de/blog`,
          fr: `${siteUrl}/fr/blog`,
          fi: `${siteUrl}/fi/blog`,
          ar: `${siteUrl}/ar/blog`,
          no: `${siteUrl}/no/blog`,
          da: `${siteUrl}/da/blog`,
          sv: `${siteUrl}/sv/blog`,
          ru: `${siteUrl}/ru/blog`,
          nl: `${siteUrl}/nl/blog`,
          "x-default": `${siteUrl}/blog`,
        },
      },
    };
  }

  if (page.type === "blog-post") {
    const { post, locale } = page;
    const localeSlug = post.localeSlugs[locale];
    const canonical =
      locale === "en"
        ? `${siteUrl}/blog/${localeSlug}`
        : `${siteUrl}/${locale}/blog/${localeSlug}`;

    const altLangs: Record<string, string> = {};
    for (const [loc, ls] of Object.entries(post.localeSlugs)) {
      altLangs[loc] =
        loc === "en"
          ? `${siteUrl}/blog/${ls}`
          : `${siteUrl}/${loc}/blog/${ls}`;
    }
    altLangs["x-default"] = `${siteUrl}/blog/${post.localeSlugs.en}`;

    return {
      title: post.metaTitle[locale],
      description: post.metaDesc[locale],
      alternates: {
        canonical,
        languages: altLangs,
      },
      openGraph: {
        title: post.title[locale],
        description: post.excerpt[locale],
        type: "article",
        publishedTime: post.date,
        modifiedTime: post.dateModified,
        url: canonical,
        images: [{ url: `${siteUrl}/hero.png`, width: 1200, height: 630 }],
      },
      twitter: {
        card: "summary_large_image",
        title: post.title[locale],
        description: post.excerpt[locale],
        images: [`${siteUrl}/hero.png`],
      },
    };
  }

  if (page.type === "prescription") {
    const { pageData, locale } = page;
    const canonical =
      locale === "en"
        ? `${siteUrl}/${pageData.slug}`
        : `${siteUrl}/${locale}/${pageData.slug}`;

    const hubAltLangs: Record<string, string> = {};
    if (pageData.isHub) {
      for (const loc of LOCALES) {
        hubAltLangs[loc] = `${siteUrl}${getPrescriptionHubHref(loc)}`;
      }
      hubAltLangs["x-default"] = `${siteUrl}/online-prescription-spain`;
    }

    return {
      title: pageData.metaTitle,
      description: pageData.metaDescription,
      keywords: pageData.keywords,
      alternates: pageData.isHub
        ? {
            canonical,
            languages: hubAltLangs,
          }
        : {
            canonical,
          },
      openGraph: {
        title: pageData.metaTitle,
        description: pageData.metaDescription,
        url: canonical,
        type: "website",
        images: [
          {
            url: `${siteUrl}/hero.png`,
            width: 1200,
            height: 630,
            alt: pageData.h1,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: pageData.metaTitle,
        description: pageData.metaDescription,
        images: [`${siteUrl}/hero.png`],
      },
    };
  }

  return {};
}

// ────────────────────────────────────────────────────────────
// Page Component
// ────────────────────────────────────────────────────────────
export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug = [] } = await params;
  const page = resolvePage(slug);

  if (page.type === "not-found") {
    notFound();
  }

  const locale = page.locale;
  const isRtl = locale === "ar";
  const t = translations[locale];

  // ── Home Page ──────────────────────────────────────────
  if (page.type === "home") {
    const siteUrl = SITE_URL;
    const orgSchema = {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      "@id": `${siteUrl}/#organization`,
      name: "Urgent Care 24H",
      alternateName: [
        "Interdocs Medical",
        "Interdocs Medical - Doctor Home & Hotel Visits",
        "Urgent Care 24H Costa del Sol",
      ],
      legalName: "Interdocs Medical",
      slogan: "24/7 Rapid-Response Private Doctor Visits to Hotels and Homes in Costa del Sol",
      medicalSpecialty: [
        "Emergency",
        "GeneralPractice",
        "PrimaryCare",
      ],
      description: t.hero.subheadline,
      url: siteUrl,
      logo: `${siteUrl}/mi_logo.webp`,
      image: `${siteUrl}/hero.png`,
      telephone: "+34637255224",
      email: "contact@urgentcare24h.com",
      priceRange: "€€",
      paymentAccepted: "Cash, Credit Card, Travel Insurance",
      currenciesAccepted: "EUR",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Málaga",
        addressRegion: "Andalucía",
        addressCountry: "ES",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 36.7213,
        longitude: -4.4214,
      },
      hasMap: GOOGLE_MAPS_URL,
      areaServed: [
        { "@type": "City", name: "Málaga" },
        { "@type": "City", name: "Marbella" },
        { "@type": "City", name: "Fuengirola" },
        { "@type": "City", name: "Benalmádena" },
        { "@type": "City", name: "Torremolinos" },
        { "@type": "City", name: "Nerja" },
        { "@type": "City", name: "Estepona" },
        { "@type": "City", name: "Mijas" },
      ],
      availableLanguage: [
        { "@type": "Language", name: "English" },
        { "@type": "Language", name: "Spanish" },
        { "@type": "Language", name: "German" },
        { "@type": "Language", name: "French" },
        { "@type": "Language", name: "Finnish" },
        { "@type": "Language", name: "Arabic" },
        { "@type": "Language", name: "Norwegian" },
        { "@type": "Language", name: "Danish" },
        { "@type": "Language", name: "Swedish" },
        { "@type": "Language", name: "Russian" },
        { "@type": "Language", name: "Dutch" },
      ],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+34637255224",
        email: "contact@urgentcare24h.com",
        contactType: "customer service",
        availableLanguage: ["English", "Spanish", "German", "French"],
        areaServed: "ES",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "5",
        bestRating: "5",
        worstRating: "1",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "24/7 Doctor Home & Hotel Visits and Express Online Prescriptions in Spain",
        itemListElement: [
          {
            "@type": "Offer",
            price: "90.00",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
            url: siteUrl,
            areaServed: { "@type": "Country", name: "Spain" },
            itemOffered: {
              "@type": "MedicalProcedure",
              name: "Express Online Consultation + Official Spanish QR Prescription & Medical Report",
              description:
                "15-minute phone or WhatsApp consultation with a licensed doctor in Spain. Includes official Spanish electronic prescription with QR code valid at all 22,000+ pharmacies across Spain and signed medical report with ICD-10 diagnosis for travel insurance reimbursement.",
            },
          },
          {
            "@type": "Offer",
            price: "130.00",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
            url: siteUrl,
            areaServed: { "@type": "AdministrativeArea", name: "Costa del Sol" },
            itemOffered: {
              "@type": "MedicalProcedure",
              name: "Daytime Home & Hotel Doctor Visit (Mon–Fri 10:00–21:00)",
              description:
                "In-person English-speaking private doctor visit to your hotel room, apartment or villa in Marbella, Málaga & Costa del Sol within 30–60 minutes, including examination, official Spanish prescription and signed travel insurance medical report.",
            },
          },
          {
            "@type": "Offer",
            price: "140.00",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
            url: siteUrl,
            areaServed: { "@type": "AdministrativeArea", name: "Costa del Sol" },
            itemOffered: {
              "@type": "MedicalProcedure",
              name: "Night, Weekend & Holiday Home & Hotel Doctor Visit (24/7)",
              description:
                "24/7 after-hours, night, weekend and public holiday private doctor visit to your hotel or home across the Costa del Sol, including examination, prescription and itemized travel insurance invoice.",
            },
          },
        ],
      },
      sameAs: [
        GOOGLE_MAPS_URL,
        "https://www.trustpilot.com/review/urgentcare24h.com",
        "https://wa.me/34637255224",
        "https://www.facebook.com/profile.php?id=61594814065218",
        "https://www.instagram.com/urgentcare24h",
        "https://www.instagram.com/interdocsmedical",
        "https://www.linkedin.com/company/urgentcare24h",
      ],
    };

    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Urgent Care 24H · Interdocs Medical",
      description: "Private doctors available 24/7 for tourists across the Costa del Sol",
      publisher: { "@id": `${siteUrl}/#organization` },
    };

    const homeAlternates: Record<string, string> = {
      en: "/",
      es: "/es",
      de: "/de",
      fr: "/fr",
      fi: "/fi",
      ar: "/ar",
      no: "/no",
      da: "/da",
      sv: "/sv",
      ru: "/ru",
      nl: "/nl",
    };

    return (
      <div dir={isRtl ? "rtl" : "ltr"} lang={locale}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Header locale={locale} alternateUrls={homeAlternates} />
        <main id="main-content">
          <Hero
            headline={t.hero.headline}
            subheadline={t.hero.subheadline}
            whatsappLabel={t.hero.whatsapp}
            callLabel={t.hero.call}
            trustItems={[...t.hero.trusts]}
            locale={locale}
          />
          <InsuranceLogos />
          <GoogleReviewsStrip locale={locale} />
          <HowItWorks
            title={t.howItWorks.title}
            subtitle={t.howItWorks.subtitle}
            steps={[...t.howItWorks.steps]}
          />
          <WhatWeTreat locale={locale} />
          <ServicesList
            title={t.services.title}
            subtitle={t.services.subtitle}
            items={[...t.services.list]}
          />
          <ServiceAreas
            title={t.areas.title}
            subtitle={t.areas.subtitle}
            locale={locale}
          />
          <FAQSection
            title={t.faq.title}
            subtitle={t.faq.subtitle}
            items={[...t.faq.items]}
          />
          <BlogSection
            title={t.blog.title}
            subtitle={t.blog.subtitle}
            readMoreLabel={t.blog.readMore}
            locale={locale}
          />
          <ContactForm
            title={t.contact.title}
            subtitle={t.contact.subtitle}
            namePlaceholder={t.contact.name}
            emailPlaceholder={t.contact.email}
            phonePlaceholder={t.contact.phone}
            hotelPlaceholder={t.contact.hotel}
            symptomsPlaceholder={t.contact.symptoms}
            languageLabel={t.contact.language}
            submitLabel={t.contact.submit}
            languages={[...t.contact.languages]}
            disclaimer={t.contact.disclaimer}
          />
          <ReviewsCarousel locale={locale} />
        </main>
        <Footer
          disclaimer={t.footer.disclaimer}
          rights={t.footer.rights}
          locale={locale}
        />
      </div>
    );
  }

  // ── City Page ──────────────────────────────────────────
  if (page.type === "city") {
    const { city } = page;
    const siteUrl = SITE_URL;
    const localeSlug = city.localeSlugs[locale];
    const canonical =
      locale === "en"
        ? `${siteUrl}/${localeSlug}`
        : `${siteUrl}/${locale}/${localeSlug}`;

    const localBusinessSchema = buildCitySchema(city, locale, canonical);
    const breadcrumbSchema = buildCityBreadcrumbs(city, siteUrl, canonical);

    const cityAlternates: Record<string, string> = {};
    for (const [loc, ls] of Object.entries(city.localeSlugs)) {
      cityAlternates[loc] = loc === "en" ? `/${ls}` : `/${loc}/${ls}`;
    }

    return (
      <div dir={isRtl ? "rtl" : "ltr"} lang={locale}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <Header locale={locale} alternateUrls={cityAlternates} />
        <main id="main-content">
          {/* City Hero */}
          <section className="bg-white py-16 lg:py-24" aria-labelledby="city-heading">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="mb-8">
                <ol className="flex items-center justify-center gap-2 text-sm text-slate-400">
                  <li>
                    <Link href="/" className="hover:text-[#0A6EBD] transition-colors">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">›</li>
                  <li className="text-slate-600 font-500">{city.name}</li>
                </ol>
              </nav>

              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#e8f4fd] rounded-full mb-6">
                <span className="w-2 h-2 rounded-full bg-[#0A6EBD]" aria-hidden="true" />
                <span className="text-sm font-600 text-[#0A6EBD]">
                  Available 24/7 · {city.name}
                </span>
              </div>

              <h1
                id="city-heading"
                className="text-4xl sm:text-5xl lg:text-6xl font-800 text-slate-900 leading-[1.1] tracking-tight mb-6"
              >
                {city.h1[locale]}
              </h1>
              <p className="text-lg sm:text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto mb-8">
                {city.description[locale]}
              </p>

              {/* City Pricing Bar (excluded on Nerja as requested) */}
              {city.slug !== "nerja" && (
                <div className="mb-10 inline-flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-center gap-4 sm:gap-6 bg-slate-900 rounded-2xl p-4 sm:px-6 sm:py-5 border border-slate-800 shadow-xl mx-auto">
                  {city.slug === "marbella" || city.slug === "estepona" ? (
                    <div className="flex items-center gap-3.5">
                      <div className="bg-[#0A6EBD] p-3 rounded-xl shadow-lg shadow-[#0A6EBD]/30 flex justify-center items-center min-w-[5rem]">
                        <span className="text-2xl font-800 text-white tracking-tight leading-none">€140</span>
                      </div>
                      <div className="flex flex-col text-start">
                        <span className="text-white font-600 leading-tight text-base sm:text-lg">
                          24/7 {city.name} Flat Rate
                        </span>
                        <span className="text-slate-300 text-xs sm:text-sm font-500 mt-0.5">
                          Hotel & Home Visit + Report
                        </span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-3.5">
                        <div className="bg-[#25D366] p-3 rounded-xl shadow-lg shadow-[#25D366]/30 flex justify-center items-center min-w-[5rem]">
                          <span className="text-2xl font-800 text-white tracking-tight leading-none">€130</span>
                        </div>
                        <div className="flex flex-col text-start">
                          <span className="text-white font-600 leading-tight text-base sm:text-lg">Mon–Fri</span>
                          <span className="text-slate-300 text-xs sm:text-sm font-500 mt-0.5">
                            Hotel & Home Visit
                          </span>
                        </div>
                      </div>
                      <div className="hidden sm:block w-px h-12 bg-white/20" />
                      <div className="flex items-center gap-3.5">
                        <div className="bg-[#0A6EBD] p-3 rounded-xl shadow-lg shadow-[#0A6EBD]/30 flex justify-center items-center min-w-[5rem]">
                          <span className="text-2xl font-800 text-white tracking-tight leading-none">€140</span>
                        </div>
                        <div className="flex flex-col text-start">
                          <span className="text-white font-600 leading-tight text-base sm:text-lg">
                            Nights, Weekends & Holidays
                          </span>
                          <span className="text-slate-300 text-xs sm:text-sm font-500 mt-0.5">
                            24/7 Urgent Visit
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                  <div className="hidden sm:block w-px h-12 bg-white/20" />
                  <a
                    href={`https://wa.me/34637255224?text=${encodeURIComponent(`Hello, I need an Express Online Consultation + Spanish QR Prescription in ${city.name}.`)}`}
                    data-triage="rx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 text-start group cursor-pointer hover:opacity-95 transition-opacity"
                  >
                    <div className="bg-amber-500 group-hover:bg-amber-400 transition-colors p-3 rounded-xl shadow-lg shadow-amber-500/30 flex justify-center items-center min-w-[5rem]">
                      <span className="text-2xl font-800 text-white tracking-tight leading-none">€90</span>
                    </div>
                    <div className="flex flex-col text-start">
                      <span className="text-white font-600 leading-tight text-base sm:text-lg group-hover:text-amber-300 transition-colors">
                        Online Consultation + Prescription
                      </span>
                      <span className="text-amber-300/90 text-xs sm:text-sm font-600 mt-0.5">
                        15 Min · All Spain
                      </span>
                    </div>
                  </a>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`https://wa.me/34637255224?text=${encodeURIComponent(`Hello, I need a doctor in ${city.name}.`)}`}
                  data-triage="visit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] text-white rounded-2xl font-700 text-lg hover:bg-[#1da851] transition-colors shadow-lg shadow-green-100 cursor-pointer"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  {t.hero.whatsapp}
                </a>
                <a
                  href="tel:+34637255224"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-slate-200 text-slate-900 rounded-2xl font-700 text-lg hover:border-[#0A6EBD] hover:text-[#0A6EBD] transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {t.hero.call}
                </a>
              </div>
            </div>
          </section>

          {/* Trust badges */}
          <section className="bg-slate-50 py-10" aria-label="Service features">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4" role="list">
                {t.hero.trusts.map((trust) => (
                  <li
                    key={trust}
                    className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 shadow-sm border border-slate-100"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#e8f4fd] flex items-center justify-center flex-shrink-0" aria-hidden="true">
                      <svg className="w-3 h-3 text-[#0A6EBD]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-xs font-600 text-slate-700">{trust}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <InsuranceLogos />
          <GoogleReviewsStrip locale={locale} />
          <HowItWorks
            title={t.howItWorks.title}
            subtitle={t.howItWorks.subtitle}
            steps={[...t.howItWorks.steps]}
          />
          <WhatWeTreat locale={locale} />
          <ServicesList
            title={t.services.title}
            subtitle={t.services.subtitle}
            items={[...t.services.list]}
          />
          <ServiceAreas
            title={t.areas.title}
            subtitle={t.areas.subtitle}
            locale={locale}
          />
          <FAQSection
            title={t.faq.title}
            subtitle={t.faq.subtitle}
            items={[...t.faq.items]}
          />
          <BlogSection
            title={t.blog.title}
            subtitle={t.blog.subtitle}
            readMoreLabel={t.blog.readMore}
            locale={locale}
          />
          <ContactForm
            title={t.contact.title}
            subtitle={t.contact.subtitle}
            namePlaceholder={t.contact.name}
            emailPlaceholder={t.contact.email}
            phonePlaceholder={t.contact.phone}
            hotelPlaceholder={t.contact.hotel}
            symptomsPlaceholder={t.contact.symptoms}
            languageLabel={t.contact.language}
            submitLabel={t.contact.submit}
            languages={[...t.contact.languages]}
            disclaimer={t.contact.disclaimer}
          />
          <ReviewsCarousel locale={locale} />
        </main>
        <Footer
          disclaimer={t.footer.disclaimer}
          rights={t.footer.rights}
          locale={locale}
        />
      </div>
    );
  }

  // ── Blog Index ─────────────────────────────────────────
  if (page.type === "blog-index") {
    const blogIndexAlternates: Record<string, string> = {
      en: "/blog",
      es: "/es/blog",
      de: "/de/blog",
      fr: "/fr/blog",
      fi: "/fi/blog",
      ar: "/ar/blog",
      no: "/no/blog",
      da: "/da/blog",
      sv: "/sv/blog",
      ru: "/ru/blog",
      nl: "/nl/blog",
    };

    return (
      <div dir={isRtl ? "rtl" : "ltr"} lang={locale}>
        <Header locale={locale} alternateUrls={blogIndexAlternates} />
        <main id="main-content">
          <BlogSection
            title={t.blog.title}
            subtitle={t.blog.subtitle}
            readMoreLabel={t.blog.readMore}
            locale={locale}
            isIndexPage={true}
          />
          <ReviewsCarousel locale={locale} />
        </main>
        <Footer
          disclaimer={t.footer.disclaimer}
          rights={t.footer.rights}
          locale={locale}
        />
      </div>
    );
  }

  // ── Blog Post ──────────────────────────────────────────
  if (page.type === "blog-post") {
    const { post } = page;
    const siteUrl = SITE_URL;
    const localeSlug = post.localeSlugs[locale];
    const canonical =
      locale === "en"
        ? `${siteUrl}/blog/${localeSlug}`
        : `${siteUrl}/${locale}/blog/${localeSlug}`;

    const articleSchema = buildBlogPostSchema(post, locale, siteUrl, canonical);
    const breadcrumbBlogSchema = buildBlogBreadcrumbs(post, locale, siteUrl, canonical);
    const pharmacyFaqSchema =
      post.slug === "24h-pharmacies-prescription-costa-del-sol"
        ? buildPharmacyBlogFaqSchema(locale)
        : null;

    const blogPostAlternates: Record<string, string> = {};
    for (const [loc, ls] of Object.entries(post.localeSlugs)) {
      blogPostAlternates[loc] = loc === "en" ? `/blog/${ls}` : `/${loc}/blog/${ls}`;
    }

    return (
      <div dir={isRtl ? "rtl" : "ltr"} lang={locale}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbBlogSchema) }}
        />
        {pharmacyFaqSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(pharmacyFaqSchema) }}
          />
        )}
        <Header locale={locale} alternateUrls={blogPostAlternates} />
        <main id="main-content">
          <BlogSection
            title={t.blog.title}
            subtitle={t.blog.subtitle}
            readMoreLabel={t.blog.readMore}
            locale={locale}
            singlePost={post}
          />
          <ReviewsCarousel locale={locale} />
        </main>
        <Footer
          disclaimer={t.footer.disclaimer}
          rights={t.footer.rights}
          locale={locale}
        />
      </div>
    );
  }

  // ── Online Prescription Landing Pages (All Spain Hubs across 11 locales + English Destinations) ──
  if (page.type === "prescription") {
    const { pageData } = page;
    const canonical =
      locale === "en"
        ? `${SITE_URL}/${pageData.slug}`
        : `${SITE_URL}/${locale}/${pageData.slug}`;
    const homeUrl = locale === "en" ? SITE_URL : `${SITE_URL}/${locale}`;

    const hubHeaderAlts: Record<string, string> | undefined = pageData.isHub
      ? Object.fromEntries(
          LOCALES.map((loc) => [loc, getPrescriptionHubHref(loc)])
        )
      : undefined;

    const medicalWebPageSchema = {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: pageData.h1,
      description: pageData.metaDescription,
      inLanguage: locale,
      about: {
        "@type": "MedicalBusiness",
        name: "Urgent Care 24H · Online Doctor & Spanish Prescription Service",
        telephone: "+34637255224",
        url: SITE_URL,
        areaServed: pageData.locationName,
        availableLanguage: [
          "English",
          "Spanish",
          "German",
          "French",
          "Swedish",
          "Norwegian",
          "Finnish",
          "Danish",
          "Dutch",
          "Arabic",
          "Russian",
        ],
      },
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: pageData.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    };

    const breadcrumbItems = [
      { "@type": "ListItem", position: 1, name: "Home", item: homeUrl },
      ...(pageData.isHub
        ? [
          {
            "@type": "ListItem",
            position: 2,
            name: pageData.h1,
            item: canonical,
          },
        ]
        : [
          {
            "@type": "ListItem",
            position: 2,
            name: "Online Prescription Spain",
            item: `${SITE_URL}/online-prescription-spain`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `Prescription in ${pageData.locationName}`,
            item: canonical,
          },
        ]),
    ];

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems,
    };

    return (
      <div dir={isRtl ? "rtl" : "ltr"} lang={locale}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(medicalWebPageSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <Header locale={locale} alternateUrls={hubHeaderAlts} />
        <main id="main-content">
          <PrescriptionLanding data={pageData} />
        </main>
        <Footer
          disclaimer={t.footer.disclaimer}
          rights={t.footer.rights}
          locale={locale}
        />
      </div>
    );
  }

  return null;
}
