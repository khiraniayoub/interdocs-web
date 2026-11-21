import type { Locale } from "./content";

export interface PrescriptionFaq {
  q: string;
  a: string;
}

export interface PrescriptionPageData {
  slug: string;
  locale?: Locale;
  isHub?: boolean;
  locationName: string;
  regionLabel: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  badge: string;
  h1: string;
  heroSubtitle: string;
  localIntroTitle: string;
  localIntroParagraphs: string[];
  areasServed: string[];
  airportNote: string;
  pharmacyGuideTitle: string;
  pharmacyGuideText: string;
  faqs: PrescriptionFaq[];
}

export const PRESCRIPTION_HUB_SLUGS: Record<Locale, string> = {
  en: "online-prescription-spain",
  es: "receta-medica-online-espana-qr",
  de: "rezept-spanien-online-qr",
  fr: "ordonnance-espagne-en-ligne-qr",
  fi: "resepti-espanja-online-qr",
  ar: "wasfa-tibbiya-isbania-qr",
  no: "resept-spania-online-qr",
  da: "recept-spanien-online-qr",
  sv: "recept-spanien-online-qr",
  ru: "recept-ispaniya-online-qr",
  nl: "recept-spanje-online-qr",
};

export function getPrescriptionHubHref(locale: Locale): string {
  return locale === "en"
    ? `/${PRESCRIPTION_HUB_SLUGS.en}`
    : `/${locale}/${PRESCRIPTION_HUB_SLUGS[locale]}`;
}

export const PRESCRIPTION_PAGES: PrescriptionPageData[] = [
  {
    slug: "online-prescription-spain",
    isHub: true,
    locationName: "Spain",
    regionLabel: "Mainland Spain, Balearic & Canary Islands",
    metaTitle: "Online Prescription Spain (QR Code) | English Doctor via WhatsApp",
    metaDescription:
      "Need antibiotics, an inhaler, or lost medication in Spain? Start a fast WhatsApp intake and a licensed Spanish doctor contacts you to issue an Official Spanish QR Prescription valid at all 22,000+ pharmacies.",
    keywords: [
      "online prescription spain",
      "get a prescription in spain as a tourist",
      "online doctor prescription spain",
      "spanish electronic prescription qr",
      "buy antibiotics in spain tourist",
      "UK NHS prescription valid in spain",
      "forgot medication on holiday spain",
      "lost asthma inhaler spain",
      "UTI antibiotics spain pharmacy",
    ],
    badge: "🇪🇸 ALL SPAIN · OFFICIAL SPANISH E-PRESCRIPTION (QR CODE)",
    h1: "Online Doctor Consultation & Official Spanish Prescription Across Spain",
    heroSubtitle:
      "Need antibiotics for a UTI or ear infection, a replacement asthma inhaler, or continuity for lost or forgotten regular medication anywhere in Spain? Message our 24/7 WhatsApp desk and a licensed Spanish doctor will contact you directly to evaluate your case and send your Official Spanish Electronic Prescription (QR Code) accepted at all 22,000+ pharmacies nationwide.",
    localIntroTitle: "Why Tourists Across Spain Cannot Buy Prescription Medicines Over the Counter",
    localIntroParagraphs: [
      "Under strict Spanish and EU pharmaceutical regulations, licensed Spanish pharmacies (Farmacias) are legally prohibited from dispensing antibiotics, prescription asthma inhalers, antibiotic ear or eye drops, and chronic daily medications without a valid Spanish prescription. Pharmacists face severe fines for making exceptions — even if you show an empty medication box or an urgent medical need.",
      "In addition, following Brexit, UK NHS paper prescriptions and NHS App screenshots are not legally valid at Spanish pharmacies, nor are prescriptions issued in the United States, Canada, or Australia. Instead of losing half a day of your holiday queuing at a public Centro de Salud or hospital Urgencias, our English-speaking medical coordination connects you directly with a collegiate doctor in Spain via phone or WhatsApp.",
    ],
    areasServed: [
      "Tenerife",
      "Gran Canaria",
      "Lanzarote",
      "Benidorm & Costa Blanca",
      "Mallorca",
      "Ibiza",
      "Barcelona",
      "Madrid",
      "Marbella & Costa del Sol",
      "Alicante",
      "Valencia",
      "Seville",
    ],
    airportNote:
      "Luggage delayed or medication left behind on flights into Tenerife South (TFS), Palma de Mallorca (PMI), Alicante (ALC), Barcelona El Prat (BCN), Madrid Barajas (MAD), or Málaga (AGP)? Send a photo of your medication label or NHS App via WhatsApp for fast clinical review.",
    pharmacyGuideTitle: "How to Collect Your QR Prescription at Any Spanish Pharmacy (Farmacia)",
    pharmacyGuideText:
      "Every licensed pharmacy in Spain is marked by a glowing green cross (Cruz Verde). Once our licensed doctor sends your Official Spanish Electronic Prescription (e-receta privada QR code) to your phone, simply walk into any pharmacy — including 24-hour on-duty Farmacias de Guardia at night, on Sundays, or on bank holidays — show the QR code alongside your passport or photo ID, and the pharmacist will dispense your medication on the spot.",
    faqs: [
      {
        q: "Can I buy antibiotics or an asthma inhaler over the counter in Spain?",
        a: "No. Spanish law strictly classifies antibiotics (for UTIs, throat, sinus, dental, or ear infections) and asthma inhalers (such as Ventolin/Salbutamol) as prescription-only medicines. You must have a clinical evaluation by a licensed doctor in Spain to receive a valid Spanish QR prescription before a pharmacy can dispense them.",
      },
      {
        q: "Can I use my UK NHS prescription, NHS App, or US prescription in a Spanish pharmacy?",
        a: "No. Following Brexit, UK paper prescriptions and NHS App barcodes are not valid in Spanish pharmacies. Prescriptions from the US, Canada, Australia, and other non-EU countries are also rejected. However, showing our doctor a photo of your NHS App medication list or old packaging speeds up your Spanish teleconsultation.",
      },
      {
        q: "How does the WhatsApp consultation and prescription process work?",
        a: "First, you message our 24/7 coordination desk on WhatsApp with your location, symptoms, or medication details. We confirm availability and the transparent consultation fee upfront. Immediately afterward, a licensed Spanish doctor contacts you directly via phone or WhatsApp to perform your medical assessment and, when clinically indicated, sends your Official Spanish QR Prescription straight to your phone.",
      },
      {
        q: "Which medications cannot be prescribed through an online consultation in Spain?",
        a: "Under Spanish medical regulations and clinical safety standards, controlled substances and high-risk drugs — including strong opioid painkillers (tramadol, codeine, oxycodone), benzodiazepines (diazepam, lorazepam, alprazolam), sleeping pills (zolpidem), and ADHD stimulants — cannot be prescribed via remote consultation.",
      },
      {
        q: "Does this online consultation include a medical report?",
        a: "No. This express teleconsultation service is specifically focused on rapid clinical assessment and issuing your Official Spanish Electronic Prescription (QR code) so you can collect your medication immediately at any pharmacy in Spain.",
      },
    ],
  },
  {
    slug: "online-prescription-tenerife",
    locationName: "Tenerife",
    regionLabel: "Canary Islands · Tenerife South & North",
    metaTitle: "Online Prescription Tenerife (QR Code) | English Doctor via WhatsApp",
    metaDescription:
      "Need antibiotics, ear drops, an inhaler, or forgotten medication in Tenerife? Fast WhatsApp medical coordination with a licensed Spanish doctor. Official QR prescription valid at all pharmacies in Costa Adeje, Playa de las Américas & Los Cristianos.",
    keywords: [
      "online prescription tenerife",
      "get antibiotics tenerife tourist",
      "doctor prescription tenerife",
      "lost medication costa adeje",
      "pharmacy prescription playa de las americas",
      "UK prescription tenerife pharmacy",
      "UTI antibiotics tenerife",
      "forgot inhaler tenerife",
    ],
    badge: "🇮🇨 TENERIFE · OFFICIAL SPANISH QR PRESCRIPTION VIA WHATSAPP",
    h1: "Online Doctor Consultation & Spanish Prescription in Tenerife",
    heroSubtitle:
      "Staying in Costa Adeje, Playa de las Américas, Los Cristianos, or Puerto de la Cruz and need antibiotics, swimmer's ear drops, an asthma inhaler, or replacement regular medication? Message our 24/7 WhatsApp desk and a licensed Spanish doctor will contact you directly to evaluate your case and send an Official Spanish QR Prescription accepted at every pharmacy in Tenerife.",
    localIntroTitle: "Fast Prescription Access for Tourists in Tenerife Without Waiting in Clinics",
    localIntroParagraphs: [
      "Tenerife welcomes millions of British, Irish, and international winter-sun travellers every year, and pharmacies across Costa Adeje, Los Cristianos, and Playa de las Américas strictly enforce Spanish prescription laws. Pharmacists cannot legally sell oral antibiotics for UTIs or chest infections, antibiotic ear drops for pool-related swimmer's ear, or prescription Ventolin inhalers over the counter — and UK NHS or non-EU prescriptions are not accepted.",
      "Instead of spending hours travelling to a busy Centro de Salud or paying for an unnecessary walk-in clinic wait, our coordination team takes your request on WhatsApp and connects you directly with a registered Spanish physician. Following clinical evaluation, your official Spanish e-receta QR code is sent straight to your smartphone.",
    ],
    areasServed: [
      "Costa Adeje",
      "Playa de las Américas",
      "Los Cristianos",
      "Golf del Sur",
      "Los Gigantes",
      "Puerto de la Cruz",
      "Santa Cruz de Tenerife",
      "El Médano",
      "La Caleta",
      "Callao Salvaje",
    ],
    airportNote:
      "Flying into Tenerife South Airport (TFS) or Tenerife North (TFN) and realised your daily medication or asthma inhaler was left at home or delayed with your suitcase? Send a photo of your NHS App or medication box on WhatsApp for rapid doctor review.",
    pharmacyGuideTitle: "Collecting Your Prescription at Tenerife Pharmacies & 24h Farmacias de Guardia",
    pharmacyGuideText:
      "Tenerife has well-stocked pharmacies (green cross sign) throughout every resort area, plus 24-hour rotating Farmacias de Guardia in Adeje, Arona (Los Cristianos / Las Américas), and Puerto de la Cruz. Show the official QR code on your phone together with your passport and collect your medication immediately.",
    faqs: [
      {
        q: "Can I buy antibiotics over the counter at a pharmacy in Tenerife?",
        a: "No. Even in major tourist resorts like Playa de las Américas, Costa Adeje, and Los Cristianos, Tenerife pharmacies strictly require an official Spanish doctor's prescription for all antibiotics, including UTI treatments (fosfomycin/nitrofurantoin), amoxicillin, and antibiotic ear drops.",
      },
      {
        q: "Are UK NHS prescriptions or the NHS App accepted in Tenerife pharmacies?",
        a: "No. Since Brexit, UK paper prescriptions and NHS App barcodes cannot be used to dispense medication in Tenerife. Our licensed Spanish doctor can review your NHS App medication screen during your consultation and issue an Official Spanish QR Prescription.",
      },
      {
        q: "How fast can I get a prescription in Tenerife via WhatsApp?",
        a: "Once you message our WhatsApp coordination desk and confirm your booking, our licensed doctor contacts you directly (typically within 15–30 minutes) to evaluate your symptoms or regular medication and send the official QR prescription straight to your phone.",
      },
      {
        q: "Can I collect the QR prescription at night or on Sunday in Tenerife?",
        a: "Yes. Official Spanish electronic prescriptions (QR codes) are accepted at all regular pharmacies and at 24-hour on-duty Farmacias de Guardia across Tenerife South and North. Simply bring your phone and passport.",
      },
      {
        q: "What if I need strong painkillers or sleeping pills in Tenerife?",
        a: "Under Spanish regulations, controlled substances (strong opioids, benzodiazepines, sleeping pills, and ADHD stimulants) cannot be prescribed remotely. For urgent emergencies or controlled medications, visit a local hospital Urgencias or call 112.",
      },
    ],
  },
  {
    slug: "online-prescription-gran-canaria",
    locationName: "Gran Canaria",
    regionLabel: "Canary Islands · Maspalomas, Playa del Inglés & Las Palmas",
    metaTitle: "Online Prescription Gran Canaria (QR Code) | English Doctor via WhatsApp",
    metaDescription:
      "Get an Official Spanish QR Prescription in Gran Canaria without leaving your hotel. Fast WhatsApp intake and direct doctor consultation for antibiotics, inhalers & forgotten medication in Maspalomas, Playa del Inglés & Puerto Rico.",
    keywords: [
      "online prescription gran canaria",
      "get antibiotics gran canaria tourist",
      "prescription maspalomas pharmacy",
      "lost medication playa del ingles",
      "doctor prescription puerto rico gran canaria",
      "UK prescription gran canaria",
    ],
    badge: "🇮🇨 GRAN CANARIA · OFFICIAL SPANISH QR PRESCRIPTION VIA WHATSAPP",
    h1: "Online Doctor Consultation & Spanish Prescription in Gran Canaria",
    heroSubtitle:
      "Holidaying in Maspalomas, Playa del Inglés, Meloneras, Puerto Rico, or Las Palmas and need an urgent prescription? Message our WhatsApp coordination desk and a licensed Spanish doctor will contact you directly for clinical evaluation and issue an Official Spanish Electronic Prescription (QR Code) accepted at every pharmacy in Gran Canaria.",
    localIntroTitle: "Skip Resort Clinic Queues in Maspalomas, Playa del Inglés & Puerto Rico",
    localIntroParagraphs: [
      "Whether you are dealing with a sudden urinary tract infection (UTI), painful swimmer's ear from hotel pools, or ran out of essential daily pills in southern Gran Canaria, local farmacias cannot legally hand out prescription medication without an official Spanish doctor's script — and UK NHS or Scandinavian digital prescriptions are routinely refused.",
      "With our WhatsApp medical coordination, you stay comfortably at your hotel or apartment. We take your details immediately, confirm the fee upfront, and a licensed Spanish doctor contacts you directly in English to review your case and send your official QR prescription straight to your phone.",
    ],
    areasServed: [
      "Maspalomas",
      "Playa del Inglés",
      "Meloneras",
      "Puerto Rico",
      "Puerto de Mogán",
      "San Agustín",
      "Arguineguín",
      "Las Palmas de Gran Canaria",
      "Amadores",
    ],
    airportNote:
      "Missing medication after arriving at Gran Canaria Airport (LPA)? Keep a screenshot of your NHS App or home prescription ready to share via WhatsApp so our doctor can review your continuity treatment quickly.",
    pharmacyGuideTitle: "Using Your QR Prescription at Pharmacies Across Gran Canaria",
    pharmacyGuideText:
      "Every licensed farmacia across Maspalomas, Playa del Inglés, Puerto Rico, and Las Palmas — including 24-hour Farmacias de Guardia — scans Spain's official private e-prescription QR system. Just show the QR code on your smartphone along with your passport.",
    faqs: [
      {
        q: "Can I get UTI or ear infection antibiotics at a pharmacy in Playa del Inglés without a prescription?",
        a: "No. Spanish pharmacy regulations in Gran Canaria strictly prohibit dispensing oral antibiotics or antibiotic ear drops without a valid Spanish prescription following medical evaluation.",
      },
      {
        q: "Does my UK NHS prescription work in Gran Canaria?",
        a: "No. UK prescriptions are not accepted in Gran Canaria pharmacies after Brexit. Our Spanish-registered doctor can review your NHS App record during a quick consultation and issue a local Spanish QR prescription.",
      },
      {
        q: "How does the online doctor consultation work in Gran Canaria?",
        a: "Message our WhatsApp desk with your location and symptoms or medication photo. We confirm availability and the transparent fee upfront, then our licensed doctor contacts you directly to evaluate your case and send your QR prescription.",
      },
      {
        q: "Is the QR prescription accepted in Puerto Rico, Meloneras, and Las Palmas?",
        a: "Yes. Your official Spanish electronic prescription is valid at every licensed pharmacy across the entire island of Gran Canaria, including 24-hour on-duty pharmacies.",
      },
      {
        q: "Can the doctor prescribe controlled sleeping tablets or strong opioids online?",
        a: "No. Controlled substances (opioids, benzodiazepines, sleeping pills, and ADHD stimulants) cannot be prescribed remotely under Spanish regulations.",
      },
    ],
  },
  {
    slug: "online-prescription-lanzarote",
    locationName: "Lanzarote",
    regionLabel: "Canary Islands · Puerto del Carmen, Playa Blanca & Costa Teguise",
    metaTitle: "Online Prescription Lanzarote (QR Code) | English Doctor via WhatsApp",
    metaDescription:
      "Need antibiotics, an asthma inhaler, or lost medication in Lanzarote? Quick WhatsApp intake and direct consultation with a licensed Spanish doctor. Official QR prescription valid across Puerto del Carmen, Playa Blanca & Costa Teguise.",
    keywords: [
      "online prescription lanzarote",
      "get antibiotics lanzarote tourist",
      "lost medication puerto del carmen",
      "pharmacy prescription playa blanca",
      "doctor prescription costa teguise",
      "UK prescription lanzarote",
    ],
    badge: "🇮🇨 LANZAROTE · OFFICIAL SPANISH QR PRESCRIPTION VIA WHATSAPP",
    h1: "Online Doctor Consultation & Spanish Prescription in Lanzarote",
    heroSubtitle:
      "Staying in Puerto del Carmen, Playa Blanca, or Costa Teguise and need an urgent prescription for antibiotics, ear drops, an inhaler, or forgotten daily medication? Message our 24/7 WhatsApp desk and a licensed Spanish doctor will contact you directly to send your Official Spanish QR Prescription valid at every pharmacy in Lanzarote.",
    localIntroTitle: "Quick Medical Prescriptions for Tourists Staying Anywhere in Lanzarote",
    localIntroParagraphs: [
      "Lanzarote is one of Europe's busiest year-round destinations for British and Irish travellers. If you wake up with cystitis, an ear or throat infection, or discover you left your regular blood pressure pills or asthma puffer behind, pharmacies in Puerto del Carmen, Playa Blanca, and Costa Teguise cannot legally dispense them without a Spanish prescription.",
      "Our fast WhatsApp coordination eliminates the stress of searching for an open clinic or waiting hours in Arrecife. Our coordinator takes your details immediately, confirms the fee upfront, and our licensed Spanish doctor calls or messages you directly to complete the clinical evaluation and issue your official QR prescription.",
    ],
    areasServed: [
      "Puerto del Carmen",
      "Playa Blanca",
      "Costa Teguise",
      "Arrecife",
      "Matagorda",
      "Puerto Calero",
      "Yaiza",
      "Tías",
    ],
    airportNote:
      "Did your luggage get delayed at César Manrique-Lanzarote Airport (ACE) or did you forget essential pills before boarding? Share a photo of your medication label or NHS App on WhatsApp for fast clinical review.",
    pharmacyGuideTitle: "Collecting Your Medication in Puerto del Carmen, Playa Blanca & Costa Teguise",
    pharmacyGuideText:
      "Once the doctor sends your Official Spanish Electronic Prescription (QR code) to your phone, head to any green-cross Farmacia in Lanzarote — including 24-hour rotating Farmacias de Guardia in Tías, Yaiza, and Arrecife — with your passport to pick up your medication.",
    faqs: [
      {
        q: "Can I buy antibiotics without a prescription in Puerto del Carmen or Playa Blanca?",
        a: "No. All pharmacies in Lanzarote follow Spanish national law, which strictly requires an official Spanish doctor's prescription for antibiotics, prescription ear/eye drops, and asthma inhalers.",
      },
      {
        q: "Are UK or Irish prescriptions accepted at Lanzarote pharmacies?",
        a: "UK prescriptions are not accepted after Brexit, and foreign digital scripts frequently cause delays or rejections. Getting a local Spanish electronic QR prescription via our licensed doctor ensures immediate dispensing at any Lanzarote pharmacy.",
      },
      {
        q: "How will I receive my prescription in Lanzarote?",
        a: "After our coordinator takes your WhatsApp intake and confirms the fee, our licensed Spanish doctor contacts you directly for your clinical evaluation and sends the official QR prescription straight to your phone.",
      },
      {
        q: "Can I use the QR code at a 24-hour pharmacy in Lanzarote?",
        a: "Yes. It is accepted at every regular pharmacy and 24-hour Farmacia de Guardia across Lanzarote. Remember to bring your passport or photo ID.",
      },
      {
        q: "Are controlled drugs available via online consultation?",
        a: "No. Strong opioids, benzodiazepines, sleeping pills, and ADHD stimulants cannot be prescribed remotely under Spanish regulations.",
      },
    ],
  },
  {
    slug: "online-prescription-benidorm",
    locationName: "Benidorm",
    regionLabel: "Costa Blanca · Benidorm, Alicante, Altea & Calpe",
    metaTitle: "Online Prescription Benidorm (QR Code) | English Doctor via WhatsApp",
    metaDescription:
      "Need antibiotics, an inhaler, or lost UK medication in Benidorm? Start a fast WhatsApp intake and a licensed Spanish doctor contacts you to issue an Official Spanish QR Prescription valid at all pharmacies in Levante, Poniente & Rincón de Loix.",
    keywords: [
      "online prescription benidorm",
      "get antibiotics benidorm tourist",
      "UK prescription benidorm pharmacy",
      "lost medication benidorm",
      "forgot inhaler benidorm",
      "UTI antibiotics benidorm",
      "online doctor prescription alicante",
    ],
    badge: "🇪🇸 BENIDORM & COSTA BLANCA · OFFICIAL SPANISH QR PRESCRIPTION",
    h1: "Online Doctor Consultation & Spanish Prescription in Benidorm",
    heroSubtitle:
      "Staying near Levante Beach, Poniente, Rincón de Loix, Old Town Benidorm, Altea, or Calpe and need an urgent prescription? Message our 24/7 WhatsApp desk and a licensed Spanish doctor will contact you directly to evaluate your case and send an Official Spanish Electronic Prescription (QR Code) accepted at every pharmacy in Benidorm and Alicante.",
    localIntroTitle: "Why UK & European Tourists in Benidorm Use Express Online Prescriptions",
    localIntroParagraphs: [
      "Benidorm is Spain's number-one destination for British, Irish, and Dutch holidaymakers all year round. One of the most common holiday surprises is discovering at a farmacia in Levante or Rincón de Loix that UK NHS paper prescriptions and NHS App screenshots are no longer valid in Spain, and that pharmacists cannot legally sell antibiotics or asthma puffers over the counter.",
      "Rather than sitting in a crowded waiting room at a public health centre or private walk-in clinic, our WhatsApp coordination desk takes your request in minutes, confirms the fee upfront, and connects you directly with a licensed Spanish doctor who evaluates your symptoms or regular treatment and sends your official QR prescription straight to your phone.",
    ],
    areasServed: [
      "Levante Beach",
      "Poniente Beach",
      "Rincón de Loix",
      "Benidorm Old Town",
      "La Cala de Finestrat",
      "Albir & Alfaz del Pi",
      "Altea",
      "Calpe",
      "Torrevieja",
      "Alicante City",
    ],
    airportNote:
      "Lost your suitcase or forgot daily pills on your flight into Alicante-Elche Airport (ALC)? Send a clear photo of your empty box or NHS App medication screen on WhatsApp so our doctor can review your replacement prescription quickly.",
    pharmacyGuideTitle: "Using Your Official QR Prescription in Benidorm Pharmacies (24h Coverage)",
    pharmacyGuideText:
      "Benidorm has numerous pharmacies along Avenida del Mediterráneo, Levante, Poniente, and the Old Town, plus 24-hour Farmacias de Guardia every single night. Simply present the official QR code on your smartphone with your passport to collect your medication immediately.",
    faqs: [
      {
        q: "Can I use my UK NHS prescription or NHS App in a Benidorm pharmacy?",
        a: "No. Following Brexit, UK NHS prescriptions and NHS App screens are not legally valid at Benidorm pharmacies. Our Spanish-licensed doctor can review your NHS App details during a quick consultation and issue an Official Spanish QR Prescription.",
      },
      {
        q: "Can I buy antibiotics over the counter in Benidorm?",
        a: "No. Spanish authorities strictly enforce prescription rules in Benidorm and across the Costa Blanca. Antibiotics for UTIs, chest, throat, dental, or ear infections require a doctor's clinical evaluation and an official Spanish prescription.",
      },
      {
        q: "How quickly does the doctor contact me after I message on WhatsApp?",
        a: "Our 24/7 WhatsApp coordination desk takes your details and confirms availability and the fee upfront. A licensed Spanish doctor then contacts you directly (typically within 15–30 minutes) to complete your assessment and send the QR prescription.",
      },
      {
        q: "Is the QR prescription accepted in Altea, Calpe, Albir, and Alicante too?",
        a: "Yes. Your official Spanish electronic prescription is valid at all 22,000+ licensed pharmacies across the Costa Blanca and all of Spain.",
      },
      {
        q: "Does this teleconsultation include controlled drugs or a medical report?",
        a: "No. Controlled substances (strong opioids, benzodiazepines, sleeping tablets, ADHD medications) cannot be prescribed remotely, and this express teleconsultation focuses specifically on clinical assessment and issuing your Official Spanish QR Prescription (no medical report).",
      },
    ],
  },
  {
    slug: "online-prescription-mallorca",
    locationName: "Mallorca",
    regionLabel: "Balearic Islands · Palma, Magaluf, Palmanova & Alcúdia",
    metaTitle: "Online Prescription Mallorca (QR Code) | English Doctor via WhatsApp",
    metaDescription:
      "Need antibiotics, swimmer's ear drops, an inhaler, or lost medication in Mallorca? Fast WhatsApp intake and direct Spanish doctor consultation. Official QR prescription valid at all pharmacies in Palma, Palmanova, Alcúdia & Cala Millor.",
    keywords: [
      "online prescription mallorca",
      "get antibiotics mallorca tourist",
      "prescription palma de mallorca pharmacy",
      "lost medication magaluf palmanova",
      "doctor prescription alcudia",
      "UK prescription mallorca",
    ],
    badge: "🇪🇸 MALLORCA · OFFICIAL SPANISH QR PRESCRIPTION VIA WHATSAPP",
    h1: "Online Doctor Consultation & Spanish Prescription in Mallorca",
    heroSubtitle:
      "Visiting Palma de Mallorca, Palmanova, Magaluf, Santa Ponsa, Alcúdia, Sóller, or Cala Millor and need an urgent prescription? Message our 24/7 WhatsApp desk and a licensed Spanish doctor will contact you directly to evaluate your case and send an Official Spanish QR Prescription valid at every pharmacy across Mallorca.",
    localIntroTitle: "Fast Prescription Replacement & Acute Care for Mallorca Holidaymakers",
    localIntroParagraphs: [
      "From family beach resorts in Alcúdia and Cala Millor to Palma, Santa Ponsa, and Palmanova, Mallorca pharmacies enforce strict Spanish prescription rules. Whether you need antibiotics for a sudden UTI or ear infection after swimming, or forgot your regular inhaler or daily tablets at home, a Spanish farmacia cannot dispense them without a local Spanish doctor's prescription.",
      "Skip crowded island clinics and language barriers. Our English-speaking WhatsApp coordination team takes your request immediately, confirms the fee upfront, and connects you directly with a registered Spanish doctor who evaluates your clinical needs and sends your official Spanish e-receta QR code straight to your phone.",
    ],
    areasServed: [
      "Palma de Mallorca",
      "Palmanova & Magaluf",
      "Santa Ponsa",
      "Port d'Alcúdia & Alcúdia",
      "Cala Millor",
      "Sóller & Port de Sóller",
      "Cala d'Or",
      "El Arenal & Playa de Palma",
      "Pollensa",
    ],
    airportNote:
      "Suitcase delayed at Palma de Mallorca Airport (PMI) or essential medication left behind before your flight? Send a photo of your NHS App or medication box via WhatsApp for prompt clinical evaluation.",
    pharmacyGuideTitle: "Collecting Your QR Prescription at Pharmacies Across Mallorca",
    pharmacyGuideText:
      "Look for the glowing green cross (Farmacia) in Palma or any coastal town in Mallorca. Every pharmacy — including 24-hour rotating Farmacias de Guardia across the Balearic Islands — accepts your official Spanish QR prescription alongside your passport.",
    faqs: [
      {
        q: "Can I buy antibiotics or ear drops without a prescription in Mallorca?",
        a: "No. Antibiotics and prescription antibiotic/steroid ear drops strictly require a Spanish medical prescription across Mallorca and all of Spain.",
      },
      {
        q: "Are UK or US prescriptions accepted in Palma de Mallorca pharmacies?",
        a: "No. UK NHS prescriptions (post-Brexit) and non-EU prescriptions (US, Canada, Australia) cannot be dispensed directly in Mallorca. Our licensed Spanish doctor can evaluate your regular treatment and issue a valid Spanish QR prescription.",
      },
      {
        q: "How does the online doctor consultation work while I am in Mallorca?",
        a: "Send a WhatsApp message to our coordination desk with your location and symptoms or medication details. Once availability and fee are confirmed upfront, a collegiate doctor in Spain contacts you directly to assess your case and send your QR prescription.",
      },
      {
        q: "Can I use the QR prescription in Alcúdia, Cala Millor, and Santa Ponsa?",
        a: "Yes. Your official electronic QR prescription is valid at every licensed pharmacy across Mallorca, Menorca, Ibiza, and mainland Spain.",
      },
      {
        q: "Which medicines cannot be prescribed online in Mallorca?",
        a: "Controlled medications (strong opioids, benzodiazepines, sleeping tablets, and ADHD stimulants) cannot be prescribed remotely under Spanish law.",
      },
    ],
  },
  {
    slug: "online-prescription-ibiza",
    locationName: "Ibiza",
    regionLabel: "Balearic Islands · Ibiza Town, Playa d'en Bossa & San Antonio",
    metaTitle: "Online Prescription Ibiza (QR Code) | English Doctor via WhatsApp",
    metaDescription:
      "Need antibiotics, an inhaler, or lost medication in Ibiza? Quick WhatsApp intake and direct Spanish doctor consultation. Official Spanish QR prescription accepted at all pharmacies in Playa d'en Bossa, San Antonio & Ibiza Town.",
    keywords: [
      "online prescription ibiza",
      "get antibiotics ibiza tourist",
      "lost medication ibiza pharmacy",
      "UTI antibiotics ibiza",
      "doctor prescription san antonio ibiza",
      "UK prescription ibiza",
    ],
    badge: "🇪🇸 IBIZA · OFFICIAL SPANISH QR PRESCRIPTION VIA WHATSAPP",
    h1: "Online Doctor Consultation & Spanish Prescription in Ibiza",
    heroSubtitle:
      "Staying in Ibiza Town, Playa d'en Bossa, San Antonio, or Santa Eulalia and need an urgent prescription for an infection, lost inhaler, or forgotten regular medication? Message our 24/7 WhatsApp desk and a licensed Spanish doctor will contact you directly to send your Official Spanish QR Prescription valid at every pharmacy in Ibiza.",
    localIntroTitle: "Get a Legal Spanish Prescription in Ibiza Without Wasting Your Trip in a Clinic",
    localIntroParagraphs: [
      "During peak season in Ibiza, local health centres and private walk-in clinics in Ibiza Town and San Antonio frequently have long waiting times — and pharmacies across the island strictly refuse to sell antibiotics, prescription inhalers, or chronic medications without an official Spanish prescription.",
      "With our express WhatsApp coordination, you don't need to leave your hotel or villa. Send us your symptoms or a photo of your regular medication box / NHS App, confirm the fee upfront, and a licensed Spanish doctor contacts you directly to evaluate your case and send your official Spanish QR prescription straight to your phone.",
    ],
    areasServed: [
      "Ibiza Town (Eivissa)",
      "Playa d'en Bossa",
      "San Antonio (Sant Antoni)",
      "Santa Eulalia",
      "Talamanca",
      "Cala Tarida",
      "Portinatx",
      "Es Canar",
    ],
    airportNote:
      "Lost baggage or forgotten medication after landing at Ibiza Airport (IBZ)? Message us on WhatsApp with a photo of your medication label or NHS App so our doctor can quickly evaluate a replacement prescription.",
    pharmacyGuideTitle: "Picking Up Your Medication at Ibiza Pharmacies & 24h Farmacias de Guardia",
    pharmacyGuideText:
      "Once the doctor sends your official QR prescription to your phone, show it with your passport at any green-cross Farmacia in Ibiza Town, Playa d'en Bossa, San Antonio, or Santa Eulalia — including 24-hour rotating Farmacias de Guardia.",
    faqs: [
      {
        q: "Can I get antibiotics over the counter at a pharmacy in Ibiza?",
        a: "No. Spanish law prohibits Ibiza pharmacies from selling antibiotics without an official Spanish doctor's prescription following clinical evaluation.",
      },
      {
        q: "Will a pharmacy in Ibiza accept my UK NHS or US prescription?",
        a: "No. UK prescriptions (post-Brexit) and US/non-EU scripts are not valid in Ibiza pharmacies. Our licensed Spanish doctor can review your case and issue a valid Spanish QR prescription.",
      },
      {
        q: "How fast does the consultation take in Ibiza?",
        a: "Message our WhatsApp coordination desk for immediate intake and upfront fee confirmation. A licensed Spanish doctor then contacts you directly (typically within 15–30 minutes) to evaluate your case and send your QR prescription.",
      },
      {
        q: "Can I collect the prescription late at night in Ibiza?",
        a: "Yes. Your official Spanish QR prescription is accepted at all 24-hour on-duty Farmacias de Guardia in Ibiza. Just show the QR code on your phone and your passport.",
      },
      {
        q: "Can you prescribe controlled medications or sleeping pills online in Ibiza?",
        a: "No. Under Spanish medical regulations, controlled substances (strong opioids, benzodiazepines, sleeping pills, and ADHD stimulants) cannot be prescribed via remote consultation.",
      },
    ],
  },
  {
    slug: "online-prescription-barcelona",
    locationName: "Barcelona",
    regionLabel: "Catalonia · Eixample, Gothic Quarter, Barceloneta & Sitges",
    metaTitle: "Online Prescription Barcelona (QR Code) | English Doctor via WhatsApp",
    metaDescription:
      "Tourist in Barcelona needing antibiotics, an inhaler, or lost UK/US medication? Start a fast WhatsApp intake and a licensed Spanish doctor contacts you to issue an Official Spanish QR Prescription valid at all Barcelona pharmacies.",
    keywords: [
      "online prescription barcelona",
      "get prescription in barcelona as a tourist",
      "US prescription barcelona pharmacy",
      "UK prescription barcelona",
      "get antibiotics barcelona tourist",
      "lost medication barcelona",
      "online doctor barcelona english",
    ],
    badge: "🇪🇸 BARCELONA · OFFICIAL SPANISH QR PRESCRIPTION VIA WHATSAPP",
    h1: "Online Doctor Consultation & Spanish Prescription in Barcelona",
    heroSubtitle:
      "Visiting Barcelona from the UK, US, Canada, or anywhere abroad and need antibiotics, ear/eye drops, an asthma inhaler, or replacement for lost regular medication? Message our 24/7 WhatsApp desk and a licensed Spanish doctor will contact you directly to issue an Official Spanish Electronic Prescription (QR Code) accepted at every pharmacy in Barcelona.",
    localIntroTitle: "Fast Prescription Help for International Travellers in Barcelona (UK, US & Global)",
    localIntroParagraphs: [
      "Barcelona is one of the world's top year-round city break and cruise destinations, especially for visitors from the United States, United Kingdom, Canada, and Australia. Because non-EU prescriptions and post-Brexit UK NHS prescriptions are legally invalid in Catalonia, local pharmacies across Eixample, the Gothic Quarter, El Born, and Barceloneta will turn travellers away without an official Spanish doctor's prescription.",
      "Instead of losing a full afternoon of your trip in a hospital emergency room or hunting for an English-speaking walk-in clinic, our WhatsApp coordination desk takes your details immediately, confirms the fee upfront, and connects you directly with a licensed doctor in Spain who evaluates your case and sends your official QR prescription straight to your smartphone.",
    ],
    areasServed: [
      "Eixample",
      "Gothic Quarter (Barri Gòtic)",
      "El Born",
      "Barceloneta",
      "Gràcia",
      "Passeig de Gràcia",
      "Poblenou",
      "Sarrià-Sant Gervasi",
      "Port of Barcelona (Cruise Terminal)",
      "Sitges",
    ],
    airportNote:
      "Suitcase lost at Josep Tarradellas Barcelona-El Prat Airport (BCN) or about to board a Mediterranean cruise from the Port of Barcelona without your regular medication? Message us on WhatsApp with a photo of your prescription bottle or app for rapid doctor review.",
    pharmacyGuideTitle: "Using Your Official QR Prescription at 24-Hour Barcelona Pharmacies",
    pharmacyGuideText:
      "Barcelona has hundreds of licensed green-cross pharmacies (Farmàcia), including numerous 24-hour pharmacies in Eixample, Passeig de Gràcia, and Rambla Catalunya. Present your QR prescription on your phone along with your passport for immediate dispensing.",
    faqs: [
      {
        q: "Can I use a US, Canadian, or UK prescription at a pharmacy in Barcelona?",
        a: "No. Spanish law does not allow pharmacies in Barcelona to dispense prescription-only medications using US, Canadian, Australian, or post-Brexit UK NHS prescriptions. You need a local Spanish prescription, which our licensed doctor can issue digitally after a quick clinical consultation.",
      },
      {
        q: "Can tourists buy antibiotics over the counter in Barcelona?",
        a: "No. Antibiotics (for UTIs, sinus, dental, throat, or ear infections) strictly require a clinical evaluation and an official Spanish prescription across Barcelona and all of Catalonia.",
      },
      {
        q: "How quickly can I get an online prescription in Barcelona?",
        a: "Send a WhatsApp message to our 24/7 coordination desk with your location and symptoms or medication details. Once availability and fee are confirmed upfront, a licensed Spanish doctor contacts you directly (typically within 15–30 minutes) to assess your case and send the QR prescription.",
      },
      {
        q: "I am on a cruise stopping in Barcelona and lost my medication — can you help?",
        a: "Yes. As long as you have WhatsApp/phone access, our doctor can evaluate your regular treatment and send an Official Spanish QR Prescription to your phone so you can pick up your medication at a pharmacy near the port or city centre.",
      },
      {
        q: "Which medications cannot be prescribed remotely in Barcelona?",
        a: "Under Spanish regulations, controlled substances (strong opioid painkillers, benzodiazepines, sleeping pills, and ADHD stimulants like Adderall or Ritalin) cannot be prescribed via remote consultation.",
      },
    ],
  },
  {
    slug: "online-prescription-madrid",
    locationName: "Madrid",
    regionLabel: "Community of Madrid · Salamanca, Sol, Gran Vía & Retiro",
    metaTitle: "Online Prescription Madrid (QR Code) | English Doctor via WhatsApp",
    metaDescription:
      "Need an urgent Spanish prescription in Madrid for antibiotics, an inhaler, or lost US/UK medication? Fast WhatsApp intake and direct Spanish doctor consultation. Official QR prescription valid at all 24h Madrid pharmacies.",
    keywords: [
      "online prescription madrid",
      "get prescription in madrid as a tourist",
      "US prescription madrid pharmacy",
      "UK prescription madrid",
      "get antibiotics madrid tourist",
      "lost medication madrid",
      "english speaking online doctor madrid",
    ],
    badge: "🇪🇸 MADRID · OFFICIAL SPANISH QR PRESCRIPTION VIA WHATSAPP",
    h1: "Online Doctor Consultation & Spanish Prescription in Madrid",
    heroSubtitle:
      "In Madrid for leisure or business and need antibiotics, an asthma inhaler, or replacement for forgotten regular medication? Message our 24/7 WhatsApp desk and a licensed Spanish doctor will contact you directly in English to evaluate your case and send an Official Spanish Electronic Prescription (QR Code) accepted at every pharmacy in Madrid.",
    localIntroTitle: "Express Prescriptions for International Visitors & Business Travellers in Madrid",
    localIntroParagraphs: [
      "Madrid welcomes millions of travellers from the United States, United Kingdom, Latin America, and across Europe every year. If you develop a sudden UTI, throat or sinus infection, or discover your regular pills were left at home or lost in transit, pharmacies in Salamanca, Sol, Gran Vía, and Chamberí strictly require a local Spanish prescription — foreign scripts from the US, UK, or outside the EU are not accepted.",
      "Avoid wasting valuable business or holiday hours waiting in a public clinic. Message our 24/7 WhatsApp coordination desk, confirm the transparent fee upfront, and a registered Spanish physician contacts you directly to evaluate your case and send your official Spanish QR prescription straight to your phone.",
    ],
    areasServed: [
      "Salamanca",
      "Sol & Plaza Mayor",
      "Gran Vía",
      "Retiro",
      "Chamberí",
      "Malasaña & Chueca",
      "La Latina",
      "Atocha",
      "Chamartín / AZCA",
      "Barajas Airport Hotels",
    ],
    airportNote:
      "Lost your luggage at Adolfo Suárez Madrid-Barajas Airport (MAD) or forgot your daily tablets before an international flight? Share a photo of your prescription bottle, NHS App, or pharmacy record via WhatsApp for fast doctor evaluation.",
    pharmacyGuideTitle: "Collecting Your QR Prescription at 24-Hour Madrid Pharmacies",
    pharmacyGuideText:
      "Central Madrid has numerous 24-hour pharmacies (Farmacias 24 horas) across Salamanca, Gran Vía, Sol, Chamberí, and Atocha. Simply walk in with your passport and show the official Spanish QR prescription sent to your phone.",
    faqs: [
      {
        q: "Can I use a US or UK prescription at a pharmacy in Madrid?",
        a: "No. Pharmacies in Madrid cannot legally accept US, Canadian, Australian, or post-Brexit UK NHS prescriptions. Our licensed Spanish doctor can review your previous prescription details during a quick phone/WhatsApp consultation and issue an Official Spanish QR Prescription.",
      },
      {
        q: "Can I buy antibiotics without a prescription in Madrid?",
        a: "No. All oral antibiotics and prescription antibiotic drops strictly require a doctor's clinical assessment and an official Spanish prescription in Madrid.",
      },
      {
        q: "How does the WhatsApp doctor consultation work in Madrid?",
        a: "You message our 24/7 coordination team on WhatsApp with your symptoms or medication photo. We confirm availability and fee upfront, and a licensed Spanish doctor contacts you directly to evaluate your case and send your official QR prescription.",
      },
      {
        q: "Are there 24-hour pharmacies in Madrid that accept this QR code?",
        a: "Yes. Your official Spanish e-receta QR code is accepted at all licensed pharmacies across Madrid, including 24-hour pharmacies in Salamanca, Sol, Gran Vía, and near Barajas Airport.",
      },
      {
        q: "Can an online doctor in Madrid prescribe ADHD stimulants, sleeping pills, or strong opioids?",
        a: "No. Controlled substances (opioids, benzodiazepines, sleeping pills, and ADHD stimulants) cannot be prescribed remotely under Spanish regulations.",
      },
    ],
  },

  // ── 10 Localized All-Spain Master Prescription Hubs ──────────────────────
  {
    slug: "receta-medica-online-espana-qr",
    locale: "es",
    isHub: true,
    locationName: "España",
    regionLabel: "Península, Islas Baleares, Islas Canarias y Costa del Sol",
    metaTitle: "Receta Médica Online en España (Código QR) | Médico por WhatsApp 24/7",
    metaDescription:
      "¿Necesitas antibióticos, un inhalador o perdiste tu medicación de vacaciones en España? Teleconsulta médica rápida (90€) con médico colegiado y Receta Electrónica Oficial con código QR válida en las 22.000+ farmacias de España.",
    keywords: [
      "receta medica online espana",
      "receta electronica privada qr espana",
      "conseguir receta antibiotico espana",
      "medico online receta al instante espana",
      "olvide mi medicacion de vacaciones espana",
      "receta monurol infeccion orina online",
      "receta ventolin inhalador espana",
    ],
    badge: "🇪🇸 TODA ESPAÑA · RECETA ELECTRÓNICA OFICIAL (CÓDIGO QR)",
    h1: "Teleconsulta Médica Online y Receta Electrónica Oficial con Código QR en Toda España",
    heroSubtitle:
      "¿Necesitas antibióticos para una infección de orina u otitis, reponer un inhalador o continuar tu medicación habitual olvidada en cualquier punto de España? Escríbenos por WhatsApp 24/7 y un médico colegiado en España te contactará en minutos para valorar tu caso y enviarte tu Receta Electrónica Oficial con código QR aceptada en las más de 22.000 farmacias del país.",
    localIntroTitle: "Por Qué las Farmacias en España No Pueden Vender Antibióticos ni Medicación sin Receta Española",
    localIntroParagraphs: [
      "Según la normativa farmacéutica española, las farmacias tienen estrictamente prohibido dispensar antibióticos (como Monurol/Fosfomicina, Amoxicilina o Cetraxal), inhaladores para el asma (Ventolin/Salbutamol) o medicación crónica sin una receta médica oficial emitida por un médico colegiado en España.",
      "Además, las recetas emitidas fuera de la Unión Europea (Reino Unido tras el Brexit, EE. UU., Latinoamérica o Suiza) no son válidas en las farmacias españolas. En lugar de perder horas en la sala de espera de un hospital o centro de salud, nuestra coordinación médica 24/7 te conecta por teléfono o WhatsApp con un médico colegiado en España.",
    ],
    areasServed: [
      "Marbella y Costa del Sol",
      "Málaga",
      "Tenerife",
      "Gran Canaria",
      "Lanzarote",
      "Mallorca",
      "Ibiza",
      "Benidorm y Costa Blanca",
      "Madrid",
      "Barcelona",
      "Valencia",
      "Sevilla",
    ],
    airportNote:
      "¿Maleta extraviada o medicación olvidada al aterrizar en Málaga (AGP), Madrid-Barajas (MAD), Barcelona-El Prat (BCN), Palma de Mallorca (PMI), Tenerife Sur (TFS) o Gran Canaria (LPA)? Envía una foto de tu caja o informe médico por WhatsApp para una valoración rápida.",
    pharmacyGuideTitle: "Cómo Retirar tu Medicación con el Código QR en Cualquier Farmacia de España",
    pharmacyGuideText:
      "Todas las farmacias de España (incluidas las Farmacias de Guardia 24 horas en noches, domingos y festivos) están conectadas al sistema oficial de receta privada electrónica. Solo tienes que mostrar el código QR desde la pantalla de tu móvil junto con tu DNI o pasaporte para retirar tu medicación al instante.",
    faqs: [
      {
        q: "¿Puedo comprar antibióticos o un inhalador sin receta en una farmacia de España?",
        a: "No. En España todos los antibióticos orales, gotas antibióticas para oídos/ojos e inhaladores requieren valoración médica y una receta oficial española antes de su dispensación en farmacia.",
      },
      {
        q: "¿Cómo funciona la teleconsulta por WhatsApp y el envío de la receta QR?",
        a: "Nos escribes por WhatsApp indicando tu ubicación en España y tus síntomas o medicación. Te confirmamos disponibilidad y la tarifa cerrada (90€) de antemano. A continuación, el médico colegiado te contacta directamente para realizar la valoración clínica y enviarte la Receta Electrónica Oficial con código QR al móvil.",
      },
      {
        q: "¿Es válida la receta QR en Canarias, Baleares y cualquier farmacia de guardia 24h?",
        a: "Sí. El código QR de receta médica privada oficial tiene validez legal en las más de 22.000 farmacias de toda España: Península, Islas Baleares e Islas Canarias, las 24 horas del día.",
      },
      {
        q: "¿Qué medicamentos NO se pueden recetar mediante consulta online?",
        a: "Por normativa sanitaria y seguridad clínica, no se recetan a distancia psicotrópicos, estupefacientes, opioides fuertes (tramadol, codeína), benzodiacepinas (diazepam, lorazepam, alprazolam), somníferos (zolpidem) ni estimulantes para TDAH.",
      },
      {
        q: "¿Esta teleconsulta express incluye informe médico?",
        a: "No. Esta teleconsulta rápida está enfocada exclusivamente en la valoración clínica y la emisión inmediata de tu Receta Electrónica Oficial Española (código QR) para retirar tu medicación en farmacia.",
      },
    ],
  },
  {
    slug: "rezept-spanien-online-qr",
    locale: "de",
    isHub: true,
    locationName: "Spanien",
    regionLabel: "Festlandspanien, Mallorca, Kanarische Inseln & Costa del Sol",
    metaTitle: "Rezept in Spanien Online (QR-Code) | Deutscher & Englischer Arzt per WhatsApp",
    metaDescription:
      "Antibiotika, Asthmaspray oder vergessene Medikamente im Spanien-Urlaub benötigt? Schnelle Online-Arztkonsultation (90€) per WhatsApp und offizielles spanisches QR-Rezept für alle 22.000+ Apotheken (Farmacias).",
    keywords: [
      "rezept spanien online",
      "antibiotika spanien apotheke rezept",
      "arzt spanien online rezept qr",
      "medikamente vergessen urlaub spanien",
      "blasenentzündung antibiotika spanien",
      "rezept mallorca teneriffa gran canaria",
      "spanisches e-rezept qr code",
    ],
    badge: "🇪🇸 GANZ SPANIEN · OFFIZIELLES SPANISCHES E-REZEPT (QR-CODE)",
    h1: "Online-Arztkonsultation & Offizielles Spanisches QR-Rezept in Ganz Spanien",
    heroSubtitle:
      "Benötigen Sie im Spanien-Urlaub ein Antibiotikum bei Blasen- oder Ohrenentzündung, ein neues Asthmaspray oder Ersatz für vergessene Dauermedikamente? Schreiben Sie unserem 24/7-WhatsApp-Service: Ein in Spanien zugelassener Arzt kontaktiert Sie zeitnah zur medizinischen Abklärung und sendet Ihnen Ihr offizielles spanisches E-Rezept (QR-Code) für alle 22.000+ Apotheken in Spanien.",
    localIntroTitle: "Warum Spanische Apotheken (Farmacias) Keine Antibiotika Ohne Spanisches Rezept Abgeben",
    localIntroParagraphs: [
      "In Spanien unterliegen Antibiotika (z. B. bei Harnwegsinfekten, Badeotitis oder Mandelentzündung), verschreibungspflichtige Ohren-/Augentropfen, Asthmasprays (Ventolin/Salbutamol) sowie Blutdruck- und Schilddrüsenmedikamente einer strengen Rezeptpflicht. Spanische Apotheker dürfen diese Medikamente ohne gültiges Rezept nicht frei verkaufen – selbst dann nicht, wenn Sie eine leere Medikamentenpackung aus Deutschland, Österreich oder der Schweiz vorzeigen.",
      "Anstatt wertvolle Urlaubsstunden in überfüllten Wartezimmern zu verbringen, verbindet Sie unsere medizinische 24/7-Koordination direkt per Telefon oder WhatsApp mit einem in Spanien registrierten Arzt. Nach ärztlicher Prüfung erhalten Sie das offizielle spanische QR-Rezept direkt auf Ihr Smartphone.",
    ],
    areasServed: [
      "Mallorca & Balearen",
      "Gran Canaria",
      "Teneriffa",
      "Lanzarote & Fuerteventura",
      "Marbella & Costa del Sol",
      "Málaga & Fuengirola",
      "Benidorm & Costa Blanca",
      "Barcelona",
      "Madrid",
      "Ibiza",
      "Alicante",
      "Valencia",
    ],
    airportNote:
      "Koffer verspätet oder Medikamente am Flughafen Palma de Mallorca (PMI), Gran Canaria (LPA), Teneriffa Süd (TFS), Málaga (AGP) oder Barcelona (BCN) vergessen? Senden Sie einfach ein Foto Ihrer Medikamentenschachtel per WhatsApp.",
    pharmacyGuideTitle: "So Lösen Sie Ihr QR-Rezept in Jeder Spanischen Apotheke (Farmacia) Ein",
    pharmacyGuideText:
      "Jede Apotheke in Spanien (erkennbar am grünen Kreuz, inklusive der 24h-Notdienstapotheken / Farmacias de Guardia) akzeptiert das offizielle spanische Privat-E-Rezept. Zeigen Sie einfach den QR-Code auf Ihrem Handy zusammen mit Ihrem Personalausweis oder Reisepass vor.",
    faqs: [
      {
        q: "Kann ich in Spanien Antibiotika ohne Rezept in der Apotheke kaufen?",
        a: "Nein. Antibiotika (auch Monurol/Fosfomycin bei Blasenentzündung oder antibiotische Ohrentropfen) sowie Asthmasprays sind in Spanien streng verschreibungspflichtig und erfordern ein ärztliches Rezept.",
      },
      {
        q: "Wie läuft die Online-Konsultation per WhatsApp ab?",
        a: "Sie senden uns per WhatsApp Ihren Aufenthaltsort in Spanien sowie Ihre Symptome oder ein Foto Ihres Medikaments. Wir bestätigen Ihnen vorab transparent die Gebühr (90€). Anschließend kontaktiert Sie unser spanischer Arzt direkt zur Abklärung und stellt bei medizinischer Indikation das offizielle QR-Rezept aus.",
      },
      {
        q: "Gilt das QR-Rezept auch auf Mallorca, Gran Canaria, Teneriffa und an der Costa del Sol?",
        a: "Ja. Das offizielle spanische QR-Rezept ist landesweit in allen über 22.000 Apotheken auf dem spanischen Festland, den Balearen (Mallorca, Ibiza) und den Kanarischen Inseln gültig.",
      },
      {
        q: "Welche Medikamente werden online NICHT verschrieben?",
        a: "Gemäß den spanischen Gesundheitsvorschriften werden Betäubungsmittel, starke Opioide, Benzodiazepine (Beruhigungsmittel), starke Schlafmittel und ADHS-Stimulanzien grundsätzlich nicht per Fernbehandlung verschrieben.",
      },
      {
        q: "Ist bei der 90€-Online-Konsultation ein ausführlicher Arztbericht enthalten?",
        a: "Nein. Diese Express-Telekonsultation dient ausschließlich der schnellen ärztlichen Beurteilung und der Ausstellung Ihres offiziellen spanischen QR-Rezepts für die Apotheke.",
      },
    ],
  },
  {
    slug: "ordonnance-espagne-en-ligne-qr",
    locale: "fr",
    isHub: true,
    locationName: "Espagne",
    regionLabel: "Espagne Continentale, Costa del Sol, Baléares & Canaries",
    metaTitle: "Ordonnance en Espagne en Ligne (Code QR) | Médecin par WhatsApp 24/7",
    metaDescription:
      "Besoin d'antibiotiques, d'un inhalateur ou d'un médicament oublié en vacances en Espagne ? Téléconsultation médicale rapide (90€) et ordonnance électronique espagnole officielle (Code QR) valable dans les 22 000+ pharmacies.",
    keywords: [
      "ordonnance espagne en ligne",
      "avoir une ordonnance en espagne touriste",
      "antibiotique pharmacie espagne sans ordonnance",
      "medecin en ligne espagne ordonnance qr",
      "medicament oublie vacances espagne",
      "infection urinaire antibiotique espagne",
    ],
    badge: "🇪🇸 TOUTE L'ESPAGNE · ORDONNANCE ÉLECTRONIQUE OFFICIELLE (CODE QR)",
    h1: "Téléconsultation Médicale & Ordonnance Espagnole Officielle (Code QR) dans Toute l'Espagne",
    heroSubtitle:
      "Besoin d'un antibiotique pour une cystite ou une otite, d'un inhalateur pour l'asthme ou du renouvellement d'un traitement oublié pendant votre séjour en Espagne ? Contactez notre équipe WhatsApp 24h/24 : un médecin inscrit à l'Ordre en Espagne vous contacte rapidement pour évaluer votre situation et vous envoyer une ordonnance électronique espagnole (Code QR) acceptée dans toutes les pharmacies du pays.",
    localIntroTitle: "Pourquoi les Pharmacies Espagnoles Refusent de Délivrer des Antibiotiques sans Ordonnance",
    localIntroParagraphs: [
      "La législation espagnole interdit formellement aux pharmacies (Farmacias) de délivrer des antibiotiques (infections urinaires, otites, angines), des inhalateurs (Ventoline/Salbutamol) ou des traitements chroniques sans une ordonnance médicale valide, même en cas d'urgence pendant vos vacances.",
      "De plus, les ordonnances étrangères hors UE (Suisse, Royaume-Uni, Canada, États-Unis) ou les simples photos de boîtes ne suffisent pas en pharmacie. Plutôt que de perdre une demi-journée aux urgences d'un hôpital, notre service vous met directement en relation par téléphone ou WhatsApp avec un médecin agréé en Espagne.",
    ],
    areasServed: [
      "Marbella & Costa del Sol",
      "Málaga",
      "Barcelone & Costa Brava",
      "Madrid",
      "Majorque & Ibiza",
      "Tenerife & Grande Canarie",
      "Benidorm & Alicante",
      "Valence",
      "Séville",
      "Lanzarote",
    ],
    airportNote:
      "Bagage retardé ou trousse à pharmacie oubliée à votre arrivée à Málaga (AGP), Barcelone (BCN), Madrid (MAD), Palma de Majorque (PMI) ou Tenerife (TFS) ? Envoyez la photo de votre boîte ou ordonnance habituelle sur WhatsApp.",
    pharmacyGuideTitle: "Comment Retirer vos Médicaments avec le Code QR en Pharmacie (Farmacia)",
    pharmacyGuideText:
      "Présentez simplement le PDF avec le code QR officiel sur l'écran de votre téléphone ainsi que votre pièce d'identité ou passeport dans n'importe quelle pharmacie espagnole (y compris les pharmacies de garde 24h/24).",
    faqs: [
      {
        q: "Puis-je acheter des antibiotiques sans ordonnance en Espagne ?",
        a: "Non. En Espagne, aucun antibiotique oral (comme la fosfomycine/Monurol ou l'amoxicilline), collyre/gouttes antibiotiques ou inhalateur n'est vendu sans ordonnance médicale.",
      },
      {
        q: "Comment fonctionne la téléconsultation à 90€ sur WhatsApp ?",
        a: "Vous nous écrivez sur WhatsApp en indiquant votre ville en Espagne et vos symptômes ou le médicament concerné. Après confirmation du tarif transparent (90€), notre médecin espagnol vous contacte directement pour l'évaluation clinique et vous envoie l'ordonnance QR sur votre téléphone.",
      },
      {
        q: "Le code QR fonctionne-t-il dans toutes les régions d'Espagne ?",
        a: "Oui. L'ordonnance électronique officielle espagnole avec code QR est valable dans les plus de 22 000 pharmacies d'Espagne continentale, des Baléares et des Canaries.",
      },
      {
        q: "Quels médicaments ne sont jamais prescrits en téléconsultation ?",
        a: "Conformément à la réglementation espagnole, les stupéfiants, opioïdes forts, benzodiazépines (anxiolytiques), somnifères et stimulants pour le TDAH ne sont jamais prescrits à distance.",
      },
      {
        q: "Cette téléconsultation inclut-elle un rapport médical détaillé ?",
        a: "Non. Cette téléconsultation express vise uniquement l'évaluation médicale rapide et l'émission immédiate de votre ordonnance électronique espagnole (Code QR).",
      },
    ],
  },
  {
    slug: "recept-spanien-online-qr",
    locale: "sv",
    isHub: true,
    locationName: "Spanien",
    regionLabel: "Costa del Sol, Kanarieöarna, Mallorca & Hela Spanien",
    metaTitle: "Recept i Spanien Online (QR-kod) | Läkarbedömning via WhatsApp 24/7",
    metaDescription:
      "Behöver du antibiotika, astmainhalator eller glömd medicin på semestern i Spanien? Snabb online-läkarkonsultation (90€) via WhatsApp och officiellt spanskt QR-recept giltigt på alla 22 000+ apotek (Farmacias).",
    keywords: [
      "recept spanien online",
      "få recept i spanien turist",
      "antibiotika spanien apotek recept",
      "läkare spanien online recept qr",
      "glömt medicin resa spanien",
      "urinvägsinfektion antibiotika spanien",
      "recept gran canaria teneriffa marbella",
    ],
    badge: "🇪🇸 HELA SPANIEN · OFFICIELLT SPANSKT E-RECEPT (QR-KOD)",
    h1: "Läkarbedömning Online & Officiellt Spanskt QR-Recept i Hela Spanien",
    heroSubtitle:
      "Behöver du antibiotika mot urinvägsinfektion eller öroninflammation, en ny astmainhalator eller recept på glömd daglig medicin under din vistelse i Spanien? Skriv till oss på WhatsApp dygnet runt så kontaktar en legitimerad läkare i Spanien dig direkt för medicinsk bedömning och skickar ett officiellt spanskt e-recept (QR-kod) som gäller på alla 22 000+ spanska apotek.",
    localIntroTitle: "Därför Säljer Spanska Apotek (Farmacias) Inte Antibiotika Utan Spanskt Recept",
    localIntroParagraphs: [
      "Enligt spansk läkemedelslagstiftning är det strängt förbjudet för apotek (Farmacias) att lämna ut antibiotika (t.ex. vid urinvägsinfektion, simmaröra eller halsfluss), astmainhalatorer (Ventolin/Salbutamol) eller receptbelagda fasta mediciner utan ett giltigt recept utfärdat av en läkare. Även om du visar upp din svenska läkemedelsförpackning eller 1177/Läkemedelskollen i mobilen kan apoteket oftast inte expediera läkemedlet direkt utan en spansk QR-förskrivning.",
      "Istället för att förlora en hel semesterdag i väntrummet på en klinik på Costa del Sol, Gran Canaria, Teneriffa eller Mallorca kopplar vår 24/7-koordinering ihop dig via telefon eller WhatsApp med en spansklegitimerad läkare på 15–30 minuter.",
    ],
    areasServed: [
      "Marbella, Fuengirola & Nerja",
      "Málaga & Costa del Sol",
      "Gran Canaria & Teneriffa",
      "Lanzarote",
      "Mallorca & Palma",
      "Alicante & Torrevieja",
      "Benidorm",
      "Barcelona",
      "Madrid",
      "Ibiza",
    ],
    airportNote:
      "Försenat bagage eller glömd medicin vid ankomst till Málaga (AGP), Gran Canaria (LPA), Teneriffa (TFS), Alicante (ALC) eller Palma (PMI)? Skicka en bild på din medicinask eller svenska receptlista via WhatsApp.",
    pharmacyGuideTitle: "Så Hämtar Du Ut Din Medicin med QR-Koden på Spanska Apotek (Farmacia)",
    pharmacyGuideText:
      "Alla spanska apotek (markerade med ett grönt kors, inklusive dygnet-runt-öppna jourapotek / Farmacias de Guardia) skannar QR-koden direkt från din mobilskärm. Ta bara med ditt pass eller nationella ID-kort.",
    faqs: [
      {
        q: "Kan jag köpa antibiotika eller astmaspray receptfritt i Spanien?",
        a: "Nej. Antibiotika (mot urinvägsinfektion, öroninflammation, halsfluss m.m.) och astmainhalatorer kräver alltid läkarbedömning och ett giltigt recept i Spanien.",
      },
      {
        q: "Hur fungerar online-konsultationen (90€) via WhatsApp?",
        a: "Du skriver till oss på WhatsApp med din ort i Spanien och dina symtom eller vilken medicin du saknar. Vi bekräftar det fasta priset (90€) på förhand, varpå vår läkare kontaktar dig direkt och skickar det officiella spanska QR-receptet till din mobil.",
      },
      {
        q: "Gäller QR-receptet på Kanarieöarna, Mallorca och Costa del Sol?",
        a: "Ja. Det officiella spanska elektroniska QR-receptet gäller på samtliga 22 000+ apotek i hela Spanien – på fastlandet, Kanarieöarna och Balearerna.",
      },
      {
        q: "Vilka läkemedel förskrivs INTE via online-konsultation?",
        a: "Narkotikaklassade läkemedel, starka opioider, bensodiazepiner (lugnande medel), sömntabletter och ADHD-centralstimulantia förskrivs aldrig på distans enligt spanska regler.",
      },
      {
        q: "Ingår ett läkarintyg för försäkringen i denna 90€ express-recepttjänst?",
        a: "Nej. Denna express-telekonsultation är helt inriktad på snabb medicinsk bedömning och utfärdande av ditt officiella spanska QR-recept för apoteket.",
      },
    ],
  },
  {
    slug: "resept-spania-online-qr",
    locale: "no",
    isHub: true,
    locationName: "Spania",
    regionLabel: "Costa del Sol, Gran Canaria, Tenerife, Mallorca & Hele Spania",
    metaTitle: "Resept i Spania Online (QR-kode) | Legekonsultasjon via WhatsApp 24/7",
    metaDescription:
      "Trenger du antibiotika, astmainhalator eller glemt medisin på ferie i Spania? Rask online legekonsultasjon (90€) via WhatsApp og offisiell spansk e-resept med QR-kode gyldig på alle 22 000+ apotek.",
    keywords: [
      "resept i spania online",
      "få resept i spania turist",
      "antibiotika spania apotek resept",
      "lege spania online resept qr",
      "glemt medisin ferie spania",
      "urinveisinfeksjon antibiotika spania",
      "resept gran canaria tenerife marbella",
    ],
    badge: "🇪🇸 HELE SPANIA · OFFISIELL SPANSK E-RESEPT (QR-KODE)",
    h1: "Online Legekonsultasjon & Offisiell Spansk QR-Resept i Hele Spania",
    heroSubtitle:
      "Trenger du antibiotika mot urinveisinfeksjon eller ørebetennelse, en ny astmainhalator eller fornyelse av glemt fast medisin i Spania? Send oss en melding på WhatsApp 24/7, så kontakter en autorisert lege i Spania deg direkte for medisinsk vurdering og sender en offisiell spansk e-resept (QR-kode) som godtas på alle 22 000+ apotek i Spania.",
    localIntroTitle: "Hvorfor Spanske Apotek (Farmacias) Ikke Selger Antibiotika Uten Spansk Resept",
    localIntroParagraphs: [
      "I Spania er det strengt forbudt for apotek (Farmacias) å utlevere antibiotika (mot urinveisinfeksjon, svømmeøre eller halsbetennelse), astmainhalatorer (Ventoline/Salbutamol) eller reseptbelagte faste medisiner uten gyldig resept. Norske resepter fra Helsenorge fungerer som hovedregel ikke direkte i spanske apoteksystemer uten en lokal spansk QR-resept.",
      "I stedet for å bruke timer i kø på et legesenter på Gran Canaria, Tenerife, Mallorca, Alicante eller Costa del Sol, kobler vår 24/7-tjeneste deg direkte med en spanskautorisert lege via telefon eller WhatsApp.",
    ],
    areasServed: [
      "Gran Canaria & Tenerife",
      "Marbella, Fuengirola & Nerja",
      "Málaga & Costa del Sol",
      "Alicante, Torrevieja & Benidorm",
      "Mallorca & Ibiza",
      "Lanzarote",
      "Barcelona",
      "Madrid",
    ],
    airportNote:
      "Forsinket bagasje eller glemte medisiner ved landing i Málaga (AGP), Gran Canaria (LPA), Tenerife (TFS), Alicante (ALC) eller Palma (PMI)? Send et bilde av medisineesken eller Helsenorge-oversikten på WhatsApp.",
    pharmacyGuideTitle: "Slik Henter Du Medisinen med QR-Koden på Spanske Apotek (Farmacia)",
    pharmacyGuideText:
      "Alle spanske apotek (kjennetegnet ved det grønne korset, inkludert døgnåpne vaktapotek / Farmacias de Guardia) skanner QR-koden direkte fra mobilskjermen din. Husk å ta med pass eller nasjonalt ID-kort.",
    faqs: [
      {
        q: "Kan jeg kjøpe antibiotika uten resept på apotek i Spania?",
        a: "Nei. Spansk lov krever alltid legevurdering og en gyldig resept før apoteket kan utlevere antibiotika, antibiotiske øredråper eller astmainhalatorer.",
      },
      {
        q: "Hvordan fungerer online-konsultasjonen (90€) via WhatsApp?",
        a: "Du sender oss en melding på WhatsApp med hvor du befinner deg i Spania og dine symptomer eller medisinbehov. Vi bekrefter fastprisen (90€) på forhånd, og legen kontakter deg direkte og sender den offisielle spanske QR-resepten til mobilen din.",
      },
      {
        q: "Gjelder QR-resepten også på Gran Canaria, Tenerife og Mallorca?",
        a: "Ja. Den offisielle spanske QR-resepten er gyldig i alle de over 22 000 apotekene på det spanske fastlandet, Kanariøyene og Balearene.",
      },
      {
        q: "Hvilke medisiner skrives IKKE ut via online konsultasjon?",
        a: "Sterke smertestillende (opioider), A- og B-preparater, benzodiazepiner, sovemedisiner og ADHD-stimulantia skrives aldri ut via fjernkonsultasjon i Spania.",
      },
      {
        q: "Inkluderer denne 90€ ekspresstjenesten en legeerklæring for forsikring?",
        a: "Nei. Denne ekspress-telekonsultasjonen er kun rettet mot rask medisinsk vurdering og utstedelse av din offisielle spanske QR-resept til apoteket.",
      },
    ],
  },
  {
    slug: "resepti-espanja-online-qr",
    locale: "fi",
    isHub: true,
    locationName: "Espanja",
    regionLabel: "Aurinkorannikko, Kanariansaaret, Mallorca & Koko Espanja",
    metaTitle: "Lääkeresepti Espanjassa Online (QR-koodi) | Lääkäri WhatsAppissa 24/7",
    metaDescription:
      "Tarvitsetko antibioottikuurin, astmapiipun tai unohtuneen lääkkeen lomalla Espanjassa? Nopea etälääkärikonsultaatio (90€) WhatsAppilla ja virallinen espanjalainen QR-resepti kaikkiin Espanjan 22 000+ apteekkiin.",
    keywords: [
      "resepti espanjassa online",
      "reseptilääkkeet espanja turisti",
      "antibiootti espanja apteekki resepti",
      "lääkäri espanja online resepti qr",
      "lääkkeet unohtui matkalle espanja",
      "virtsatietulehdus antibiootti espanja",
      "resepti fuengirola gran canaria teneriffa",
    ],
    badge: "🇪🇸 KOKO ESPANJA · VIRALLINEN ESPANJALAINEN SÄHKÖINEN RESEPTI (QR-KOODI)",
    h1: "Lääkärin Etäkonsultaatio & Virallinen Espanjalainen QR-Resepti Kaikkialla Espanjassa",
    heroSubtitle:
      "Tarvitsetko antibiootin virtsatietulehdukseen tai korvatulehdukseen, uuden astmainhalaattorin tai reseptin kotiin unohtuneelle säännölliselle lääkkeelle Espanjassa? Laita viesti 24/7 WhatsApp-palveluumme: Espanjassa laillistettu lääkäri ottaa sinuun yhteyttä, arvioi tilanteesi ja lähettää virallisen espanjalaisen sähköisen reseptin (QR-koodi), joka käy kaikissa Espanjan yli 22 000 apteekissa.",
    localIntroTitle: "Miksi Espanjan Apteekit (Farmacias) Eivät Myy Antibiootteja Ilman Espanjalaista Reseptiä",
    localIntroParagraphs: [
      "Espanjan tiukan lääkelainsäädännön mukaan apteekit (Farmacias) eivät saa myydä antibiootteja (esim. virtsatietulehdukseen, uimarin korvatulehdukseen tai nielutulehdukseen), astmasuihkeita (Ventoline/Salbutamol) tai säännöllisiä reseptilääkkeitä ilman laillistetun lääkärin kirjoittamaa reseptiä. Suomalainen OmaKanta-näkymä tai vanha lääkepakkaus ei yksinään oikeuta ostamaan reseptilääkettä espanjalaisesta apteekista.",
      "Sen sijaan, että jonottaisit tuntikausia terveyskeskuksessa tai klinikalla Aurinkorannikolla (Fuengirola, Marbella, Benalmádena), Kanariansaarilla tai Mallorcalla, saat meiltä lääkärin puhelin- tai WhatsApp-arvioinnin ja virallisen QR-reseptin suoraan puhelimeesi.",
    ],
    areasServed: [
      "Fuengirola, Marbella & Benalmádena",
      "Málaga & Aurinkorannikko",
      "Gran Canaria & Teneriffa",
      "Lanzarote",
      "Mallorca",
      "Torrevieja & Alicante",
      "Barcelona",
      "Madrid",
    ],
    airportNote:
      "Matkalaukku myöhässä tai lääkkeet jäivät kotiin lennolla Málagaan (AGP), Gran Canarialle (LPA), Teneriffalle (TFS) tai Mallorcalle (PMI)? Lähetä kuva lääkepakkauksestasi tai OmaKanta-reseptistäsi WhatsAppissa.",
    pharmacyGuideTitle: "Näin Noudat Lääkkeesi QR-Koodilla Espanjalaisesta Apteekista (Farmacia)",
    pharmacyGuideText:
      "Jokainen Espanjan apteekki (vihreä risti -kyltti, mukaan lukien 24h päivystävät apteekit / Farmacias de Guardia) lukee QR-koodin suoraan puhelimesi näytöltä. Ota mukaan vain passi tai virallinen henkilökortti.",
    faqs: [
      {
        q: "Saako Espanjan apteekista antibiootteja ilman reseptiä?",
        a: "Ei. Kaikki suun kautta otettavat antibiootit, antibioottiset korva-/silmätipat ja astmainhalaattorit vaativat Espanjassa aina lääkärin arvion ja virallisen reseptin.",
      },
      {
        q: "Miten 90€ etälääkärikonsultaatio WhatsAppissa toimii?",
        a: "Lähetät meille WhatsApp-viestillä sijaintisi Espanjassa sekä oireesi tai tarvitsemasi lääkkeen tiedot. Vahvistamme kiinteän hinnan (90€) etukäteen, minkä jälkeen lääkärimme ottaa sinuun suoraan yhteyttä ja lähettää virallisen QR-reseptin puhelimeesi.",
      },
      {
        q: "Toimiiko QR-resepti sekä Aurinkorannikolla että Kanariansaarilla ja Mallorcalla?",
        a: "Kyllä. Virallinen espanjalainen QR-resepti käy kaikissa yli 22 000 apteekissa Manner-Espanjassa, Kanariansaarilla ja Baleaareilla.",
      },
      {
        q: "Mitä lääkkeitä etäkonsultaatiossa EI määrätä?",
        a: "Espanjan lakien mukaisesti huumaavia kipulääkkeitä (vahvat opioidit), rauhoittavia lääkkeitä (bentsodiatsepiinit), unilääkkeitä ja ADHD-stimulantteja ei koskaan määrätä etävastaanotolla.",
      },
      {
        q: "Sisältääkö tämä 90€ pikareseptipalvelu erillisen lääkärintodistuksen?",
        a: "Ei. Tämä pikakonsultaatio on tarkoitettu nimenomaan nopeaan lääketieteelliseen arvioon ja virallisen espanjalaisen QR-reseptin toimittamiseen apteekkia varten.",
      },
    ],
  },
  {
    slug: "recept-spanien-online-qr",
    locale: "da",
    isHub: true,
    locationName: "Spanien",
    regionLabel: "Costa del Sol, Mallorca, De Kanariske Øer & Hele Spanien",
    metaTitle: "Recept i Spanien Online (QR-kode) | Lægekonsultation via WhatsApp 24/7",
    metaDescription:
      "Brug for antibiotika, astmainhalator eller glemt medicin på ferie i Spanien? Hurtig online lægekonsultation (90€) via WhatsApp og officiel spansk QR-recept gyldig på alle 22.000+ spanske apoteker.",
    keywords: [
      "recept i spanien online",
      "få recept i spanien turist",
      "antibiotika spanien apotek recept",
      "læge spanien online recept qr",
      "glemt medicin ferie spanien",
      "blærebetændelse antibiotika spanien",
      "recept mallorca gran canaria marbella",
    ],
    badge: "🇪🇸 HELE SPANIEN · OFFICIEL SPANSK E-RECEPT (QR-KODE)",
    h1: "Online Lægekonsultation & Officiel Spansk QR-Recept i Hele Spanien",
    heroSubtitle:
      "Har du brug for antibiotika mod blærebetændelse eller ørebetændelse, en ny astmainhalator eller fornyelse af glemt fast medicin på ferien i Spanien? Skriv til os på WhatsApp 24/7: En autoriseret læge i Spanien kontakter dig direkte for en medicinsk vurdering og sender en officiel spansk e-recept (QR-kode), der accepteres på alle 22.000+ apoteker i Spanien.",
    localIntroTitle: "Hvorfor Spanske Apoteker (Farmacias) Ikke Må Sælge Antibiotika Uden Spansk Recept",
    localIntroParagraphs: [
      "Ifølge spansk lovgivning må apoteker (Farmacias) ikke udlevere antibiotika (mod blærebetændelse, svømmeøre eller halsbetændelse), astmaspray (Ventoline/Salbutamol) eller fast receptpligtig medicin uden en gyldig recept fra en læge.",
      "I stedet for at spilde en halv feriedag i et venteværelse på Mallorca, Gran Canaria, Tenerife eller Costa del Sol, forbinder vores 24/7-koordinering dig direkte via telefon eller WhatsApp med en spanskautoriseret læge.",
    ],
    areasServed: [
      "Mallorca & Ibiza",
      "Marbella, Fuengirola & Mijas",
      "Málaga & Costa del Sol",
      "Gran Canaria & Tenerife",
      "Lanzarote",
      "Alicante & Benidorm",
      "Barcelona",
      "Madrid",
    ],
    airportNote:
      "Forsinket bagage eller glemt medicin ved ankomst til Palma de Mallorca (PMI), Málaga (AGP), Gran Canaria (LPA), Tenerife (TFS) eller Barcelona (BCN)? Send et billede af din medicinæske eller dit Medicinkort på WhatsApp.",
    pharmacyGuideTitle: "Sådan Henter Du Din Medicin med QR-Koden på Spanske Apoteker (Farmacia)",
    pharmacyGuideText:
      "Alle spanske apoteker (markeret med det grønne kors, herunder døgnåbne vagtapoteker / Farmacias de Guardia) scanner QR-koden direkte fra din mobilskærm sammen med dit pas.",
    faqs: [
      {
        q: "Kan jeg købe antibiotika uden recept på et apotek i Spanien?",
        a: "Nej. Antibiotika og astmainhalatorer er strengt receptpligtige i Spanien og kræver altid en lægevurdering og en gyldig recept.",
      },
      {
        q: "Hvordan fungerer 90€ online-konsultationen via WhatsApp?",
        a: "Du skriver til os på WhatsApp med din placering i Spanien og dine symptomer eller medicinbehov. Vi bekræfter fastprisen (90€) på forhånd, hvorefter vores læge kontakter dig direkte og sender den officielle spanske QR-recept til din telefon.",
      },
      {
        q: "Virker QR-recepten på Mallorca, Kanarieøerne og Costa del Sol?",
        a: "Ja. Den officielle spanske QR-recept gælder på alle over 22.000 apoteker i hele Spanien, inklusive Balearerne og De Kanariske Øer.",
      },
      {
        q: "Hvilken medicin udskrives IKKE via online konsultation?",
        a: "Afhængighedsskabende medicin, stærke opioider, benzodiazepiner, sovepiller og ADHD-stimulanser udskrives aldrig via fjernkonsultation i Spanien.",
      },
      {
        q: "Er en lægeerklæring til rejseforsikringen inkluderet i denne 90€ receptservice?",
        a: "Nej. Denne ekspres-telekonsultation er udelukkende fokuseret på hurtig lægelig vurdering og udstedelse af din officielle spanske QR-recept.",
      },
    ],
  },
  {
    slug: "recept-spanje-online-qr",
    locale: "nl",
    isHub: true,
    locationName: "Spanje",
    regionLabel: "Costa del Sol, Canarische Eilanden, Mallorca, Ibiza & Heel Spanje",
    metaTitle: "Recept in Spanje Online (QR-code) | Dokter via WhatsApp 24/7",
    metaDescription:
      "Antibiotica, astma-inhalator of vergeten medicijnen nodig op vakantie in Spanje? Snel online doktersconsult (90€) via WhatsApp en officieel Spaans QR-recept geldig bij alle 22.000+ Spaanse apotheken.",
    keywords: [
      "recept spanje online",
      "antibiotica spanje apotheek recept",
      "dokter spanje online recept qr",
      "medicijnen vergeten vakantie spanje",
      "blaasontsteking antibiotica spanje",
      "recept mallorca gran canaria marbella",
    ],
    badge: "🇪🇸 HEEL SPANJE · OFFICIEEL SPAANS E-RECEPT (QR-CODE)",
    h1: "Online Doktersconsult & Officieel Spaans QR-Recept in Heel Spanje",
    heroSubtitle:
      "Heeft u tijdens uw verblijf in Spanje antibiotica nodig voor een blaas- of oorontsteking, een vervangende astma-inhalator of uw vergeten dagelijkse medicatie? Stuur een bericht naar onze 24/7 WhatsApp-desk: een in Spanje geregistreerde arts neemt direct contact met u op voor een medische beoordeling en stuurt uw officiële Spaanse e-recept (QR-code) voor alle 22.000+ apotheken in Spanje.",
    localIntroTitle: "Waarom Spaanse Apotheken (Farmacias) Geen Antibiotica Zonder Spaans ReceptMogen Verkopen",
    localIntroParagraphs: [
      "Volgens de strenge Spaanse geneesmiddelenwetgeving mogen apotheken (Farmacias) geen antibiotica (zoals Monurol/Fosfomycine bij blaasontsteking of oordruppels bij zwemmersoor), astma-inhalatoren (Ventolin/Salbutamol) of chronische medicatie meegeven zonder een geldig Spaans doktersrecept.",
      "In plaats van uren te wachten in een drukke kliniek aan de Costa del Sol, op Mallorca, Ibiza, Gran Canaria, Tenerife of in Benidorm, verbindt onze 24/7 medische dienst u per telefoon of WhatsApp direct met een bevoegde arts in Spanje.",
    ],
    areasServed: [
      "Torremolinos, Marbella & Fuengirola",
      "Málaga & Costa del Sol",
      "Benidorm & Alicante",
      "Mallorca & Ibiza",
      "Gran Canaria & Tenerife",
      "Lanzarote",
      "Barcelona & Costa Brava",
      "Madrid & Valencia",
    ],
    airportNote:
      "Koffer vertraagd of medicijnen vergeten bij aankomst op Málaga (AGP), Alicante (ALC), Palma de Mallorca (PMI), Gran Canaria (LPA), Tenerife (TFS) of Barcelona (BCN)? Stuur via WhatsApp een foto van uw medicijndoosje.",
    pharmacyGuideTitle: "Zo Haalt U Uw Medicatie Op met de QR-Code bij Elke Spaanse Apotheek (Farmacia)",
    pharmacyGuideText:
      "Elke Spaanse apotheek (herkenbaar aan het groene kruis, inclusief 24-uurs nachtapotheken / Farmacias de Guardia) scant de officiële QR-code direct vanaf uw telefoonscherm. Neem enkel uw paspoort of ID-kaart mee.",
    faqs: [
      {
        q: "Kan ik in Spanje antibiotica zonder recept kopen bij de apotheek?",
        a: "Nee. In Spanje zijn alle orale antibiotica, antibiotische oor-/oogdruppels en astma-inhalatoren uitsluitend op doktersrecept verkrijgbaar.",
      },
      {
        q: "Hoe werkt het online doktersconsult (90€) via WhatsApp?",
        a: "U stuurt ons via WhatsApp uw locatie in Spanje en uw klachten of een foto van uw medicijn. Wij bevestigen vooraf het vaste tarief (90€), waarna onze Spaanse arts direct contact met u opneemt en bij medische indicatie het officiële QR-recept naar uw telefoon stuurt.",
      },
      {
        q: "Is het QR-recept geldig op de Canarische Eilanden, Mallorca, Ibiza en het vasteland?",
        a: "Ja. Het officiële Spaanse elektronische QR-recept wordt geaccepteerd bij alle 22.000+ apotheken in heel Spanje, inclusief de Balearen en de Canarische Eilanden.",
      },
      {
        q: "Welke medicijnen worden NIET online voorgeschreven?",
        a: "Opioïden, zware pijnstillers, benzodiazepinen (kalmeringsmiddelen), slaapmiddelen en ADHD-medicatie worden volgens de Spaanse wetgeving nooit op afstand voorgeschreven.",
      },
      {
        q: "Is bij dit 90€ express-receptconsult een medisch rapport inbegrepen?",
        a: "Nee. Deze express-teleconsultatie is uitsluitend gericht op een snelle medische beoordeling en het direct verstrekken van uw officiële Spaanse QR-recept voor de apotheek.",
      },
    ],
  },
  {
    slug: "wasfa-tibbiya-isbania-qr",
    locale: "ar",
    isHub: true,
    locationName: "إسبانيا",
    regionLabel: "ماربيا، كوستا ديل سول، مدريد، برشلونة، مايوركا وجميع أنحاء إسبانيا",
    metaTitle: "وصفة طبية إلكترونية في إسبانيا (رمز QR) | استشارة طبيب عبر واتساب 24/7",
    metaDescription:
      "هل تحتاج إلى مضاد حيوي أو بخاخ ربو أو نسيت أدويتك أثناء إقامتك في إسبانيا؟ استشارة طبية سريعة عن بُعد (90€) عبر واتساب ووصفة طبية إسبانية رسمية برمز QR مقبولة في أكثر من 22,000 صيدلية.",
    keywords: [
      "وصفة طبية في اسبانيا",
      "شراء مضاد حيوي في اسبانيا",
      "طبيب اونلاين اسبانيا وصفة QR",
      "صيدلية في ماربيا وصفة طبية",
      "نسيت دوائي في السفر اسبانيا",
    ],
    badge: "🇪🇸 جميع أنحاء إسبانيا · وصفة طبية إلكترونية رسمية (رمز QR)",
    h1: "استشارة طبية عن بُعد ووصفة طبية إسبانية رسمية (رمز QR) في جميع أنحاء إسبانيا",
    heroSubtitle:
      "هل تحتاج إلى مضاد حيوي لالتهاب المسالك البولية أو التهاب الأذن، أو بخاخ للربو، أو تجديد دوائك اليومي الذي نسيته أثناء سفرك في ماربيا أو مدريد أو برشلونة أو أي مدينة في إسبانيا؟ تواصل معنا عبر واتساب على مدار الساعة (24/7) ليتواصل معك طبيب مرخص في إسبانيا ويُصدر لك وصفة طبية إلكترونية رسمية برمز QR صالحة في جميع صيدليات إسبانيا.",
    localIntroTitle: "لماذا ترفض الصيدليات في إسبانيا صرف المضادات الحيوية والأدوية بدون وصفة إسبانية؟",
    localIntroParagraphs: [
      "بموجب القوانين الصحية الصارمة في إسبانيا، يُمنع منعاً باتاً على الصيدليات (Farmacias) صرف المضادات الحيوية، بخاخات الربو، قطرات الأذن أو العين بالمضاد الحيوي، أو أدوية الأمراض المزمنة بدون وصفة طبية رسمية صادرة عن طبيب مسجل في إسبانيا.",
      "كما أن الوصفات الطبية الصادرة من خارج الاتحاد الأوروبي (مثل دول الخليج العربي، بريطانيا، أو الولايات المتحدة) غير مقبولة قانونياً في الصيدليات الإسبانية. بدلاً من الانتظار لساعات طويلة في المستشفيات، نوفر لك استشارة هاتفية أو عبر واتساب مع طبيب مرخص في إسبانيا مع دعم ترجمة فورية باللغة العربية عند الحاجة.",
    ],
    areasServed: [
      "ماربيا وبورتو بانوس (Marbella & Puerto Banús)",
      "مالقة وكوستا ديل سول (Málaga & Costa del Sol)",
      "مدريد (Madrid)",
      "برشلونة (Barcelona)",
      "مايوركا وإيبيزا (Mallorca & Ibiza)",
      "تينيريفي وغران كناريا (Canary Islands)",
      "ماربيا وإيستيبونا (Estepona)",
      "فالنسيا وإشبيلية (Valencia & Seville)",
    ],
    airportNote:
      "هل تأخرت حقائبك أو نسيت أدويتك المعتادة عند الوصول إلى مطار مالقة (AGP) أو مدريد (MAD) أو برشلونة (BCN)؟ أرسل صورة علبة الدواء أو تقريرك الطبي عبر واتساب لمراجعتها طبياً.",
    pharmacyGuideTitle: "كيف تستلم دواءك برمز QR من أي صيدلية في إسبانيا (Farmacia)؟",
    pharmacyGuideText:
      "تتوفر الصيدليات في كل أحياء إسبانيا (وتتميز بعلامة الصليب الأخضر، بما في ذلك صيدليات المناوبة المفتوحة 24 ساعة). كل ما عليك هو إبراز رمز QR الرسمي من شاشة هاتفك مع جواز السفر ليقوم الصيدلي بصرف الدواء فوراً.",
    faqs: [
      {
        q: "هل يمكنني شراء مضاد حيوي بدون وصفة طبية من صيدلية في إسبانيا؟",
        a: "لا. القانون الإسباني يشترط تقييماً طبياً ووصفة طبية إسبانية رسمية قبل صرف أي مضاد حيوي أو بخاخ ربو في الصيدلية.",
      },
      {
        q: "كيف تتم الاستشارة الطبية السريعة (90€) عبر واتساب؟",
        a: "تراسلنا عبر واتساب بموقعك في إسبانيا وأعراضك أو صورة الدواء المطلوب. نؤكد لك الرسوم المحددة مسبقاً (90€)، ثم يتواصل معك الطبيب مباشرة لإجراء التقييم الطبي وإرسال الوصفة الإلكترونية الرسمية برمز QR إلى هاتفك.",
      },
      {
        q: "هل تعمل وصفة QR في صيدليات ماربيا ومدريد وبرشلونة وجميع المدن؟",
        a: "نعم. الوصفة الطبية الإلكترونية الإسبانية الرسمية برمز QR معترف بها في أكثر من 22,000 صيدلية في كافة أنحاء إسبانيا والجزر التابعة لها.",
      },
      {
        q: "ما هي الأدوية التي لا يمكن وصفها عبر الاستشارة عن بُعد؟",
        a: "وفقاً للأنظمة الطبية الإسبانية، لا يُسمح بوصف المسكنات الأفيونية القوية، المهدئات (البنزوديازيبينات)، الحبوب المنومة أو المنبهات الخاضعة للرقابة عن بُعد.",
      },
      {
        q: "هل تشمل خدمة الوصفة السريعة عن بُعد (90€) تقريراً طبياً مفصلاً؟",
        a: "لا. هذه الاستشارة السريعة مخصصة حصرياً للتقييم الطبي السريع وإصدار الوصفة الطبية الإلكترونية الرسمية برمز QR لصرف الدواء من الصيدلية.",
      },
    ],
  },
  {
    slug: "recept-ispaniya-online-qr",
    locale: "ru",
    isHub: true,
    locationName: "Испания",
    regionLabel: "Марбелья, Коста-дель-Соль, Барселона, Мадрид, Тенерифе и Вся Испания",
    metaTitle: "Рецепт на Лекарство в Испании Онлайн (QR-код) | Врач в WhatsApp 24/7",
    metaDescription:
      "Нужен антибиотик, ингалятор или забыли лекарства в отпуске в Испании? Быстрая онлайн-консультация врача (90€) через WhatsApp и официальный испанский электронный рецепт с QR-кодом для всех 22 000+ аптек.",
    keywords: [
      "рецепт в испании онлайн",
      "купить антибиотики в испании рецепт",
      "врач онлайн испания рецепт qr",
      "электронный рецепт испания турист",
      "забыл лекарства в испании",
    ],
    badge: "🇪🇸 ВСЯ ИСПАНИЯ · ОФИЦИАЛЬНЫЙ ЭЛЕКТРОННЫЙ РЕЦЕПТ (QR-КОД)",
    h1: "Онлайн-Консультация Врача и Официальный Испанский QR-Рецепт по Всей Испании",
    heroSubtitle:
      "Нужен антибиотик при цистите или отите, ингалятор от астмы или рецепт на забытые постоянные препараты в любой точке Испании? Напишите нам в WhatsApp 24/7: лицензированный в Испании врач свяжется с вами для медицинской оценки и отправит официальный испанский электронный рецепт (QR-код), который принимают во всех 22 000+ аптеках страны.",
    localIntroTitle: "Почему Аптеки в Испании (Farmacias) Не Продают Антибиотики Без Испанского Рецепта",
    localIntroParagraphs: [
      "По строгим законам Испании аптекам (Farmacias) запрещено отпускать антибиотики (например, Монурал/Фосфомицин, Амоксициллин, капли при отите), ингаляторы (Вентолин/Сальбутамол) и рецептурные препараты для ежедневного приема без официального рецепта от испанского врача.",
      "Вместо многочасового ожидания в клинике на Коста-дель-Соль, в Барселоне, Мадриде, на Майорке или Тенерифе, наша круглосуточная координация свяжет вас с лицензированным врачом в Испании по телефону или WhatsApp за 15–30 минут.",
    ],
    areasServed: [
      "Марбелья и Коста-дель-Соль",
      "Малага",
      "Барселона и Коста-Брава",
      "Мадрид",
      "Тенерифе и Гран-Канария",
      "Майорка и Ибица",
      "Аликанте, Торревьеха и Бенидорм",
      "Валенсия",
    ],
    airportNote:
      "Задержали багаж или забыли лекарства по прилете в Малагу (AGP), Барселону (BCN), Мадрид (MAD), Аликанте (ALC) или на Тенерифе (TFS)? Отправьте фото упаковки вашего препарата в WhatsApp.",
    pharmacyGuideTitle: "Как Получить Лекарство по QR-Коду в Любой Аптеке Испании (Farmacia)",
    pharmacyGuideText:
      "Покажите официальный PDF с QR-кодом прямо с экрана смартфона вместе с загранпаспортом в любой аптеке Испании (включая круглосуточные дежурные аптеки / Farmacias de Guardia).",
    faqs: [
      {
        q: "Можно ли купить антибиотики без рецепта в аптеке в Испании?",
        a: "Нет. В Испании все пероральные антибиотики, рецептурные ушные/глазные капли и ингаляторы отпускаются строго по рецепту испанского врача.",
      },
      {
        q: "Как проходит онлайн-консультация (90€) через WhatsApp?",
        a: "Вы пишете нам в WhatsApp, указывая ваш город в Испании и симптомы или фото препарата. Мы заранее подтверждаем фиксированную стоимость (90€), после чего врач связывается с вами и высылает официальный QR-рецепт на телефон.",
      },
      {
        q: "Действует ли QR-рецепт на Тенерифе, Майорке, в Барселоне и Марбелье?",
        a: "Да. Официальный испанский электронный рецепт с QR-кодом действует во всех 22 000+ аптеках материковой Испании, Канарских и Балеарских островов.",
      },
      {
        q: "Какие препараты НЕ выписываются онлайн?",
        a: "Психотропные препараты, сильные опиоиды, бензодиазепины (транквилизаторы), снотворные и стимуляторы при СДВГ дистанционно не выписываются согласно законодательству Испании.",
      },
      {
        q: "Входит ли медицинское заключение в экспресс-консультацию за 90€?",
        a: "Нет. Данная экспресс-телеконсультация предназначена исключительно для быстрой врачебной оценки и оформления официального испанского QR-рецепта для аптеки.",
      },
    ],
  },
];

export function getPrescriptionPageBySlug(
  slug: string,
  locale: Locale = "en"
): PrescriptionPageData | undefined {
  return PRESCRIPTION_PAGES.find(
    (p) => p.slug === slug && (p.locale || "en") === locale
  );
}


