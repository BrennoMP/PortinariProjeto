import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-portinari.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-portinari-dark-green/90 to-portinari-dark-green/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl animate-fade-in">
          <div className="inline-block mb-4 px-4 py-2 bg-accent rounded-full">
            <span className="text-accent-foreground font-semibold text-sm">Matrículas Abertas 2025</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
            A única escola-chácara de Boituva
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
            8.000m² de vivência e exploração. Educação integrada com a natureza, do berçário ao ensino fundamental.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="gradient-warm text-white font-semibold shadow-lg hover:shadow-xl transition-all">
              <Link to="/matriculas">
                Matricule-se agora
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            
            <Button asChild size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white hover:text-portinari-green backdrop-blur-sm">
              <a href="https://wa.me/5515997878556" target="_blank" rel="noopener noreferrer">
                Agende uma visita
              </a>
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="text-3xl font-bold text-white mb-1">8.000m²</div>
              <div className="text-sm text-white/80">de área verde</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="text-3xl font-bold text-white mb-1">4 meses</div>
              <div className="text-sm text-white/80">idade mínima</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="text-3xl font-bold text-white mb-1">35%</div>
              <div className="text-sm text-white/80">bolsa disponível</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
