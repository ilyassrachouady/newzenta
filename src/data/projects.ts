export type Project = {
  id: string;
  number: string;
  title: string;
  category: "Charpente" | "Chaudronnerie" | "Tuyauterie";
  image: string;
  alt: string;
};

/** Illustrative imagery only — not presented as completed ZENTA projects. */
export const projects: Project[] = [
  {
    id: "p1",
    number: "01",
    title: "Structure métallique",
    category: "Charpente",
    image: "/images/applications/app-01-charpente.jpg",
    alt: "Exemple illustratif — charpente et structure métallique",
  },
  {
    id: "p2",
    number: "02",
    title: "Réseau de tuyauterie",
    category: "Tuyauterie",
    image: "/images/applications/app-02-tuyauterie.jpg",
    alt: "Exemple illustratif — réseau de tuyauterie industrielle",
  },
  {
    id: "p3",
    number: "03",
    title: "Assemblage et soudure",
    category: "Chaudronnerie",
    image: "/images/applications/app-03-soudure.jpg",
    alt: "Exemple illustratif — soudure et assemblage métallique",
  },
  {
    id: "p4",
    number: "04",
    title: "Montage de structure",
    category: "Charpente",
    image: "/images/applications/app-04-montage.jpg",
    alt: "Exemple illustratif — montage de structure métallique",
  },
  {
    id: "p5",
    number: "05",
    title: "Installation technique",
    category: "Tuyauterie",
    image: "/images/applications/app-05-installation.jpg",
    alt: "Exemple illustratif — installation technique industrielle",
  },
  {
    id: "p6",
    number: "06",
    title: "Transformation métallique",
    category: "Chaudronnerie",
    image: "/images/applications/app-06-transformation.jpg",
    alt: "Exemple illustratif — transformation de pièces métalliques",
  },
];

export const projectFilters = ["Tous", "Charpente", "Chaudronnerie", "Tuyauterie"] as const;
