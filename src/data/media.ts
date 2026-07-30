/** Curated illustrative photography — each asset is paired to a specific subject. */
const pexels = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const media = {
  /** Hall métallique avec poutres et pont roulant — construction métallique */
  heroSteelHall: {
    src: pexels(236705, 2400),
    alt: "Atelier de construction métallique avec structure en acier et pont roulant",
  },
  /** Structure / entrepôt métallique */
  steelWarehouse: {
    src: pexels(209251, 1600),
    alt: "Intérieur d'entrepôt avec structure métallique et portes industrielles",
  },
  /** Ossature / montage de structure métallique */
  metalScaffoldStructure: {
    src: pexels(1117452, 1600),
    alt: "Structure métallique en cours de montage sur chantier",
  },
  /** Soudure / chaudronnerie */
  weldingCloseup: {
    src: unsplash("photo-1504328345606-18bbc8c9d7d1", 1600),
    alt: "Soudure de pièces métalliques en atelier",
  },
  /** Découpe / travail du métal */
  metalGrinding: {
    src: unsplash("photo-1504917595217-d4dc5ebe6122", 1600),
    alt: "Usinage et transformation de pièces métalliques",
  },
  /** Tuyauterie inox / installation technique */
  industrialPiping: {
    src: unsplash("photo-1513828583688-c52646db42da", 1600),
    alt: "Réseau de tuyauterie industrielle en acier inoxydable",
  },
  /** Usine / réseaux de tuyaux et supports */
  processPlant: {
    src: pexels(257700, 1600),
    alt: "Installation industrielle avec tuyauterie et supports métalliques",
  },
  /** Plans et préparation */
  blueprintsTools: {
    src: pexels(834892, 1600),
    alt: "Plans techniques, mètre et outillage pour la préparation d'un projet",
  },
  /** Échange chantier / lecture de plans */
  sitePlansReview: {
    src: pexels(1216589, 1600),
    alt: "Lecture de plans sur un chantier de construction",
  },
  /** Montage / manutention d'éléments */
  siteHandling: {
    src: pexels(585419, 1600),
    alt: "Manutention d'éléments métalliques sur chantier",
  },
  /** Détail d'assemblage métallique / précision */
  metalDetail: {
    src: unsplash("photo-1455165814004-1126a7199f9b", 1200),
    alt: "Détail de soudure et d'assemblage métallique",
  },
  /** Collaboration technique */
  planningDesk: {
    src: unsplash("photo-1454165804606-c3d57bc86b40", 1200),
    alt: "Étude collaborative de documents techniques",
  },
} as const;
