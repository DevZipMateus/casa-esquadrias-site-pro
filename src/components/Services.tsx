import { DoorOpen, Frame, Settings, Ruler } from "lucide-react";
import portaAluminio from "@/assets/porta-aluminio.jpg";
import janelaAluminio from "@/assets/janela-aluminio.jpg";
import trabalhoArtesanal from "@/assets/trabalho-artesanal.jpg";
import sobMedida from "@/assets/sob-medida.jpg";

const Services = () => {
  const services = [
    {
      icon: DoorOpen,
      title: "Portas de alumínio",
      description: "Portas de alumínio sob medida e personalizadas para seu projeto",
      image: portaAluminio,
    },
    {
      icon: Frame,
      title: "Janelas de alumínio",
      description: "Janelas com design moderno e funcional para sua residência",
      image: janelaAluminio,
    },
    {
      icon: Ruler,
      title: "Medidas sob medida",
      description: "Produtos fabricados nas medidas exatas do seu projeto",
      image: trabalhoArtesanal,
    },
    {
      icon: Settings,
      title: "Produtos personalizados",
      description: "Esquadrias customizadas de acordo com suas preferências",
      image: sobMedida,
    },
  ];

  return (
    <section id="servicos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Nossos serviços
          </h2>
          <p className="text-lg text-muted-foreground">
            Oferecemos soluções completas em esquadrias de alumínio, 
            sempre com foco em qualidade e atendimento personalizado
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg border border-border hover:border-primary transition-all hover:shadow-lg bg-card"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center justify-center w-12 h-12 rounded-lg bg-white/90 backdrop-blur-sm">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
