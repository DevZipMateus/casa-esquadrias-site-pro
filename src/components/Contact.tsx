import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Instagram } from "lucide-react";
import contactBg from "@/assets/contact-bg.jpg";

const Contact = () => {
  return (
    <section id="contato" className="py-20 bg-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <img
          src={contactBg}
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Entre em contato
          </h2>
          <p className="text-lg text-muted-foreground">
            Estamos prontos para atender você e realizar o seu projeto
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-4 bg-background rounded-lg">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Endereço</h3>
                <p className="text-muted-foreground">
                  Rua Serafim Luiz Martins, 102<br />
                  Centro - Embu Guaçu, SP<br />
                  CEP 06900-210
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-background rounded-lg">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                <Phone className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Telefone</h3>
                <a
                  href="https://wa.me/5511911863020"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  (11) 91186-3020
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-background rounded-lg">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <Mail className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">E-mail</h3>
                <a
                  href="mailto:esquadriaslopes@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  esquadriaslopes@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-background rounded-lg">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Horário de funcionamento</h3>
                <p className="text-muted-foreground">
                  Segunda à sexta<br />
                  08h às 17h
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-background rounded-lg">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                <Instagram className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Instagram</h3>
                <a
                  href="https://instagram.com/lopes_esquadrias"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  @lopes_esquadrias
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center p-8 bg-gradient-primary rounded-lg text-white">
            <h3 className="text-2xl font-bold mb-4 text-center">
              Solicite seu orçamento
            </h3>
            <p className="text-white/90 text-center mb-6">
              Entre em contato pelo WhatsApp e receba um orçamento personalizado para seu projeto
            </p>
            <Button
              asChild
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 py-6"
            >
              <a href="https://wa.me/5511911863020" target="_blank" rel="noopener noreferrer">
                Falar no WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
