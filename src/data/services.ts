import { media } from "./media";

export type Service = {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  tagline: string;
  description: string;
  scope: string[];
  image: string;
  alt: string;
};

export const services: Service[] = [
  {
    id: "charpente",
    number: "01",
    title: "Charpente métallique",
    shortLabel: "Charpente métallique",
    tagline: "Structures et ossatures en acier",
    description:
      "Nous étudions et réalisons des structures métalliques pour bâtiments, extensions et installations professionnelles — ossatures, charpentes et éléments porteurs adaptés à votre besoin.",
    scope: [
      "Ossatures et charpentes métalliques",
      "Bâtiments et extensions à structure acier",
      "Éléments porteurs et supports structurels",
    ],
    image: media.steelWarehouse.src,
    alt: media.steelWarehouse.alt,
  },
  {
    id: "chaudronnerie",
    number: "02",
    title: "Chaudronnerie industrielle",
    shortLabel: "Chaudronnerie",
    tagline: "Transformation et assemblage du métal",
    description:
      "Nous réalisons la transformation, le découpage, le soudage et l'assemblage de pièces métalliques selon les plans et caractéristiques que vous nous communiquez.",
    scope: [
      "Découpe et préparation des pièces",
      "Soudage et assemblage métallique",
      "Éléments et pièces selon plans transmis",
    ],
    image: media.weldingCloseup.src,
    alt: media.weldingCloseup.alt,
  },
  {
    id: "tuyauterie",
    number: "03",
    title: "Tuyauterie industrielle",
    shortLabel: "Tuyauterie industrielle",
    tagline: "Réseaux et installations de tuyauterie",
    description:
      "Nous intervenons sur des projets de tuyauterie industrielle : pose, assemblage et adaptation de réseaux selon la nature du projet et les exigences du site.",
    scope: [
      "Assemblage et pose de réseaux",
      "Supports et raccordements métalliques",
      "Adaptations selon contraintes du site",
    ],
    image: media.industrialPiping.src,
    alt: media.industrialPiping.alt,
  },
];
