import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { SpeedField } from "@/components/Fx";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { ScrollFx } from "@/components/ScrollFx";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <ScrollFx />
      {/* whole-page backdrop: faint dithered speed lines, fixed behind everything */}
      <div aria-hidden className="fx-only pointer-events-none fixed inset-0 z-0">
        <SpeedField focus={[0.5, 0.42]} density={96} inner={0.22} boil={2} speed={0.6} pxSize={3} maxPixelCount={1280 * 720} colorFront="rgba(20,20,20,0.13)" className="h-full w-full" />
      </div>
      <Nav />
      <main id="main" className="relative z-[1]">
        <Hero />
        <Services />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
