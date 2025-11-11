import projeto1 from "@/assets/projeto-1.jpg";
import projeto2 from "@/assets/projeto-2.jpg";
import projeto3 from "@/assets/projeto-3.jpg";
import projeto4 from "@/assets/projeto-4.jpg";
import projeto5 from "@/assets/projeto-5.jpg";
import projeto6 from "@/assets/projeto-6.jpg";

const Gallery = () => {
  const projects = [
    {
      image: projeto1,
      title: "Sala de estar moderna",
      description: "Portas de correr em alumínio com amplo visual"
    },
    {
      image: projeto2,
      title: "Porta de entrada premium",
      description: "Design contemporâneo com vidros laterais"
    },
    {
      image: projeto3,
      title: "Janela bay window",
      description: "Janelas curvas para residência"
    },
    {
      image: projeto4,
      title: "Portas para jardim",
      description: "Acesso elegante para área externa"
    },
    {
      image: projeto5,
      title: "Fachada comercial",
      description: "Esquadrias para edifícios corporativos"
    },
    {
      image: projeto6,
      title: "Trabalho artesanal",
      description: "Fabricação sob medida"
    }
  ];

  return (
    <section id="galeria" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Nossos projetos
          </h2>
          <p className="text-lg text-muted-foreground">
            Confira alguns dos trabalhos que realizamos com dedicação e qualidade
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-white/90">{project.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
