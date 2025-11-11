import { Award, Users, Clock } from "lucide-react";
import trabalhoArtesanal from "@/assets/trabalho-artesanal.jpg";

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-muted/30 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-full opacity-10 hidden lg:block">
        <img
          src={trabalhoArtesanal}
          alt="Trabalho artesanal"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Sobre nós
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Trabalhamos artesanalmente na fabricação de portas e janelas de alumínio, 
            com medidas padrão, sob medida e produtos personalizados, a fim de atender 
            à expectativa do cliente e concretizar seus desejos. Prezamos pela satisfação 
            do mesmo e qualidade em nossos serviços.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-16">
          <div className="text-center p-6 bg-background rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Award className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-foreground">Qualidade</h3>
            <p className="text-muted-foreground">
              Trabalho artesanal com os melhores materiais do mercado
            </p>
          </div>

          <div className="text-center p-6 bg-background rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 mb-4">
              <Users className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-foreground">Personalização</h3>
            <p className="text-muted-foreground">
              Produtos sob medida para atender suas necessidades específicas
            </p>
          </div>

          <div className="text-center p-6 bg-background rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
              <Clock className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-foreground">Compromisso</h3>
            <p className="text-muted-foreground">
              Pontualidade e dedicação para superar suas expectativas
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
