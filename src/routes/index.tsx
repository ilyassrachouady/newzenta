import { createFileRoute } from "@tanstack/react-router";
import { company } from "@/config/company";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Intro } from "@/components/site/Intro";
import { Services } from "@/components/site/Services";
import { Means } from "@/components/site/Means";
import { Applications } from "@/components/site/Applications";
import { Process } from "@/components/site/Process";
import { Projects } from "@/components/site/Projects";
import { TechnicalDetail } from "@/components/site/TechnicalDetail";
import { ContactCTA } from "@/components/site/ContactCTA";
import { ContactForm } from "@/components/site/ContactForm";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { MobileBottomBar } from "@/components/site/MobileBottomBar";
import { MobileUiProvider } from "@/components/site/mobile-ui";

const title = `Construction Métallique | Charpente, Chaudronnerie et Tuyauterie — ${company.name}`;
const description =
  "ZENTA accompagne les projets professionnels en construction métallique, chaudronnerie et tuyauterie. Demandez l'étude de votre projet.";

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
      {
        name: "keywords",
        content:
          "construction métallique Maroc, charpente métallique, chaudronnerie industrielle, tuyauterie industrielle, structure métallique, ZENTA",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <MobileUiProvider>
      <main className="relative min-h-screen overflow-x-clip bg-white pb-[calc(4.75rem+env(safe-area-inset-bottom))] text-ink md:pb-0">
        <Header />
        <Hero />
        <Intro />
        <Services />
        <Means />
        <Applications />
        <Process />
        <Projects />
        <TechnicalDetail />
        <ContactCTA />
        <ContactForm />
        <Footer />
        <WhatsAppButton />
        <MobileBottomBar />
      </main>
    </MobileUiProvider>
  );
}
