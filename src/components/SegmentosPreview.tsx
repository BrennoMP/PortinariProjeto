import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import bercarioImg from "@/assets/bercario.jpg";
import infantilImg from "@/assets/educacao-infantil.jpg";
import fundamentalImg from "@/assets/fundamental.jpg";

const segmentos = [
  {
    title: "Berçário",
    subtitle: "4 meses a 3 anos",
    description: "Inspirado em Montessori e Pikler, com respeito ao desenvolvimento natural de cada criança.",
    image: bercarioImg,
    color: "border-portinari-orange",
  },
  {
    title: "Educação Infantil",
    subtitle: "4 e 5 anos",
    description: "Aprendizado lúdico e exploratório, preparando para as próximas fases com autonomia.",
    image: infantilImg,
    color: "border-success",
  },
  {
    title: "Ensino Fundamental I",
    subtitle: "6 a 10 anos",
    description: "Plataforma COC integrada, projetos especiais e formação integral do aluno.",
    image: fundamentalImg,
    color: "border-primary",
  },
];

const SegmentosPreview = () => {
  return (
    <section className="py-20 bg-portinari-beige">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Nossos Segmentos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Do berçário ao ensino fundamental, acompanhamos cada fase do desenvolvimento
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {segmentos.map((segmento, index) => (
            <Card 
              key={index} 
              className={`overflow-hidden border-t-4 ${segmento.color} hover:shadow-xl transition-all duration-300 animate-fade-in`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={segmento.image} 
                  alt={segmento.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <div className="mb-2">
                  <h3 className="font-heading font-bold text-xl mb-1">{segmento.title}</h3>
                  <p className="text-sm text-muted-foreground font-medium">{segmento.subtitle}</p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {segmento.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" variant="default">
            <Link to="/segmentos">
              Conhecer todos os segmentos
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SegmentosPreview;
