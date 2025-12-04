import { Leaf, GraduationCap, Heart, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const diferenciais = [
  {
    icon: Leaf,
    title: "Integração com a Natureza",
    description: "8.000m² de área verde para exploração, vivência e aprendizado ao ar livre.",
    color: "text-portinari-green",
  },
  {
    icon: GraduationCap,
    title: "Plataforma COC",
    description: "Material didático de excelência com metodologia moderna e tecnologia educacional.",
    color: "text-primary",
  },
  {
    icon: Heart,
    title: "Pedagogia Montessori/Pikler",
    description: "Respeito ao desenvolvimento natural da criança com ambiente preparado e acolhedor.",
    color: "text-accent",
  },
  {
    icon: Sparkles,
    title: "Projetos Especiais",
    description: "Robótica, arte, culinária, musicalização e muito mais para desenvolvimento integral.",
    color: "text-success",
  },
];

const Diferenciais = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Por que escolher o Portinari?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Uma proposta pedagógica única que une tradição, inovação e natureza
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {diferenciais.map((item, index) => (
            <Card 
              key={index} 
              className="border-2 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4 ${item.color}`}>
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Diferenciais;
