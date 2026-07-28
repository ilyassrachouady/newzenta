export type Service = {
  id: string;
  number: string;
  title: string;
  description: string;
  capabilities: string[];
  image: string;
  alt: string;
};

export const services: Service[] = [
  {
    id: "charpente",
    number: "01",
    title: "Charpente métallique",
    description:
      "Conception, fabrication et montage de structures métalliques adaptées aux bâtiments industriels, commerciaux et techniques.",
    capabilities: [
      "Ossatures métalliques",
      "Hangars et bâtiments industriels",
      "Extensions",
      "Passerelles et supports",
      "Montage sur site",
    ],
    image:
      "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1600&q=80",
    alt: "Charpente métallique en cours de montage sur un chantier industriel",
  },
  {
    id: "chaudronnerie",
    number: "02",
    title: "Chaudronnerie industrielle",
    description:
      "Fabrication et assemblage d'éléments métalliques sur mesure pour répondre aux contraintes spécifiques de chaque installation.",
    capabilities: [
      "Cuves et réservoirs",
      "Trémies",
      "Gaines",
      "Supports métalliques",
      "Pièces sur mesure",
    ],
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1600&q=80",
    alt: "Chaudronnier soudant une pièce métallique dans un atelier industriel",
  },
  {
    id: "tuyauterie",
    number: "03",
    title: "Tuyauterie industrielle",
    description:
      "Installation et assemblage de réseaux de tuyauterie destinés aux environnements industriels et techniques.",
    capabilities: [
      "Réseaux industriels",
      "Assemblage et soudage",
      "Supports de tuyauterie",
      "Maintenance et adaptation",
      "Installation sur site",
    ],
    image:
      "https://images.unsplash.com/photo-1590274853856-f22d5ee3d228?auto=format&fit=crop&w=1600&q=80",
    alt: "Réseau de tuyauterie industrielle dans une installation technique",
  },
];
