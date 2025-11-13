import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/70" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Lopes Casa das Esquadrias
          </h1>
          <h2 className="text-xl md:text-2xl lg:text-3xl text-white/95 mb-8 font-light">
            Fabricação artesanal de portas e janelas de alumínio, sob medida e personalizadas para atender suas expectativas
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-10 italic">
            A arte de abrir e fechar com qualidade!
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 py-6"
            >
              <a href="https://wa.me/5511911863020" target="_blank" rel="noopener noreferrer">
                Solicitar orçamento
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white/10 text-white border-white/60 hover:bg-white hover:text-primary text-lg px-8 py-6 backdrop-blur-sm"
            >
              <a href="/vitrine">
                Ver vitrine
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white/10 text-white border-white/60 hover:bg-white hover:text-primary text-lg px-8 py-6 backdrop-blur-sm"
            >
              <a href="#servicos">
                Nossos serviços
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
