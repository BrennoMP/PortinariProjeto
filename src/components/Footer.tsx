import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-portinari-beige border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="space-y-4">
            <img src={logo} alt="Colégio Portinari" className="h-16 w-auto" />
            <p className="text-sm text-muted-foreground">
              A única escola-chácara de Boituva. 8.000m² de vivência e exploração integrada com a natureza.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="font-heading font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li><Link to="/escola" className="text-sm text-muted-foreground hover:text-primary transition-colors">A Escola</Link></li>
              <li><Link to="/segmentos" className="text-sm text-muted-foreground hover:text-primary transition-colors">Segmentos</Link></li>
              <li><Link to="/projetos" className="text-sm text-muted-foreground hover:text-primary transition-colors">Projetos</Link></li>
              <li><Link to="/matriculas" className="text-sm text-muted-foreground hover:text-primary transition-colors">Matrículas</Link></li>
              <li><Link to="/blog" className="text-sm text-muted-foreground hover:text-primary transition-colors">Blog</Link></li>
              <li><Link to="/trabalhe-conosco" className="text-sm text-muted-foreground hover:text-primary transition-colors">Trabalhe Conosco</Link></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-heading font-semibold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Rua Bruna Venturini Vercellino, 131<br />Boituva/SP</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <a href="tel:1533634057" className="hover:text-primary transition-colors">(15) 3363-4057</a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <a href="tel:15997878556" className="hover:text-primary transition-colors">(15) 99787-8556</a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <a href="mailto:atendimento@portinariboituva.com.br" className="hover:text-primary transition-colors">
                  atendimento@portinariboituva.com.br
                </a>
              </li>
            </ul>
          </div>

          {/* Redes Sociais */}
          <div>
            <h3 className="font-heading font-semibold mb-4">Redes Sociais</h3>
            <a
              href="https://www.instagram.com/colegioportinariboituva?igsh=aHg0dW44dWQxdnFu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Instagram className="h-5 w-5" />
              <span>@colegioportinariboituva</span>
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Colégio Portinari. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
