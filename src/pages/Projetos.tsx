import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Cpu, Book, Palette, Sprout, ChefHat, Music, PartyPopper, Microscope } from "lucide-react";
import roboticaImg from "@/assets/robotica.jpg";
import naturezaImg from "@/assets/natureza.jpg";

const projetos = [
  {
    icon: Cpu,
    title: "Robótica",
    description: "Introdução ao pensamento computacional e robótica educacional, desenvolvendo raciocínio lógico, criatividade e trabalho em equipe através de projetos práticos.",
    objetivos: ["Raciocínio lógico", "Trabalho em equipe", "Resolução de problemas", "Criatividade tecnológica"],
    image: roboticaImg,
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Book,
    title: "Contação de História",
    description: "Momentos mágicos de leitura e dramatização, estimulando a imaginação, linguagem oral e o amor pelos livros desde a primeira infância.",
    objetivos: ["Desenvolvimento da linguagem", "Imaginação", "Concentração", "Amor pela leitura"],
    color: "bg-portinari-red/10 text-portinari-red",
  },
  {
    icon: Palette,
    title: "Ateliê de Arte",
    description: "Espaço de criação inspirado em Candido Portinari e grandes artistas. Experimentação com diversas técnicas, materiais e expressões artísticas.",
    objetivos: ["Expressão criativa", "Coordenação motora", "Sensibilidade estética", "Autoconhecimento"],
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Sprout,
    title: "Vivência e Exploração na Natureza",
    description: "Aprendizado ao ar livre nos 8.000m² da escola-chácara. Descobertas, observação de plantas e animais, consciência ambiental e conexão com a terra.",
    objetivos: ["Consciência ambiental", "Descobertas científicas", "Respeito à natureza", "Desenvolvimento sensorial"],
    image: naturezaImg,
    color: "bg-portinari-green/10 text-portinari-green",
  },
  {
    icon: ChefHat,
    title: "Culinária",
    description: "Atividades culinárias que ensinam matemática, ciências, nutrição e autonomia. Preparação de receitas saudáveis com produtos da horta.",
    objetivos: ["Autonomia", "Educação nutricional", "Matemática prática", "Trabalho colaborativo"],
    color: "bg-portinari-orange/10 text-portinari-orange",
  },
  {
    icon: Music,
    title: "Musicalização",
    description: "Desenvolvimento da sensibilidade musical através de canções, instrumentos e movimento. Estímulo à expressão, ritmo e coordenação.",
    objetivos: ["Desenvolvimento auditivo", "Expressão corporal", "Coordenação motora", "Socialização"],
    color: "bg-success/10 text-success",
  },
  {
    icon: PartyPopper,
    title: "Aniversários Montessori",
    description: "Celebrações especiais seguindo a tradição Montessori, marcando o crescimento e as conquistas de cada criança de forma significativa e afetuosa.",
    objetivos: ["Valorização individual", "Consciência temporal", "Comunidade", "Autoestima"],
    color: "bg-portinari-gray/50 text-portinari-dark-red",
  },
  {
    icon: Microscope,
    title: "Integração com a Natureza",
    description: "Observação, experimentação e cuidado com plantas e animais. Horta pedagógica, compostagem e projetos de sustentabilidade.",
    objetivos: ["Sustentabilidade", "Responsabilidade", "Ciências naturais", "Cuidado com o meio"],
    color: "bg-portinari-lime/10 text-portinari-dark-green",
  },
];

const Projetos = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="gradient-hero py-20 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                Projetos Educacionais
              </h1>
              <p className="text-xl text-white/90">
                Experiências transformadoras que desenvolvem múltiplas habilidades
              </p>
            </div>
          </div>
        </section>

        {/* Introdução */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-lg text-muted-foreground leading-relaxed">
                No Colégio Portinari, acreditamos que a educação vai além dos conteúdos tradicionais. Nossos projetos especiais enriquecem o currículo, desenvolvendo habilidades essenciais para o século XXI.
              </p>
            </div>
          </div>
        </section>

        {/* Grade de Projetos */}
        <section className="pb-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projetos.map((projeto, index) => (
                <Card 
                  key={index} 
                  className="hover:shadow-xl transition-all duration-300 animate-fade-in overflow-hidden"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {projeto.image && (
                    <div className="aspect-[16/9] overflow-hidden">
                      <img 
                        src={projeto.image} 
                        alt={projeto.title}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <CardContent className="p-8">
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-lg ${projeto.color} mb-4`}>
                      <projeto.icon className="h-7 w-7" />
                    </div>
                    <h3 className="font-heading font-bold text-2xl mb-4">{projeto.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {projeto.description}
                    </p>
                    <div>
                      <h4 className="font-semibold text-sm mb-3">Objetivos de desenvolvimento:</h4>
                      <div className="flex flex-wrap gap-2">
                        {projeto.objetivos.map((objetivo, i) => (
                          <span 
                            key={i} 
                            className="text-xs bg-muted px-3 py-1 rounded-full text-muted-foreground"
                          >
                            {objetivo}
                          </span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Projetos;
