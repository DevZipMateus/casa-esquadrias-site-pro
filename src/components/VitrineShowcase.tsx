import { Button } from "@/components/ui/button";
import { Store, Package, Eye, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const VitrineShowcase = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Visite nossa vitrine online
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore nossos produtos disponíveis em estoque com preços e informações detalhadas
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-card p-8 rounded-lg shadow-lg text-center border border-border hover:shadow-xl transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Produtos em estoque</h3>
            <p className="text-muted-foreground">
              Confira todos os produtos disponíveis para entrega imediata
            </p>
          </div>

          <div className="bg-card p-8 rounded-lg shadow-lg text-center border border-border hover:shadow-xl transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Eye className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Informações detalhadas</h3>
            <p className="text-muted-foreground">
              Veja fotos, descrições e especificações completas de cada produto
            </p>
          </div>

          <div className="bg-card p-8 rounded-lg shadow-lg text-center border border-border hover:shadow-xl transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Store className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Preços atualizados</h3>
            <p className="text-muted-foreground">
              Consulte preços e condições em tempo real direto do nosso sistema
            </p>
          </div>
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="text-lg px-10 py-6 group">
            <Link to="/vitrine">
              Acessar vitrine
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">
            Encontrou o que procura? Entre em contato para mais informações
          </p>
        </div>
      </div>
    </section>
  );
};

export default VitrineShowcase;
