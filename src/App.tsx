import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { OrderNotice } from "./components/OrderNotice";
import { Services } from "./components/Services";
import { VideoSection } from "./components/VideoSection";
import { Visit } from "./components/Visit";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { site } from "./content/site";

export function App() {
  return (
    <div className="min-h-screen bg-ink-950 text-cream">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo">
        <Hero
          hero={site.hero}
          logo={site.logo}
          whatsappNumber={site.whatsappNumber}
        />
        <OrderNotice />
        <Services services={site.services} />
        <Gallery gallery={site.gallery} />
        <About about={site.about} />
        <HowItWorks note={site.arrivalNote} />
        <VideoSection video={site.video} />
        <Visit visit={site.visit} />
      </main>

      <Footer businessName={site.businessName} tagline={site.tagline} instagramUrl={site.instagramUrl} />
      <WhatsAppButton number={site.whatsappNumber} />
    </div>
  );
}
