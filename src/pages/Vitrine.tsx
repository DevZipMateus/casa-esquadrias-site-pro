import { useEffect } from "react";
import Header from "@/components/Header";

const Vitrine = () => {
  useEffect(() => {
    // Previne scroll na página principal
    document.body.style.overflow = "hidden";
    
    return () => {
      // Restaura scroll quando sair da página
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col">
      {/* Header fixo - 80px */}
      <Header />
      
      {/* Iframe - calcula altura dinamicamente: 100vh - 80px (header) - 63px (badge) */}
      <main className="w-full" style={{ height: "calc(100vh - 80px - 63px)", marginTop: "80px" }}>
        <iframe 
          src="https://casadasesquadriaslopes.egestor.com.br/vitrine/" 
          title="Demonstração de Vitrine"
          className="w-full h-full border-0"
          style={{ width: "100%", height: "100%", border: "none" }}
        />
      </main>
      
      {/* Badge inferior - 63px (espaço reservado para o badge do Lovable) */}
      <div className="w-full" style={{ height: "63px" }} />
    </div>
  );
};

export default Vitrine;
