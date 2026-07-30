import { media } from "./media";

export const processSteps = [
  {
    number: "01",
    title: "Analyse de la demande",
    description:
      "Collecte des informations, plans, dimensions et contraintes communiqués afin de cadrer clairement le besoin et le type d'intervention attendu.",
  },
  {
    number: "02",
    title: "Proposition",
    description:
      "Préparation d'une réponse adaptée aux caractéristiques du projet, au périmètre discuté et aux éléments techniques transmis.",
  },
  {
    number: "03",
    title: "Préparation",
    description:
      "Validation des éléments nécessaires avant le lancement des travaux, puis organisation des étapes de fabrication et de montage.",
  },
  {
    number: "04",
    title: "Réalisation",
    description:
      "Exécution selon le périmètre et les conditions convenus, avec un suivi cohérent jusqu'à la finalisation de l'intervention.",
  },
] as const;

export type MeansTab = {
  id: string;
  label: string;
  title: string;
  description: string;
  points: string[];
  image: string;
  alt: string;
};

export const meansTabs: MeansTab[] = [
  {
    id: "etude",
    label: "Étude et préparation",
    title: "Étude et préparation",
    description:
      "Avant toute intervention, nous analysons votre demande, les documents transmis et les contraintes du projet pour cadrer clairement le besoin.",
    points: [
      "Lecture des plans et informations fournis",
      "Identification des contraintes communiquées",
      "Clarification du périmètre d'intervention",
      "Préparation d'une réponse adaptée",
    ],
    image: media.blueprintsTools.src,
    alt: media.blueprintsTools.alt,
  },
  {
    id: "fabrication",
    label: "Fabrication",
    title: "Fabrication",
    description:
      "Préparation et assemblage des éléments métalliques selon les besoins et informations validés avec vous.",
    points: [
      "Préparation des éléments métalliques",
      "Assemblage selon les caractéristiques validées",
      "Contrôle des pièces avant mise en œuvre",
      "Organisation des étapes de production",
    ],
    image: media.weldingCloseup.src,
    alt: media.weldingCloseup.alt,
  },
  {
    id: "montage",
    label: "Montage",
    title: "Montage",
    description:
      "Organisation des opérations de montage selon la nature du projet et les conditions du site.",
    points: [
      "Planification des opérations de montage",
      "Adaptation aux conditions du site",
      "Mise en place des éléments préparés",
      "Suivi du périmètre convenu",
    ],
    image: media.metalScaffoldStructure.src,
    alt: media.metalScaffoldStructure.alt,
  },
];
