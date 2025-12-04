import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Calendar, FileText, Gift } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const Matriculas = () => {
  const [formData, setFormData] = useState({
    nomePai: "",
    telefone: "",
    email: "",
    nomeAluno: "",
    idade: "",
    segmento: "",
    mensagem: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Criar mensagem para WhatsApp
    const mensagem = `Olá! Tenho interesse em matricular meu filho(a) no Colégio Portinari.

Nome do Responsável: ${formData.nomePai}
Telefone: ${formData.telefone}
Email: ${formData.email}
Nome do Aluno: ${formData.nomeAluno}
Idade: ${formData.idade}
Segmento de Interesse: ${formData.segmento}
${formData.mensagem ? `Mensagem: ${formData.mensagem}` : ''}`;

    const whatsappUrl = `https://wa.me/5515997878556?text=${encodeURIComponent(mensagem)}`;
    window.open(whatsappUrl, '_blank');
    
    toast.success("Redirecionando para WhatsApp...", {
      description: "Em breve entraremos em contato!"
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="gradient-warm py-20 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-block mb-4 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
                <span className="font-semibold text-sm">Matrículas Abertas 2025</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                Garanta a vaga do seu filho
              </h1>
              <p className="text-xl text-white/90">
                Bolsa de até 35% e material em até 12x sem juros
              </p>
            </div>
          </div>
        </section>

        {/* Benefícios */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <Card className="border-t-4 border-success">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-success/10 text-success mb-4">
                    <Gift className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading font-semibold mb-2">Bolsa de 35%</h3>
                  <p className="text-sm text-muted-foreground">Para novos alunos do 1º ano</p>
                </CardContent>
              </Card>
              
              <Card className="border-t-4 border-accent">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent mb-4">
                    <FileText className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading font-semibold mb-2">Material em 12x</h3>
                  <p className="text-sm text-muted-foreground">Sem juros no cartão</p>
                </CardContent>
              </Card>
              
              <Card className="border-t-4 border-primary">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading font-semibold mb-2">Agende uma visita</h3>
                  <p className="text-sm text-muted-foreground">Conheça nossa estrutura</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Formulário e Informações */}
        <section className="py-20 bg-portinari-beige">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Formulário */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-heading">Pré-Matrícula Online</CardTitle>
                  <p className="text-sm text-muted-foreground">Preencha o formulário e entraremos em contato</p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="nomePai">Nome do Responsável *</Label>
                      <Input
                        id="nomePai"
                        required
                        value={formData.nomePai}
                        onChange={(e) => setFormData({ ...formData, nomePai: e.target.value })}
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
                      <Label htmlFor="nomeAluno">Nome do Aluno *</Label>
                      <Input
                        id="nomeAluno"
                        required
                        value={formData.nomeAluno}
                        onChange={(e) => setFormData({ ...formData, nomeAluno: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="idade">Idade do Aluno *</Label>
                      <Input
                        id="idade"
                        required
                        value={formData.idade}
                        onChange={(e) => setFormData({ ...formData, idade: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="segmento">Segmento de Interesse *</Label>
                      <Select required onValueChange={(value) => setFormData({ ...formData, segmento: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o segmento" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bercario">Berçário (4 meses a 3 anos)</SelectItem>
                          <SelectItem value="infantil">Educação Infantil (4 e 5 anos)</SelectItem>
                          <SelectItem value="fundamental">Ensino Fundamental I (6 a 10 anos)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="mensagem">Mensagem (opcional)</Label>
                      <Textarea
                        id="mensagem"
                        rows={4}
                        value={formData.mensagem}
                        onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      Enviar solicitação
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Informações */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl font-heading">Documentos Necessários</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {[
                        "Certidão de Nascimento (cópia)",
                        "RG e CPF do aluno (se houver)",
                        "RG e CPF dos responsáveis",
                        "Comprovante de residência",
                        "Cartão de vacinação atualizado",
                        "Declaração de transferência (se aplicável)",
                        "Foto 3x4 recente",
                      ].map((doc, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0 text-success" />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl font-heading">Condições Especiais</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Bolsa de Estudo</h4>
                      <p className="text-sm text-muted-foreground">
                        Até 35% de desconto para novos alunos ingressando no 1º ano do Ensino Fundamental.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Material Didático</h4>
                      <p className="text-sm text-muted-foreground">
                        Parcelamento em até 12x sem juros no cartão de crédito. Material COC de alta qualidade incluso.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Agendamento de Prova</h4>
                      <p className="text-sm text-muted-foreground">
                        Para alunos do Ensino Fundamental, agende a prova de nivelamento através do nosso WhatsApp.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-primary text-primary-foreground">
                  <CardContent className="p-6 text-center">
                    <p className="font-semibold mb-2">Dúvidas sobre matrículas?</p>
                    <p className="text-sm mb-4 opacity-90">Entre em contato conosco</p>
                    <Button asChild variant="secondary" size="lg" className="w-full">
                      <a href="https://wa.me/5515997878556" target="_blank" rel="noopener noreferrer">
                        WhatsApp: (15) 99787-8556
                      </a>
                    </Button>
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

export default Matriculas;
