import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Diferenciais from "@/components/Diferenciais";
import SegmentosPreview from "@/components/SegmentosPreview";
import ProjetosPreview from "@/components/ProjetosPreview";
import CTASection from "@/components/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Diferenciais />
        <SegmentosPreview />
        <ProjetosPreview />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
