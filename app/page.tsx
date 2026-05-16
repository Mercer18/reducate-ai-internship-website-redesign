import { About } from "@/components/about";
import { Campus } from "@/components/campus";
import { CTA } from "@/components/cta";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Programs } from "@/components/programs";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Features />
      <Campus />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}

