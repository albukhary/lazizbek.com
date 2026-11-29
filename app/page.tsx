import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Pipeline } from "@/components/sections/Pipeline";
import { Certifications } from "@/components/sections/Certifications";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Pipeline />
        <Certifications />
      </main>
      <Footer />
    </>
  );
}
