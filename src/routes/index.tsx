import { createFileRoute } from "@tanstack/react-router";
import { company } from "@/config/company";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Intro } from "@/components/site/Intro";
import { Services } from "@/components/site/Services";
import { FeaturedVisual } from "@/components/site/FeaturedVisual";
import { Process } from "@/components/site/Process";
import { Projects } from "@/components/site/Projects";
import { WhyUs } from "@/components/site/WhyUs";
import { Sectors } from "@/components/site/Sectors";
import { ContactCTA } from "@/components/site/ContactCTA";
import { ContactForm } from "@/components/site/ContactForm";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

const title = `Construction Métallique au Maroc | Charpente, Chaudronnerie et Tuyauterie — ${company.name}`;
const description =
  "Entreprise de construction métallique spécialisée en charpente métallique, chaudronnerie et tuyauterie industrielle au Maroc. Demandez l'étude de votre projet.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "keywords", content: "construction métallique Maroc, charpente métallique Maroc, chaudronnerie industrielle Maroc, tuyauterie industrielle Maroc, structure métallique, hangar métallique, fabrication métallique" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="relative min-h-screen bg-industrial text-offwhite">
      <Header />
      <Hero />
      <Intro />
      <Services />
      <FeaturedVisual />
      <Process />
      <Projects />
      <WhyUs />
      <Sectors />
      <ContactCTA />
      <ContactForm />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
