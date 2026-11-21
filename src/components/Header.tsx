"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  PHONE_URL,
  PHONE_NUMBER,
  WHATSAPP_URL,
  LOCALES,
  type Locale,
  getCityBySlug,
  getBlogPostBySlug,
} from "@/data/content";

const languages = [
  { code: "en", label: "English", flagCode: "gb" },
  { code: "es", label: "Español", flagCode: "es" },
  { code: "de", label: "Deutsch", flagCode: "de" },
  { code: "fr", label: "Français", flagCode: "fr" },
  { code: "fi", label: "Suomi", flagCode: "fi" },
  { code: "ar", label: "العربية", flagCode: "ma" },
  { code: "no", label: "Norsk", flagCode: "no" },
  { code: "da", label: "Dansk", flagCode: "dk" },
  { code: "sv", label: "Svenska", flagCode: "se" },
  { code: "ru", label: "Русский", flagCode: "ru" },
  { code: "nl", label: "Nederlands", flagCode: "nl" },
];

interface HeaderProps {
  locale?: string;
  currentPath?: string;
  alternateUrls?: Record<string, string>;
}

export default function Header({ locale = "en", alternateUrls }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [hash, setHash] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    setHash(window.location.hash || "");
    const handleHash = () => setHash(window.location.hash || "");
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const getAlternateUrl = (targetCode: string): string => {
    // 1. If explicit alternateUrls was provided for this page
    if (alternateUrls && alternateUrls[targetCode]) {
      const targetBase = alternateUrls[targetCode];
      if (hash) {
        return targetBase === "/" ? `/${hash}` : `${targetBase.replace(/\/$/, "")}${hash}`;
      }
      return targetBase;
    }

    // 2. Client-side fallback using pathname
    if (!pathname) {
      return targetCode === "en" ? "/" : `/${targetCode}`;
    }

    if (pathname.includes("colaboradores")) {
      return "/colaboradores";
    }

    const segments = pathname.split("/").filter(Boolean);

    // Home: "/"
    if (segments.length === 0) {
      const base = targetCode === "en" ? "/" : `/${targetCode}`;
      return hash ? (base === "/" ? `/${hash}` : `${base}${hash}`) : base;
    }

    const firstIsLocale = LOCALES.includes(segments[0] as Locale) && segments[0] !== "en";
    const subSegments = firstIsLocale ? segments.slice(1) : segments;

    // Locale home: "/es", "/ru", etc.
    if (subSegments.length === 0) {
      const base = targetCode === "en" ? "/" : `/${targetCode}`;
      return hash ? (base === "/" ? `/${hash}` : `${base}${hash}`) : base;
    }

    // Blog index: "/blog", "/es/blog", etc.
    if (subSegments.length === 1 && subSegments[0] === "blog") {
      return targetCode === "en" ? "/blog" : `/${targetCode}/blog`;
    }

    // Blog post: "/blog/:slug", "/es/blog/:slug", etc.
    if (subSegments.length === 2 && subSegments[0] === "blog") {
      const post = getBlogPostBySlug(subSegments[1]);
      if (post) {
        const targetSlug = post.localeSlugs[targetCode as Locale] || post.localeSlugs.en;
        return targetCode === "en"
          ? `/blog/${targetSlug}`
          : `/${targetCode}/blog/${targetSlug}`;
      }
      return targetCode === "en" ? "/blog" : `/${targetCode}/blog`;
    }

    // City page: "/:slug", "/es/:slug", etc.
    if (subSegments.length === 1) {
      const city = getCityBySlug(subSegments[0]);
      if (city) {
        const targetSlug = city.localeSlugs[targetCode as Locale] || city.localeSlugs.en;
        return targetCode === "en"
          ? `/${targetSlug}`
          : `/${targetCode}/${targetSlug}`;
      }
    }

    return targetCode === "en" ? "/" : `/${targetCode}`;
  };

  const currentLang = languages.find((l) => l.code === locale) || languages[0];

  const navLinks = {
    en: [
      { href: "/#services", label: "Services" },
      { href: "/online-prescription-spain", label: "Prescriptions" },
      { href: "/#areas", label: "Areas" },
      { href: "/blog", label: "Blog" },
      { href: "/colaboradores", label: "Partners" },
      { href: "/#contact", label: "Contact" },
    ],
    es: [
      { href: "/es#services", label: "Servicios" },
      { href: "/es/receta-medica-online-espana-qr", label: "Recetas" },
      { href: "/es#areas", label: "Zonas" },
      { href: "/es/blog", label: "Blog" },
      { href: "/colaboradores", label: "Colaboradores" },
      { href: "/es#contact", label: "Contacto" },
    ],
    de: [
      { href: "/de#services", label: "Leistungen" },
      { href: "/de/rezept-spanien-online-qr", label: "Rezepte" },
      { href: "/de#areas", label: "Gebiete" },
      { href: "/de/blog", label: "Blog" },
      { href: "/colaboradores", label: "Partner" },
      { href: "/de#contact", label: "Kontakt" },
    ],
    fr: [
      { href: "/fr#services", label: "Services" },
      { href: "/fr/ordonnance-espagne-en-ligne-qr", label: "Ordonnances" },
      { href: "/fr#areas", label: "Zones" },
      { href: "/fr/blog", label: "Blog" },
      { href: "/colaboradores", label: "Partenaires" },
      { href: "/fr#contact", label: "Contact" },
    ],
    fi: [
      { href: "/fi#services", label: "Palvelut" },
      { href: "/fi/resepti-espanja-online-qr", label: "Reseptit" },
      { href: "/fi#areas", label: "Alueet" },
      { href: "/fi/blog", label: "Blogi" },
      { href: "/colaboradores", label: "Yhteistyö" },
      { href: "/fi#contact", label: "Yhteystiedot" },
    ],
    ar: [
      { href: "/ar#services", label: "الخدمات" },
      { href: "/ar/wasfa-tibbiya-isbania-qr", label: "وصفة طبية" },
      { href: "/ar#areas", label: "المناطق" },
      { href: "/ar/blog", label: "المدونة" },
      { href: "/colaboradores", label: "الشركاء" },
      { href: "/ar#contact", label: "اتصل بنا" },
    ],
    no: [
      { href: "/no#services", label: "Tjenester" },
      { href: "/no/resept-spania-online-qr", label: "Resept" },
      { href: "/no#areas", label: "Områder" },
      { href: "/no/blog", label: "Blogg" },
      { href: "/colaboradores", label: "Partnere" },
      { href: "/no#contact", label: "Kontakt" },
    ],
    da: [
      { href: "/da#services", label: "Ydelser" },
      { href: "/da/recept-spanien-online-qr", label: "Recept" },
      { href: "/da#areas", label: "Områder" },
      { href: "/da/blog", label: "Blog" },
      { href: "/colaboradores", label: "Partnere" },
      { href: "/da#contact", label: "Kontakt" },
    ],
    sv: [
      { href: "/sv#services", label: "Tjänster" },
      { href: "/sv/recept-spanien-online-qr", label: "Recept" },
      { href: "/sv#areas", label: "Områden" },
      { href: "/sv/blog", label: "Blogg" },
      { href: "/colaboradores", label: "Partners" },
      { href: "/sv#contact", label: "Kontakt" },
    ],
    ru: [
      { href: "/ru#services", label: "Услуги" },
      { href: "/ru/recept-ispaniya-online-qr", label: "Рецепты" },
      { href: "/ru#areas", label: "Зоны" },
      { href: "/ru/blog", label: "Блог" },
      { href: "/colaboradores", label: "Партнерам" },
      { href: "/ru#contact", label: "Контакты" },
    ],
    nl: [
      { href: "/nl#services", label: "Diensten" },
      { href: "/nl/recept-spanje-online-qr", label: "Recepten" },
      { href: "/nl#areas", label: "Gebieden" },
      { href: "/nl/blog", label: "Blog" },
      { href: "/colaboradores", label: "Partners" },
      { href: "/nl#contact", label: "Contact" },
    ],
  };

  const localePaths: Record<string, string> = {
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

  const btnTranslations: Record<string, { call: string; whatsapp: string }> = {
    en: { call: "Call Now", whatsapp: "WhatsApp" },
    es: { call: "Llamar", whatsapp: "WhatsApp" },
    de: { call: "Anrufen", whatsapp: "WhatsApp" },
    fr: { call: "Appeler", whatsapp: "WhatsApp" },
    fi: { call: "Soita Nyt", whatsapp: "WhatsApp" },
    ar: { call: "اتصل الان", whatsapp: "واتساب" },
    no: { call: "Ring nå", whatsapp: "WhatsApp" },
    da: { call: "Ring nu", whatsapp: "WhatsApp" },
    sv: { call: "Ring nu", whatsapp: "WhatsApp" },
    ru: { call: "Позвонить", whatsapp: "WhatsApp" },
    nl: { call: "Bel Nu", whatsapp: "WhatsApp" },
  };

  const links = navLinks[locale as keyof typeof navLinks] || navLinks.en;
  const t = btnTranslations[locale as keyof typeof btnTranslations] || btnTranslations.en;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm flex flex-col">
      <div className="max-w-[1650px] 2xl:max-w-[1750px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 w-full border-b border-slate-100 lg:border-none">
        <div className="flex items-center justify-between h-20 lg:h-28">
          {/* Logo */}
          <Link
            href={localePaths[locale] || "/"}
            dir="ltr"
            className="flex items-center gap-2.5 sm:gap-3 group flex-shrink-0"
            aria-label="Urgent Care 24H - Home"
          >
            <Image
              src="/mi_logo.webp"
              alt="Urgent Care 24H logo"
              width={200}
              height={80}
              priority
              className="h-10 sm:h-12 lg:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105 flex-shrink-0"
            />
            <div className="flex items-center gap-2.5 sm:gap-3.5 flex-shrink-0">
              <div className="flex flex-col justify-center flex-shrink-0">
                <div className="flex items-center gap-1.5 sm:gap-2 leading-none whitespace-nowrap">
                  <span className="text-base sm:text-xl lg:text-2xl font-800 text-slate-900 tracking-tight uppercase whitespace-nowrap">
                    Urgent Care
                  </span>
                  <span className="bg-[#0A6EBD] text-white text-xs sm:text-sm font-800 px-1.5 sm:px-2 py-0.5 rounded-md tracking-normal inline-flex items-center justify-center shadow-xs whitespace-nowrap">
                    24H
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] lg:text-xs text-[#0A6EBD] font-600 uppercase tracking-wider sm:tracking-[0.18em] mt-0.5 sm:mt-1 whitespace-nowrap">
                  Home Doctor Service
                </p>
              </div>

              {/* Interdocs Medical en el hueco blanco a la derecha (tablet/desktop) */}
              <div className="hidden sm:flex flex-col justify-center pl-3 sm:pl-3.5 border-l-2 border-slate-200/90 leading-tight flex-shrink-0">
                <span className="text-[10px] sm:text-[11px] uppercase font-700 tracking-widest text-slate-400 mb-0.5">
                  by
                </span>
                <span className="text-sm sm:text-[15px] lg:text-base font-700 text-slate-700 tracking-tight whitespace-nowrap">
                  Interdocs<span className="text-[#0A6EBD]"> Medical</span>
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav with guaranteed minimum gap */}
          <nav
            className="hidden lg:flex items-center justify-center gap-4 xl:gap-6 2xl:gap-8 mx-auto flex-shrink-0"
            aria-label="Main navigation"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-[15px] xl:text-[16px] 2xl:text-[17px] font-600 text-slate-700 hover:text-[#0A6EBD] transition-colors duration-200 after:absolute after:bottom-[-4px] after:left-0 after:h-[2.5px] after:w-0 after:bg-[#0A6EBD] after:rounded-full after:transition-all after:duration-300 hover:after:w-full whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 flex-shrink-0">
            {/* Language Switcher */}
            <div className="relative">
              <button
                id="lang-switcher-btn"
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 border border-slate-200 transition-colors duration-200"
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                aria-label="Select language"
              >
                <span aria-hidden="true" className="w-5 h-5 rounded-full overflow-hidden border border-slate-200 flex-shrink-0 flex items-center justify-center">
                  <img
                    src={`https://flagcdn.com/${currentLang.flagCode}.svg`}
                    alt={currentLang.label}
                    className="w-full h-full object-cover scale-110"
                  />
                </span>
                <span className="font-500">{currentLang.label}</span>
                <svg
                  className={`w-4 h-4 transition-transform ${langOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {langOpen && (
                <div
                  className="fixed inset-0 z-40 bg-black/10 backdrop-blur-[1px]"
                  onClick={() => setLangOpen(false)}
                />
              )}
              <div
                role="listbox"
                aria-label="Languages"
                className={`absolute right-0 mt-2 w-44 bg-white border border-slate-100 rounded-xl shadow-lg overflow-hidden z-50 py-1 ${
                  langOpen ? "block" : "hidden"
                }`}
              >
                {languages.map((lang) => (
                  <Link
                    key={lang.code}
                    href={getAlternateUrl(lang.code)}
                    role="option"
                    aria-selected={lang.code === locale}
                    onClick={() => setLangOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-200 ${lang.code === locale
                      ? "bg-[#e8f4fd] hover:bg-[#d6ebfa] text-[#0A6EBD] font-600"
                      : "text-slate-700 hover:bg-[#f0f7ff] hover:text-[#0A6EBD] font-500"
                      }`}
                  >
                    <span aria-hidden="true" className="w-5 h-5 rounded-full overflow-hidden border border-slate-200 flex-shrink-0 flex items-center justify-center">
                      <img
                        src={`https://flagcdn.com/${lang.flagCode}.svg`}
                        alt={lang.label}
                        className="w-full h-full object-cover scale-110"
                      />
                    </span>
                    <span>{lang.label}</span>
                    {lang.code === locale && (
                      <span className="ms-auto text-[#0A6EBD] text-xs font-bold">✓</span>
                    )}
                  </Link>
                ))}
              </div>
            </div>

            <a
              href={PHONE_URL}
              id="header-call-btn"
              className="flex items-center gap-2 px-3 xl:px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs xl:text-sm font-700 hover:bg-slate-700 transition-colors duration-200 flex-shrink-0"
              aria-label={`${t.call} ${PHONE_NUMBER}`}
            >
              <svg
                className="w-4 h-4 text-sky-400 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span dir="ltr" className="hidden 2xl:inline">{PHONE_NUMBER}</span>
              <span className="2xl:hidden">{t.call}</span>
            </a>

            <button
              onClick={(e) => { e.preventDefault(); window.dispatchEvent(new Event('openTriage')); }}
              id="header-whatsapp-btn"
              className="flex items-center gap-1.5 xl:gap-2 px-3.5 xl:px-4 py-2.5 rounded-xl bg-[#25D366] text-white text-xs xl:text-sm font-700 hover:bg-[#1da851] transition-colors duration-200 flex-shrink-0 whitespace-nowrap shadow-xs"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              {t.whatsapp}
            </button>
          </div>

          {/* Mobile Right Controls: Language Dropdown + Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Mobile Language Dropdown */}
            <div className="relative">
              <button
                id="mobile-lang-switcher-btn"
                onClick={() => { setLangOpen(!langOpen); setMenuOpen(false); }}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 active:bg-slate-100 text-xs font-600 text-slate-700 transition-colors shadow-sm"
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                aria-label="Change language"
              >
                <span aria-hidden="true" className="w-4 h-4 rounded-full overflow-hidden border border-slate-200 flex-shrink-0 flex items-center justify-center">
                  <img
                    src={`https://flagcdn.com/${currentLang.flagCode}.svg`}
                    alt={currentLang.label}
                    className="w-full h-full object-cover scale-110"
                  />
                </span>
                <span className="uppercase text-[11px] font-800 text-slate-800">{currentLang.code}</span>
                <svg
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {langOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40 bg-black/15 backdrop-blur-[1px]"
                    onClick={() => setLangOpen(false)}
                  />
                  <div
                    role="listbox"
                    aria-label="Languages"
                    className="absolute right-0 mt-2 w-48 max-h-[70vh] overflow-y-auto bg-white border border-slate-100 rounded-2xl shadow-2xl z-50 py-1 divide-y divide-slate-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  >
                    {languages.map((lang) => (
                      <Link
                        key={lang.code}
                        href={getAlternateUrl(lang.code)}
                        role="option"
                        aria-selected={lang.code === locale}
                        onClick={() => setLangOpen(false)}
                        className={`flex items-center gap-2.5 px-3.5 py-2.5 text-xs transition-colors ${lang.code === locale
                          ? "bg-[#e8f4fd] text-[#0A6EBD] font-700"
                          : "text-slate-700 hover:bg-[#f0f7ff] hover:text-[#0A6EBD] font-500"
                          }`}
                      >
                        <span aria-hidden="true" className="w-4 h-4 rounded-full overflow-hidden border border-slate-200 flex-shrink-0 flex items-center justify-center">
                          <img
                            src={`https://flagcdn.com/${lang.flagCode}.svg`}
                            alt={lang.label}
                            className="w-full h-full object-cover scale-110"
                          />
                        </span>
                        <span>{lang.label}</span>
                        {lang.code === locale && (
                          <span className="ml-auto text-[#0A6EBD] text-xs font-bold">✓</span>
                        )}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => { setMenuOpen(!menuOpen); setLangOpen(false); }}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-50 border border-slate-200 transition-colors shadow-sm"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <nav
            className="lg:hidden border-t border-slate-100 py-4"
            aria-label="Mobile navigation"
          >
            {/* Endorsed brand banner in mobile drawer */}
            <div className="px-3.5 py-2.5 mb-3 mx-1 flex items-center justify-between bg-slate-50 border border-slate-200/80 rounded-xl">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] uppercase font-700 tracking-wider text-slate-400">by</span>
                <span className="text-xs font-700 text-slate-800">Interdocs<span className="text-[#0A6EBD]"> Medical</span></span>
              </div>
              <span className="text-[10px] font-700 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                24/7 Home & Hotel
              </span>
            </div>

            <ul className="space-y-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-3 text-sm font-500 text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-3 px-1">


              <a
                href={PHONE_URL}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-900 text-white text-sm font-700"
              >
                <svg className="w-4 h-4 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{t.call}: {PHONE_NUMBER}</span>
              </a>
              <button
                onClick={(e) => { e.preventDefault(); window.dispatchEvent(new Event('openTriage')); }}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#25D366] text-white text-sm font-600"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                {t.whatsapp}
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
