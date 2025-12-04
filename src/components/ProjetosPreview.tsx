import { Link } from "react-router-dom";
import { ArrowRight, Cpu, Book, Palette, Sprout, ChefHat, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const projetos = [
  {
    icon: Cpu,
    title: "Robótica",
    description: "Desenvolvimento do raciocínio lógico e criatividade através da tecnologia.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Palette,
    title: "Ateliê de Arte",
    description: "Expressão artística inspirada em Candido Portinari e grandes mestres.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Sprout,
    title: "Vivência na Natureza",
    description: "Exploração, descobertas e conexão com o meio ambiente.",
    color: "bg-portinari-green/10 text-portinari-green",
  },
  {
    icon: Book,
    title: "Contação de História",
    description: "Estímulo à imaginação, linguagem e amor pela leitura.",
    color: "bg-portinari-red/10 text-portinari-red",
  },
  {
    icon: ChefHat,
    title: "Culinária",
    description: "Aprendizado prático, nutricional e desenvolvimento de habilidades.",
    color: "bg-portinari-orange/10 text-portinari-orange",
  },
  {
    icon: Music,
    title: "Musicalização",
    description: "Desenvolvimento sensorial e expressão através da música.",
    color: "bg-success/10 text-success",
  },
];

const ProjetosPreview = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Projetos Educacionais
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experiências que enriquecem o aprendizado e desenvolvem múltiplas habilidades
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projetos.map((projeto, index) => (
            <Card 
              key={index} 
              className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <CardContent className="p-6">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-lg ${projeto.color} mb-4`}>
                  <projeto.icon className="h-7 w-7" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{projeto.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{projeto.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" variant="default">
            <Link to="/projetos">
              Ver todos os projetos
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjetosPreview;
