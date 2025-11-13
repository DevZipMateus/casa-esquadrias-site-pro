import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isVitrinePage = location.pathname === "/vitrine";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    // Se estiver na página vitrine, redireciona para home primeiro
    if (isVitrinePage) {
      window.location.href = `/#${id}`;
      return;
    }
    
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 shadow-md" style={{ backgroundColor: '#22469a' }}>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3 relative z-50">
            {/* IMPORTANTE: Esta logo DEVE ser a transparente fornecida pelo cliente (Cliente_1_1_Logo_Esquadrias_Lopes-removebg.png) */}
            {/* NÃO substituir por nenhuma outra logo. A logo correta é a TRANSPARENTE sem fundo azul. */}
            <img 
              src="/logo.png" 
              alt="Lopes Casa das Esquadrias" 
              className="h-20 w-auto object-contain"
              style={{ minHeight: '80px' }}
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-white hover:text-white/80 transition-colors font-medium"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("sobre")}
              className="text-white hover:text-white/80 transition-colors font-medium"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection("servicos")}
              className="text-white hover:text-white/80 transition-colors font-medium"
            >
              Serviços
            </button>
            <Link
              to="/vitrine"
              className="text-white hover:text-white/80 transition-colors font-medium"
            >
              Vitrine
            </Link>
            <button
              onClick={() => scrollToSection("contato")}
              className="text-white hover:text-white/80 transition-colors font-medium"
            >
              Contato
            </button>
            <Button asChild className="bg-white hover:bg-white/90 text-[#22469a]">
              <a href="https://wa.me/5511911863020" target="_blank" rel="noopener noreferrer">
                Orçamento
              </a>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-white/20" style={{ backgroundColor: '#22469a' }}>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("inicio")}
                className="text-white hover:text-white/80 transition-colors font-medium text-left"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection("sobre")}
                className="text-white hover:text-white/80 transition-colors font-medium text-left"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection("servicos")}
                className="text-white hover:text-white/80 transition-colors font-medium text-left"
              >
                Serviços
              </button>
              <Link
                to="/vitrine"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white hover:text-white/80 transition-colors font-medium text-left"
              >
                Vitrine
              </Link>
              <button
                onClick={() => scrollToSection("contato")}
                className="text-white hover:text-white/80 transition-colors font-medium text-left"
              >
                Contato
              </button>
              <Button asChild className="bg-white hover:bg-white/90 text-[#22469a] w-full">
                <a href="https://wa.me/5511911863020" target="_blank" rel="noopener noreferrer">
                  Orçamento
                </a>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
