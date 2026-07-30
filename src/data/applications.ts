import { media } from "./media";

export type Application = {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

export const applications: Application[] = [
  {
    id: "structures",
    title: "Structures et charpentes métalliques",
    description:
      "Ossatures et charpentes en acier pour projets professionnels nécessitant une structure métallique.",
    image: media.steelWarehouse.src,
    alt: media.steelWarehouse.alt,
  },
  {
    id: "batiments",
    title: "Bâtiments et extensions métalliques",
    description:
      "Bâtiments ou extensions à structure métallique, étudiés selon les dimensions et usages communiqués.",
    image: media.heroSteelHall.src,
    alt: media.heroSteelHall.alt,
  },
  {
    id: "chaudronnerie",
    title: "Éléments de chaudronnerie",
    description:
      "Pièces et assemblages métalliques réalisés par découpe, soudure et assemblage selon plans.",
    image: media.metalGrinding.src,
    alt: media.metalGrinding.alt,
  },
  {
    id: "tuyauterie",
    title: "Installations de tuyauterie",
    description:
      "Réseaux et installations de tuyauterie industrielle, pose et raccordements selon le besoin.",
    image: media.industrialPiping.src,
    alt: media.industrialPiping.alt,
  },
  {
    id: "supports",
    title: "Supports et assemblages métalliques",
    description:
      "Supports, assemblages et pièces métalliques destinés à sécuriser ou compléter une installation.",
    image: media.processPlant.src,
    alt: media.processPlant.alt,
  },
  {
    id: "surmesure",
    title: "Travaux métalliques sur mesure",
    description:
      "Demandes spécifiques étudiées au cas par cas à partir des informations et documents fournis.",
    image: media.metalDetail.src,
    alt: media.metalDetail.alt,
  },
];
