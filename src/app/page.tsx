import Header from "@/components/gold-one/Header";
import Hero from "@/components/gold-one/Hero";
import Features from "@/components/gold-one/Features";
import Documentation from "@/components/gold-one/Documentation";
import FAQ from "@/components/gold-one/FAQ";
import Pricing from "@/components/gold-one/Pricing";
import Testimonials from "@/components/gold-one/Testimonials";
import Contact from "@/components/gold-one/Contact";
import Footer from "@/components/gold-one/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Features />
      <Testimonials />
      <Documentation />
      <FAQ />
      <Pricing />
      <Contact />
      <Footer />
    </main>
  );
}
