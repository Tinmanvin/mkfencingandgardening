import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Services } from "@/components/Services";
import { Gallery } from "@/components/Gallery";
import { WhyMatt } from "@/components/WhyMatt";
import { Reviews } from "@/components/Reviews";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="relative">
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Gallery />
        <WhyMatt />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
