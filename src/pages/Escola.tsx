import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Heart } from "lucide-react";

const Escola = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="gradient-hero py-20 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                Sobre o Colégio Portinari
              </h1>
              <p className="text-xl text-white/90">
                A única escola-chácara de Boituva, onde educação e natureza se encontram
              </p>
            </div>
          </div>
        </section>

        {/* Nossa História */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-heading font-bold mb-6 text-center">Nossa História</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
                <p className="mb-4">
                  O Colégio Portinari nasceu do sonho de criar um espaço educacional único, onde as crianças pudessem crescer em harmonia com a natureza. Localizado em Boituva/SP, somos a única escola-chácara da região, oferecendo mais de 8.000m² de área verde para exploração e aprendizado.
                </p>
                <p className="mb-4">
                  Nossa proposta pedagógica une o melhor da educação tradicional, através da Plataforma COC, com metodologias inovadoras inspiradas em Montessori e Pikler. Acreditamos que cada criança é única e merece um ambiente que respeite seu ritmo e estimule seu potencial.
                </p>
                <p>
                  Inspirados pelo legado de Candido Portinari, valorizamos a arte, a cultura e a conexão com nossas raízes, preparando alunos não apenas academicamente, mas integralmente para a vida.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Missão, Visão e Valores */}
        <section className="py-20 bg-portinari-beige">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-heading font-bold mb-12 text-center">Missão, Visão e Valores</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <Card className="border-t-4 border-primary">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <Target className="h-8 w-8" />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-4">Missão</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Proporcionar uma educação de excelência integrada com a natureza, desenvolvendo alunos críticos, criativos e conscientes de seu papel na sociedade.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-secondary">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 text-secondary mb-4">
                    <Eye className="h-8 w-8" />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-4">Visão</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Ser referência em educação inovadora, reconhecida pela formação integral de cidadãos comprometidos com o meio ambiente e a transformação social.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-accent">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-4">
                    <Heart className="h-8 w-8" />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-4">Valores</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Respeito, autonomia, criatividade, sustentabilidade, excelência acadêmica e desenvolvimento integral do ser humano.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Infraestrutura */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-heading font-bold mb-6">Nossa Infraestrutura</h2>
              <p className="text-lg text-muted-foreground mb-12">
                Espaços pensados para o desenvolvimento integral das crianças
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Área Verde</h3>
                    <p className="text-sm text-muted-foreground">8.000m² de natureza preservada para exploração e vivência</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Salas Montessori</h3>
                    <p className="text-sm text-muted-foreground">Ambientes preparados com materiais pedagógicos de qualidade</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Laboratório de Robótica</h3>
                    <p className="text-sm text-muted-foreground">Espaço equipado para projetos STEM e tecnologia educacional</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Ateliê de Arte</h3>
                    <p className="text-sm text-muted-foreground">Espaço criativo inspirado em grandes artistas como Portinari</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Horta Pedagógica</h3>
                    <p className="text-sm text-muted-foreground">Aprendizado sobre cultivo, sustentabilidade e alimentação saudável</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Espaços Multifuncionais</h3>
                    <p className="text-sm text-muted-foreground">Áreas para música, culinária, contação de histórias e mais</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Escola;
