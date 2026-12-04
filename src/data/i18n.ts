export type AllLangs = "fr" | "en" | "de" | "ja" | "ru" | "zh";
export type ActiveLang = "fr" | "en";
export type Lang = ActiveLang;

export const ACTIVE_LANGS: readonly ActiveLang[] = ["fr", "en"];

export const SUPPORTED_FUTURE_LANGS: readonly {
  code: AllLangs;
  label: string;
  enabled: boolean;
}[] = [
  { code: "fr", label: "Français", enabled: true },
  { code: "en", label: "English", enabled: true },
  { code: "de", label: "Deutsch", enabled: false },
  { code: "ja", label: "日本語", enabled: false },
  { code: "ru", label: "Русский", enabled: false },
  { code: "zh", label: "中文", enabled: false }
];

export const seriesDictionary: Record<
  string,
  { fr: string; en: string; enSubtitle: string }
> = {
  "Basque Océan": {
    fr: "Basque Océan",
    en: "Basque Océan — Basque Ocean",
    enSubtitle: "Basque Ocean"
  },
  "Rêves au Féminin": {
    fr: "Rêves au Féminin",
    en: "Rêves au Féminin — Feminine Dreams",
    enSubtitle: "Feminine Dreams"
  },
  "Mondes Intérieurs": {
    fr: "Mondes Intérieurs",
    en: "Mondes Intérieurs — Inner Worlds",
    enSubtitle: "Inner Worlds"
  },
  "Dentelles du Temps": {
    fr: "Dentelles du Temps",
    en: "Dentelles du Temps — Laces of Time",
    enSubtitle: "Laces of Time"
  },
  "Nature Poétique": {
    fr: "Nature Poétique",
    en: "Nature Poétique — Poetic Nature",
    enSubtitle: "Poetic Nature"
  },
  "Portraits Poétiques": {
    fr: "Portraits Poétiques",
    en: "Portraits Poétiques — Poetic Portraits",
    enSubtitle: "Poetic Portraits"
  },
  "Mémoire des Lieux": {
    fr: "Mémoire des Lieux",
    en: "Mémoire des Lieux — Memory of Places",
    enSubtitle: "Memory of Places"
  },
  "Éléments": {
    fr: "Éléments",
    en: "Éléments — Elements",
    enSubtitle: "Elements"
  }
};

export const uiDictionary: Record<
  ActiveLang,
  {
    nav: {
      home: string;
      collections: string;
      artworks: string;
      artist: string;
      vision: string;
      exhibitions: string;
      galleries: string;
      contact: string;
    };
    brand: {
      motto: string;
      tagline: string;
      discoverUniverse: string;
      discoverArtworks: string;
      featuredArtwork: string;
      internationalShipping: string;
      legalNotice: string;
      privacyPolicy: string;
    };
    catalog: {
      title: string;
      intro: string;
      backHome: string;
      backToArtworks: string;
      filterAll: string;
      filterAvailable: string;
      filterSold: string;
      allSeries: string;
      empty: string;
      noMatches: string;
    };
    artwork: {
      dimensions: string;
      year: string;
      medium: string;
      support: string;
      framing: string;
      price: string;
      priceOnRequest: string;
      original: string;
      certificate: string;
      signed: string;
      detailsAndTextures: string;
      inSituation: string;
      story: string;
      acquire: string;
      commission: string;
      inquire: string;
      posterAvailable: string;
      exhibitions: string;
    };
    statuses: {
      disponible: string;
      reservee: string;
      vendue: string;
      collection_privee: string;
      en_exposition: string;
      non_disponible: string;
      sur_commande: string;
    };
  }
> = {
  fr: {
    nav: {
      home: "Accueil",
      collections: "Collections",
      artworks: "Œuvres",
      artist: "L'artiste",
      vision: "Démarche artistique",
      exhibitions: "Expositions",
      galleries: "Galeries & Collectionneurs",
      contact: "Contact"
    },
    brand: {
      motto: "Le vrai luxe, c’est la joie de vivre.",
      tagline: "L’art de créer sa propre vie.",
      discoverUniverse: "Découvrir mon univers",
      discoverArtworks: "Découvrir les œuvres",
      featuredArtwork: "Œuvre à la une",
      internationalShipping: "Livraison internationale",
      legalNotice: "Mentions légales",
      privacyPolicy: "Politique de confidentialité"
    },
    catalog: {
      title: "Œuvres",
      intro:
        "Toutes les œuvres réunies dans un même regard — entre matière, lumière et séries.",
      backHome: "← Accueil",
      backToArtworks: "← Retour aux œuvres",
      filterAll: "Toutes",
      filterAvailable: "Disponibles",
      filterSold: "Vendues",
      allSeries: "Toutes les séries",
      empty: "Aucune œuvre enregistrée pour le moment.",
      noMatches: "Aucune œuvre ne correspond à ce filtre pour le moment."
    },
    artwork: {
      dimensions: "Dimensions",
      year: "Année",
      medium: "Technique et matières",
      support: "Support",
      framing: "Encadrement",
      price: "Prix",
      priceOnRequest: "Prix sur demande",
      original: "Œuvre originale",
      certificate: "Certificat d’authenticité",
      signed: "Œuvre signée",
      detailsAndTextures: "Détails et textures",
      inSituation: "En situation",
      story: "Histoire de l’œuvre",
      acquire: "Acquérir cette œuvre",
      commission: "Commander une œuvre",
      inquire: "Demander des informations sur cette œuvre",
      posterAvailable: "Poster disponible",
      exhibitions: "Expositions"
    },
    statuses: {
      disponible: "Disponible",
      reservee: "Réservée",
      vendue: "Vendue",
      collection_privee: "Collection privée",
      en_exposition: "En exposition",
      non_disponible: "Non disponible",
      sur_commande: "Sur commande"
    }
  },
  en: {
    nav: {
      home: "Home",
      collections: "Collections",
      artworks: "Artworks",
      artist: "The Artist",
      vision: "Artistic Vision",
      exhibitions: "Exhibitions",
      galleries: "Galleries & Collectors",
      contact: "Contact"
    },
    brand: {
      motto: "True luxury is the joy of living.",
      tagline: "The art of creating your own life.",
      discoverUniverse: "Discover my world",
      discoverArtworks: "Discover the artworks",
      featuredArtwork: "Featured artwork",
      internationalShipping: "International shipping",
      legalNotice: "Legal notice",
      privacyPolicy: "Privacy policy"
    },
    catalog: {
      title: "Artworks",
      intro:
        "All artworks gathered in a single view — across texture, light and series.",
      backHome: "← Home",
      backToArtworks: "← Back to artworks",
      filterAll: "All",
      filterAvailable: "Available",
      filterSold: "Sold",
      allSeries: "All series",
      empty: "No artworks added yet.",
      noMatches: "No artworks match this filter."
    },
    artwork: {
      dimensions: "Dimensions",
      year: "Year",
      medium: "Medium & materials",
      support: "Support",
      framing: "Framing",
      price: "Price",
      priceOnRequest: "Price on request",
      original: "Original artwork",
      certificate: "Certificate of authenticity",
      signed: "Signed artwork",
      detailsAndTextures: "Details and textures",
      inSituation: "In an interior setting",
      story: "The story behind the artwork",
      acquire: "Acquire this artwork",
      commission: "Commission an artwork",
      inquire: "Inquire about this artwork",
      posterAvailable: "Print available",
      exhibitions: "Exhibitions"
    },
    statuses: {
      disponible: "Available",
      reservee: "Reserved",
      vendue: "Sold",
      collection_privee: "Private collection",
      en_exposition: "On exhibition",
      non_disponible: "Unavailable",
      sur_commande: "On commission"
    }
  }
};

export const formatDictionary = {
  Carré: { fr: "Carré", en: "Square" },
  Vertical: { fr: "Vertical", en: "Portrait" },
  Horizontal: { fr: "Horizontal", en: "Landscape" },
  Rond: { fr: "Rond", en: "Round" },
  Ovale: { fr: "Ovale", en: "Oval" },
  Autre: { fr: "Autre", en: "Other" }
};

export const framingDictionary = {
  "Encadrée": {
    fr: "Encadrée",
    en: "Framed"
  },
  "Non encadrée": {
    fr: "Non encadrée",
    en: "Unframed"
  },
  "Encadrement sur demande": {
    fr: "Encadrement sur demande",
    en: "Framing on request"
  }
};

export const DEFAULT_LANG: ActiveLang = "fr";

export function getSeriesLabel(
  series: string,
  lang: ActiveLang
): string {
  return seriesDictionary[series]?.[lang] ?? series;
}

export function getLocalizedText(
  fr: string | undefined,
  en: string | undefined,
  lang: ActiveLang
): string {
  return lang === "en"
    ? en?.trim() || fr?.trim() || ""
    : fr?.trim() || en?.trim() || "";
}
