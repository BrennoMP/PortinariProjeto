import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, Baby, Smile, BookOpen } from "lucide-react";
import bercarioImg from "@/assets/bercario.jpg";
import infantilImg from "@/assets/educacao-infantil.jpg";
import fundamentalImg from "@/assets/fundamental.jpg";

const segmentos = [
  {
    icon: Baby,
    title: "Berçário",
    subtitle: "4 meses a 3 anos",
    image: bercarioImg,
    color: "border-portinari-orange",
    description: "Nosso berçário é inspirado nas metodologias Montessori e Pikler, respeitando o desenvolvimento natural de cada bebê. Oferecemos um ambiente acolhedor, seguro e estimulante.",
    caracteristicas: [
      "Ambiente preparado com materiais naturais",
      "Respeito ao ritmo individual de cada criança",
      "Atividades sensoriais e exploratórias",
      "Integração com a natureza desde cedo",
      "Acompanhamento individualizado",
      "Alimentação saudável e nutritiva",
    ],
  },
  {
    icon: Smile,
    title: "Educação Infantil",
    subtitle: "4 e 5 anos",
    image: infantilImg,
    color: "border-success",
    description: "Na Educação Infantil, estimulamos a autonomia, criatividade e socialização através de atividades lúdicas integradas com a natureza e projetos especiais.",
    caracteristicas: [
      "Aprendizado através de projetos",
      "Atividades artísticas e culturais",
      "Exploração da natureza",
      "Desenvolvimento da autonomia",
      "Alfabetização lúdica e natural",
      "Preparação para o Ensino Fundamental",
    ],
  },
  {
    icon: BookOpen,
    title: "Ensino Fundamental I",
    subtitle: "6 a 10 anos",
    image: fundamentalImg,
    color: "border-primary",
    description: "O Ensino Fundamental I utiliza a Plataforma COC aliada a projetos especiais, formando alunos críticos, criativos e preparados para os desafios do futuro.",
    caracteristicas: [
      "Plataforma COC de excelência",
      "Projetos de Robótica e STEM",
      "Ateliê de Arte e Cultura",
      "Aulas na natureza",
      "Desenvolvimento socioemocional",
      "Preparação acadêmica sólida",
    ],
  },
];

const Segmentos = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="gradient-hero py-20 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                Nossos Segmentos
              </h1>
              <p className="text-xl text-white/90">
                Acompanhamos cada fase do desenvolvimento, do berçário ao ensino fundamental
              </p>
            </div>
          </div>
        </section>

        {/* Segmentos Detalhados */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="space-y-20">
              {segmentos.map((segmento, index) => (
                <div 
                  key={index} 
                  className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center animate-fade-in`}
                >
                  <div className="lg:w-1/2">
                    <Card className={`overflow-hidden border-t-4 ${segmento.color}`}>
                      <img 
                        src={segmento.image} 
                        alt={segmento.title}
                        className="w-full aspect-[4/3] object-cover"
                      />
                    </Card>
                  </div>
                  
                  <div className="lg:w-1/2 space-y-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted">
                      <segmento.icon className="h-8 w-8 text-primary" />
                    </div>
                    
                    <div>
                      <h2 className="text-3xl font-heading font-bold mb-2">{segmento.title}</h2>
                      <p className="text-lg text-muted-foreground font-medium">{segmento.subtitle}</p>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {segmento.description}
                    </p>
                    
                    <div>
                      <h3 className="font-heading font-semibold mb-4">Características principais:</h3>
                      <ul className="space-y-2">
                        {segmento.caracteristicas.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <ArrowRight className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-portinari-beige">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-heading font-bold mb-6">
                Matricule seu filho no Portinari
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Oferecemos bolsas de até 35% e condições especiais para novos alunos
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                  <Link to="/matriculas">
                    Quero me matricular
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="https://wa.me/5515997878556" target="_blank" rel="noopener noreferrer">
                    Agendar visita
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Segmentos;
