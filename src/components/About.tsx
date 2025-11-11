import { Award, Users, Clock } from "lucide-react";
import lojaFachada1 from "@/assets/loja-fachada-1.jpg";
import lojaFachada2 from "@/assets/loja-fachada-2.jpg";

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
            Sobre nós
          </h2>
          
          {/* Layout: Texto à esquerda, Fotos à direita */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Texto à esquerda */}
            <div className="flex flex-col justify-center">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Trabalhamos artesanalmente na fabricação de portas e janelas de alumínio, 
                com medidas padrão, sob medida e produtos personalizados, a fim de atender 
                à expectativa do cliente e concretizar seus desejos.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Prezamos pela satisfação do cliente e qualidade em nossos serviços.
              </p>
            </div>
            
            {/* Fotos à direita */}
            <div className="grid grid-cols-1 gap-4">
              <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <img
                  src={lojaFachada1}
                  alt="Fachada Lopes Casa das Esquadrias"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <img
                  src={lojaFachada2}
                  alt="Interior da loja Lopes Esquadrias"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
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
