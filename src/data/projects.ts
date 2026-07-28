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
    image:
      "https://images.unsplash.com/photo-1519558260268-cde7e03a0152?auto=format&fit=crop&w=1600&q=80",
    alt: "Grande structure métallique industrielle en construction",
    size: "featured",
  },
  {
    id: "p2",
    number: "02",
    title: "Installation de tuyauterie technique",
    category: "Tuyauterie",
    image:
      "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1200&q=80",
    alt: "Installation de tuyauterie industrielle sur site technique",
    size: "tall",
  },
  {
    id: "p3",
    number: "03",
    title: "Fabrication métallique sur mesure",
    category: "Chaudronnerie",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
    alt: "Pièce de chaudronnerie fabriquée sur mesure",
    size: "tall",
  },
  {
    id: "p4",
    number: "04",
    title: "Ossature pour bâtiment professionnel",
    category: "Bâtiments industriels",
    image:
      "https://images.unsplash.com/photo-1590644365607-1c9a5f6f6b3c?auto=format&fit=crop&w=1800&q=80",
    alt: "Ossature métallique d'un bâtiment industriel professionnel",
    size: "wide",
  },
];
