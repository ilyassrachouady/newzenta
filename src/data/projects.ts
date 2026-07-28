export type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  size: "featured" | "tall" | "wide" | "square";
};

export const projects: Project[] = [
  {
    id: "p1",
    number: "01",
    title: "Structure métallique industrielle",
    category: "Charpente",
    image: "https://loremflickr.com/1600/1000/steel,structure,warehouse/all?lock=101",
    alt: "Grande structure métallique industrielle en construction",
    size: "featured",
  },
  {
    id: "p2",
    number: "02",
    title: "Installation de tuyauterie technique",
    category: "Tuyauterie",
    image: "https://loremflickr.com/1000/1400/industrial,pipes,plant/all?lock=102",
    alt: "Installation de tuyauterie industrielle sur site technique",
    size: "tall",
  },
  {
    id: "p3",
    number: "03",
    title: "Fabrication métallique sur mesure",
    category: "Chaudronnerie",
    image: "https://loremflickr.com/1000/1400/metal,fabrication,workshop/all?lock=103",
    alt: "Pièce de chaudronnerie fabriquée sur mesure",
    size: "tall",
  },
  {
    id: "p4",
    number: "04",
    title: "Ossature pour bâtiment professionnel",
    category: "Bâtiments industriels",
    image: "https://loremflickr.com/1800/1000/steel,building,construction/all?lock=104",
    alt: "Ossature métallique d'un bâtiment industriel professionnel",
    size: "wide",
  },
];
