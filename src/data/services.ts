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
    image: "https://loremflickr.com/1600/1200/steel,framework,construction/all?lock=11",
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
    image: "https://loremflickr.com/1600/1200/welding,metal,fabrication/all?lock=22",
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
    image: "https://loremflickr.com/1600/1200/pipeline,industrial,pipes/all?lock=33",
    alt: "Réseau de tuyauterie industrielle dans une installation technique",
  },
];
