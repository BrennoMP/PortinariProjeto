import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock } from "lucide-react";

const articles = [
  {
    title: "A importância da educação ao ar livre",
    excerpt: "Descubra como o contato com a natureza contribui para o desenvolvimento integral das crianças.",
    date: "15 de Novembro, 2024",
    readTime: "5 min",
    category: "Pedagogia",
  },
  {
    title: "Metodologia Montessori: princípios e benefícios",
    excerpt: "Entenda os fundamentos da pedagogia Montessori e como aplicamos em nosso berçário.",
    date: "10 de Novembro, 2024",
    readTime: "7 min",
    category: "Educação Infantil",
  },
  {
    title: "Sustentabilidade na educação infantil",
    excerpt: "Como ensinamos práticas sustentáveis através da horta pedagógica e projetos ambientais.",
    date: "5 de Novembro, 2024",
    readTime: "6 min",
    category: "Meio Ambiente",
  },
  {
    title: "Robótica educacional: preparando para o futuro",
    excerpt: "Os benefícios da robótica no desenvolvimento do raciocínio lógico e criatividade.",
    date: "1 de Novembro, 2024",
    readTime: "5 min",
    category: "Tecnologia",
  },
  {
    title: "A arte de Candido Portinari na educação",
    excerpt: "Como a obra do artista que inspira nosso nome influencia nossos projetos de arte.",
    date: "28 de Outubro, 2024",
    readTime: "4 min",
    category: "Arte e Cultura",
  },
  {
    title: "Alimentação saudável na escola",
    excerpt: "A importância de uma nutrição balanceada no desenvolvimento infantil.",
    date: "25 de Outubro, 2024",
    readTime: "5 min",
    category: "Saúde",
  },
];

const Blog = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="gradient-hero py-20 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                Blog Portinari
              </h1>
              <p className="text-xl text-white/90">
                Conteúdos sobre educação, desenvolvimento infantil e inovação pedagógica
              </p>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article, index) => (
                <Card 
                  key={index} 
                  className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in cursor-pointer"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                        {article.category}
                      </span>
                    </div>
                    
                    <h3 className="font-heading font-bold text-xl mb-3 leading-tight">
                      {article.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {article.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-muted-foreground">
                Em breve, mais conteúdos sobre educação e desenvolvimento infantil
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
