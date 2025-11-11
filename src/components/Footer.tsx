import { MapPin, Phone, Mail, Clock, Instagram } from "lucide-react";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Sobre */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.png" alt="Lopes Casa das Esquadrias" className="h-10 w-10 brightness-0 invert" />
              <span className="font-semibold text-lg">Lopes Esquadrias</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              A arte de abrir e fechar com qualidade! Fabricação artesanal de esquadrias de alumínio.
            </p>
          </div>

          {/* Navegação */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Navegação</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("inicio")}
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("sobre")}
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                >
                  Sobre
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("servicos")}
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                >
                  Serviços
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contato")}
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                >
                  Contato
                </button>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a
                  href="https://wa.me/5511986113020"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  (11) 98611-3020
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:esquadriaslopes@gmail.com"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  esquadriaslopes@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/80">
                  Rua Serafim Luiz Martins, 102<br />
                  Centro - Embu Guaçu, SP
                </span>
              </li>
            </ul>
          </div>

          {/* Horário e Redes */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Horário</h3>
            <div className="flex items-start gap-2 text-sm mb-6">
              <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span className="text-primary-foreground/80">
                Segunda à sexta<br />
                08h às 17h
              </span>
            </div>
            <h3 className="font-semibold text-lg mb-4">Redes sociais</h3>
            <a
              href="https://instagram.com/lopes_esquadrias"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
            >
              <Instagram className="w-5 h-5" />
              @lopes_esquadrias
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 pt-6 text-center">
          <p className="text-primary-foreground/70 text-sm">
            © {new Date().getFullYear()} Lopes Casa das Esquadrias. Todos os direitos reservados.
          </p>
          <p className="text-primary-foreground/60 text-xs mt-2">
            CNPJ: 35.889.217/0001-89
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
