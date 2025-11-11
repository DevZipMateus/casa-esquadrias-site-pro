import { DoorOpen, Frame, Settings, Ruler } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: DoorOpen,
      title: "Portas de alumínio",
      description: "Portas de alumínio sob medida e personalizadas para seu projeto",
    },
    {
      icon: Frame,
      title: "Janelas de alumínio",
      description: "Janelas com design moderno e funcional para sua residência",
    },
    {
      icon: Ruler,
      title: "Medidas sob medida",
      description: "Produtos fabricados nas medidas exatas do seu projeto",
    },
    {
      icon: Settings,
      title: "Produtos personalizados",
      description: "Esquadrias customizadas de acordo com suas preferências",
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
                className="p-6 bg-card rounded-lg border border-border hover:border-primary transition-all hover:shadow-lg group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-primary/10 mb-4 group-hover:bg-primary group-hover:scale-110 transition-all">
                  <Icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
