import type { Metadata } from "next";
import { business, services } from "./business";
import { duration, price, type Locale } from "./content";

/**
 * Pages locales d'atterrissage : une intention de recherche, une page.
 *
 * Google note chaque mot-clé selon que la page répond à ce que la personne
 * cherchait. Une même page ne peut pas répondre à « barbier » et à
 * « coiffeur » : chaque intention a donc son titre, sa première phrase et
 * ses questions. Le gabarit (composant, vitesse, réservation, suivi)
 * reste partagé.
 *
 * ⚠️ Rien d'inventé : prix et durées viennent de `business.ts`, le reste
 * a été confirmé par le salon (stationnement gratuit, sans rendez-vous
 * accepté, coupes aux ciseaux ou à la tondeuse, dégradés).
 */

export type LandingVariant = "barbier" | "coiffeur";

export const localLandingPaths = {
  fr: "/barbier-gatineau",
  en: "/en/barber-gatineau",
} as const;

/** Page « coiffeur » : français seulement, sans équivalent anglais pour l'instant. */
export const coiffeurLandingPath = "/coiffeur-hull";

const haircut = services.find((service) => service.id === "coupe")!;
const kids = services.find((service) => service.id === "enfant")!;
const haircutBeard = services.find((service) => service.id === "coupe-barbe")!;

type Faq = readonly [question: string, answer: string];

export type LandingCopy = {
  title: string;
  lead: string;
  walkInNote: string;
  parking: string;
  haircut: string;
  taxes: string;
  location: string;
  salonCaption: string;
  workTitle?: string;
  workLead?: string;
  servicesTitle: string;
  servicesLead: string;
  faqTitle: string;
  appointmentNote: string;
  faqs: readonly Faq[];
};

const frWalkIn =
  "Vous pouvez passer sans rendez-vous pendant les heures d’ouverture. L’attente dépend de l’affluence. Pour choisir un créneau avec Khadija Ayad, réservez en ligne.";
const frLocation = `${business.address.street}, dans le secteur Hull à Gatineau. Le bouton Itinéraire ouvre le trajet vers cette adresse dans Google Maps.`;
const frPhoto =
  "Oui. Apportez une photo pour discuter de la longueur, du dégradé et de la finition avec le barbier avant de commencer.";
const frParking = "Oui, le stationnement est gratuit.";
// Sans heures écrites ici : elles vivent dans `business.ts` et s'affichent sur la page,
// un texte figé finirait par contredire le salon le jour où elles changent.
const frOpenNow =
  "Le salon est ouvert 7 jours sur 7. L’indication en haut de cette page dit s’il est ouvert à l’instant, et les horaires sont juste en dessous.";
const enOpenNow =
  "We’re open seven days a week. The status at the top of this page shows whether we’re open right now, and the hours are just below it.";

export const localLandingCopy = {
  fr: {
    title: "Barbier à Gatineau, Hull.",
    lead: "Une coupe aux ciseaux ou à la tondeuse, avec finition des contours et de la nuque. Apportez une photo pour nous montrer la coupe souhaitée.",
    walkInNote: "Avec ou sans rendez-vous, 7 jours sur 7.",
    parking: "Stationnement gratuit.",
    haircut: "Coupe homme",
    taxes: "CAD · taxes en sus",
    location: "Hull, Gatineau",
    salonCaption: "Le salon, au 331 boul. Saint-Joseph, secteur Hull.",
    servicesTitle: "Vous venez pour quoi ?",
    servicesLead: "Choisissez votre prestation pour voir ce qui est inclus et préparer votre visite.",
    faqTitle: "Réservez ou passez directement.",
    appointmentNote:
      "Les rendez-vous en ligne sont proposés avec Khadija Ayad. Vous pouvez aussi passer sans rendez-vous pendant les heures d’ouverture ; l’attente dépend de l’affluence.",
    faqs: [
      ["Faut-il prendre rendez-vous ?", frWalkIn],
      ["Êtes-vous ouvert maintenant ?", frOpenNow],
      ["Où se trouve le salon ?", frLocation],
      ["Y a-t-il du stationnement ?", frParking],
      ["Puis-je montrer une photo de la coupe souhaitée ?", frPhoto],
      [
        "Comment réserver et payer ?",
        "La réservation se fait en ligne, sur ce site : choisissez votre service, votre jour et votre heure. Les prix sont en dollars canadiens, taxes en sus, et le paiement se fait au salon.",
      ],
    ],
  },
  en: {
    // Trois groupes d'annonces arrivent ici : « barber gatineau », « barber shop gatineau »
    // et « barber (shop) near me ». Le H1 les reprend tous : « barber shop », « near you »
    // (la version que lit le visiteur de « near me ») et « Gatineau ».
    title: "Barber shop near you in Gatineau, Hull.",
    lead: `Men’s haircuts at ${price(haircut.price, "en")}, with scissors or clippers and your edges and neckline finished. Bring a photo of the cut you want, and walk in or book ahead.`,
    walkInNote: "Book ahead or walk in, seven days a week.",
    parking: "Free parking.",
    haircut: "Men’s haircut",
    taxes: "CAD · taxes extra",
    location: "Hull, Gatineau",
    salonCaption: "The shop at 331 boul. Saint-Joseph, in Hull.",
    servicesTitle: "What are you coming in for?",
    servicesLead: "Choose a service to see what is included before you visit.",
    faqTitle: "Book ahead or walk in.",
    appointmentNote:
      "Online appointments are with Khadija Ayad. You can also walk in during opening hours; waiting time depends on how busy the shop is.",
    faqs: [
      [
        "Do I need an appointment?",
        "Walk-ins are welcome during opening hours. Waiting time depends on how busy the shop is. To choose a time with Khadija Ayad, book online.",
      ],
      [
        "Where is the shop?",
        `${business.address.street}, in the Hull sector of Gatineau. Directions opens the route to this address in Google Maps.`,
      ],
      ["Are you open now?", enOpenNow],
      ["Is there parking?", "Yes, parking is free."],
      [
        "Can I bring a haircut photo?",
        "Yes. Bring a reference photo to discuss length, the fade and the finish with your barber before the cut starts.",
      ],
      [
        "How do booking and payment work?",
        "Book online on this site: choose your service, day and time. Prices are in Canadian dollars, taxes extra, and payment is at the shop.",
      ],
    ],
  },
} as const satisfies Record<Locale, LandingCopy>;

/** « Coiffeur pour hommes à Hull » : répond à « coiffeur », « coiffeur gatineau », « coiffeur hull ». */
export const coiffeurLandingCopy = {
  title: "Coiffeur pour hommes à Gatineau, Hull.",
  lead: `Une coupe homme à ${price(haircut.price, "fr")}, aux ciseaux ou à la tondeuse, avec dégradé et finition des contours et de la nuque. Apportez une photo de la coupe que vous voulez : on en parle avant de commencer.`,
  walkInNote: "Avec ou sans rendez-vous, 7 jours sur 7.",
  parking: "Stationnement gratuit.",
  haircut: "Coupe homme",
  taxes: "CAD · taxes en sus",
  location: "Hull, Gatineau",
  salonCaption: "Le salon, au 331 boul. Saint-Joseph, secteur Hull.",
  workTitle: "Des coupes faites au salon.",
  workLead:
    "Dégradés, dessus texturé ou coiffé vers l’arrière, barbe taillée. Une coupe vous plaît ? Montrez la photo avant de commencer pour discuter de la longueur et des finitions.",
  servicesTitle: "Combien coûte une coupe à Hull ?",
  servicesLead:
    "Les prix sont affichés tels quels, en dollars canadiens, taxes en sus. Le paiement se fait au salon.",
  faqTitle: "Passer ou réserver.",
  appointmentNote:
    "Les rendez-vous en ligne sont proposés avec Khadija Ayad. Vous pouvez aussi passer sans rendez-vous pendant les heures d’ouverture ; l’attente dépend de l’affluence.",
  faqs: [
    [
      "Combien coûte une coupe pour homme à Hull ?",
      `${price(haircut.price, "fr")} pour une coupe homme, en dollars canadiens, taxes en sus. La coupe pour enfant coûte ${price(kids.price, "fr")} et la coupe avec barbe ${price(haircutBeard.price, "fr")}.`,
    ],
    [
      "Combien de temps dure une coupe ?",
      `Prévoyez ${duration(haircut.minutes, "fr")} pour une coupe homme. La coupe pour enfant dure ${duration(kids.minutes, "fr")}.`,
    ],
    ["Faut-il prendre rendez-vous ?", frWalkIn],
    ["Êtes-vous ouvert maintenant ?", frOpenNow],
    ["Y a-t-il du stationnement ?", frParking],
    ["Où se trouve le salon ?", frLocation],
    ["Puis-je montrer une photo de la coupe souhaitée ?", frPhoto],
  ],
} as const satisfies LandingCopy;

export function copyFor(locale: Locale, variant: LandingVariant): LandingCopy {
  return variant === "coiffeur" ? coiffeurLandingCopy : localLandingCopy[locale];
}

/** Chemin de la page, et ses deux langues pour le sélecteur (la page coiffeur renvoie à l'anglais le plus proche). */
export function landingPaths(variant: LandingVariant) {
  return variant === "coiffeur"
    ? { fr: coiffeurLandingPath, en: localLandingPaths.en }
    : localLandingPaths;
}

export function localLandingMetadata(locale: Locale): Metadata {
  const title = locale === "fr"
    ? `Barbier à Gatineau, Hull — Coupe homme ${price(haircut.price, locale)} | RoyalMK`
    : `Barber Shop Near You in Gatineau, Hull — ${price(haircut.price, locale)} Haircuts | RoyalMK`;
  // « Barbier » et non « coiffeur » : l'autre page FR porte l'intention « coiffeur »,
  // deux descriptions identiques les feraient concurrencer la même recherche.
  const description = locale === "fr"
    ? `Barbier pour hommes et enfants au ${business.address.street}, Hull. Coupe ${price(haircut.price, locale)}, barbe, rasage, sans rendez-vous, stationnement gratuit, ouvert 7 jours sur 7.`
    : `Men’s and kids’ barber at ${business.address.street}, Hull. ${price(haircut.price, locale)} haircuts, walk-ins welcome, free parking, open seven days a week. Prices and hours.`;
  return {
    title,
    description,
    alternates: {
      canonical: localLandingPaths[locale],
      languages: { "fr-CA": localLandingPaths.fr, "en-CA": localLandingPaths.en },
    },
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_CA" : "en_CA",
      url: localLandingPaths[locale],
      title,
      description,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
    },
  };
}

export function coiffeurLandingMetadata(): Metadata {
  const title = `Coiffeur pour hommes à Gatineau, Hull — Coupe ${price(haircut.price, "fr")} | RoyalMK`;
  const description = `Coiffeur pour hommes au ${business.address.street}, Hull. Coupe ${price(haircut.price, "fr")}, ciseaux ou tondeuse, dégradé, sans rendez-vous, stationnement gratuit, ouvert 7 jours sur 7.`;
  return {
    title,
    description,
    // Pas d'équivalent anglais : on ne déclare donc que cette page, sans fausse jumelle.
    alternates: { canonical: coiffeurLandingPath },
    openGraph: {
      type: "website",
      locale: "fr_CA",
      url: coiffeurLandingPath,
      title,
      description,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
    },
  };
}
