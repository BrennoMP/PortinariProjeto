import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-20 gradient-hero">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="inline-block mb-4 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
            <span className="font-semibold text-sm">Condições Especiais</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
            Bolsa de até 35% para novos alunos
          </h2>
          
          <p className="text-xl mb-4 text-white/90">
            Material didático em até 12x sem juros
          </p>
          
          <p className="text-lg mb-10 text-white/80 max-w-2xl mx-auto">
            Aproveite nossas condições especiais e garanta a matrícula do seu filho na melhor escola-chácara de Boituva
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-portinari-green hover:bg-white/90 font-semibold shadow-lg">
              <Link to="/matriculas">
                Quero me matricular
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            
            <Button asChild size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white hover:text-portinari-green backdrop-blur-sm">
              <a href="https://wa.me/5515997878556" target="_blank" rel="noopener noreferrer">
                <Calendar className="mr-2 h-5 w-5" />
                Agendar visita
              </a>
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-4xl font-bold mb-2">35%</div>
              <div className="text-sm text-white/80">de bolsa de estudo disponível</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="text-4xl font-bold mb-2">12x</div>
              <div className="text-sm text-white/80">sem juros no material didático</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
