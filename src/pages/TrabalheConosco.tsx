import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Users, Heart, GraduationCap, Briefcase } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const TrabalheConosco = () => {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    area: "",
    experiencia: "",
    mensagem: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const mensagem = `Olá! Tenho interesse em trabalhar no Colégio Portinari.

Nome: ${formData.nome}
Email: ${formData.email}
Telefone: ${formData.telefone}
Área de Interesse: ${formData.area}
Experiência: ${formData.experiencia}
${formData.mensagem ? `Mensagem: ${formData.mensagem}` : ''}`;

    const whatsappUrl = `https://wa.me/5515997878556?text=${encodeURIComponent(mensagem)}`;
    window.open(whatsappUrl, '_blank');
    
    toast.success("Redirecionando para WhatsApp...", {
      description: "Envie seu currículo por lá!"
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="gradient-hero py-20 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                Trabalhe Conosco
              </h1>
              <p className="text-xl text-white/90">
                Faça parte da equipe que transforma a educação em Boituva
              </p>
            </div>
          </div>
        </section>

        {/* Por que trabalhar conosco */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-heading font-bold mb-6">
                Por que trabalhar no Portinari?
              </h2>
              <p className="text-lg text-muted-foreground">
                Somos uma escola diferenciada, que valoriza seus profissionais e investe em educação de qualidade
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-4">
                    <Users className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading font-semibold mb-2">Equipe Engajada</h3>
                  <p className="text-sm text-muted-foreground">
                    Trabalhe com profissionais apaixonados por educação
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-secondary/10 text-secondary mb-4">
                    <GraduationCap className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading font-semibold mb-2">Desenvolvimento</h3>
                  <p className="text-sm text-muted-foreground">
                    Capacitação contínua e crescimento profissional
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 text-accent mb-4">
                    <Heart className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading font-semibold mb-2">Ambiente Acolhedor</h3>
                  <p className="text-sm text-muted-foreground">
                    Cultura organizacional humanizada e respeitosa
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-success/10 text-success mb-4">
                    <Briefcase className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading font-semibold mb-2">Infraestrutura</h3>
                  <p className="text-sm text-muted-foreground">
                    8.000m² de natureza e recursos modernos
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Áreas de atuação */}
        <section className="py-16 bg-portinari-beige">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-heading font-bold mb-8 text-center">
                Oportunidades
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Professores</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Vagas para Berçário, Educação Infantil e Ensino Fundamental
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Formação em Pedagogia</li>
                      <li>• Experiência com educação infantil</li>
                      <li>• Afinidade com pedagogias ativas</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Auxiliares</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Apoio em sala e cuidados com as crianças
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Ensino médio completo</li>
                      <li>• Experiência com crianças</li>
                      <li>• Paciência e dedicação</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Coordenação</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Coordenação pedagógica e gestão educacional
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Formação em Pedagogia</li>
                      <li>• Experiência em gestão escolar</li>
                      <li>• Liderança e organização</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Áreas Diversas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      Administrativo, limpeza, manutenção e cozinha
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Diferentes níveis de formação</li>
                      <li>• Comprometimento e ética</li>
                      <li>• Trabalho em equipe</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Formulário */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-heading text-center">Candidate-se</CardTitle>
                  <p className="text-sm text-muted-foreground text-center">
                    Preencha o formulário e envie seu currículo
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="nome">Nome Completo *</Label>
                      <Input
                        id="nome"
                        required
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">E-mail *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="telefone">Telefone/WhatsApp *</Label>
                      <Input
                        id="telefone"
                        type="tel"
                        required
                        value={formData.telefone}
                        onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="area">Área de Interesse *</Label>
                      <Select required onValueChange={(value) => setFormData({ ...formData, area: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione a área" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="professor-bercario">Professor - Berçário</SelectItem>
                          <SelectItem value="professor-infantil">Professor - Educação Infantil</SelectItem>
                          <SelectItem value="professor-fundamental">Professor - Ensino Fundamental</SelectItem>
                          <SelectItem value="auxiliar">Auxiliar de Sala</SelectItem>
                          <SelectItem value="coordenacao">Coordenação Pedagógica</SelectItem>
                          <SelectItem value="administrativo">Administrativo</SelectItem>
                          <SelectItem value="outras">Outras Áreas</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="experiencia">Experiência Profissional *</Label>
                      <Textarea
                        id="experiencia"
                        rows={4}
                        required
                        value={formData.experiencia}
                        onChange={(e) => setFormData({ ...formData, experiencia: e.target.value })}
                        placeholder="Descreva brevemente sua experiência profissional"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="mensagem">Mensagem (opcional)</Label>
                      <Textarea
                        id="mensagem"
                        rows={3}
                        value={formData.mensagem}
                        onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                        placeholder="Por que você quer fazer parte do Portinari?"
                      />
                    </div>

                    <div className="bg-muted p-4 rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        Após enviar este formulário, você será redirecionado ao WhatsApp onde poderá enviar seu currículo em PDF.
                      </p>
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      Enviar candidatura
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TrabalheConosco;
