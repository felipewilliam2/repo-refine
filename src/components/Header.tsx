import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail } from "lucide-react";


export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="bg-background/95 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top bar with contact info */}
        <div className="hidden md:flex justify-between items-center py-2 text-sm text-muted-foreground border-b">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Phone className="h-4 w-4" />
              <span>(11) 5283-3309</span>
            </div>
            <div className="flex items-center space-x-1">
              <Mail className="h-4 w-4" />
              <span>contato@anhanga.tur.br</span>
            </div>
          </div>
          <div className="text-sm">
            Horário de atendimento: Seg-Sex 09h às 18h | Sáb 10h às 14h
          </div>
        </div>

        {/* Main navigation */}
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <img 
              src="/lovable-uploads/6fb63111-f1f3-43ca-9e4b-44ffe5ba26b0.png" 
              alt="Anhangá Turismo" 
              className="h-12 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-foreground hover:text-primary transition-colors">
              Início
            </a>
            <a href="#destinos" className="text-foreground hover:text-primary transition-colors">
              Destinos
            </a>
            <a href="#pacotes" className="text-foreground hover:text-primary transition-colors">
              Pacotes
            </a>
            <a href="#sobre" className="text-foreground hover:text-primary transition-colors">
              Sobre
            </a>
            <a href="#contato" className="text-foreground hover:text-primary transition-colors">
              Contato
            </a>
            <Button className="bg-primary hover:bg-primary-hover" asChild>
              <a href="https://wa.me/5511528333309" target="_blank" rel="noopener noreferrer">
                Solicitar Orçamento
              </a>
            </Button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-foreground hover:text-primary"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t space-y-4">
            <a
              href="#home"
              className="block text-foreground hover:text-primary transition-colors"
              onClick={toggleMenu}
            >
              Início
            </a>
            <a
              href="#destinos"
              className="block text-foreground hover:text-primary transition-colors"
              onClick={toggleMenu}
            >
              Destinos
            </a>
            <a
              href="#pacotes"
              className="block text-foreground hover:text-primary transition-colors"
              onClick={toggleMenu}
            >
              Pacotes
            </a>
            <a
              href="#sobre"
              className="block text-foreground hover:text-primary transition-colors"
              onClick={toggleMenu}
            >
              Sobre
            </a>
            <a
              href="#contato"
              className="block text-foreground hover:text-primary transition-colors"
              onClick={toggleMenu}
            >
              Contato
            </a>
            <Button className="w-full bg-primary hover:bg-primary-hover mt-4" asChild>
              <a href="https://wa.me/5511528333309" target="_blank" rel="noopener noreferrer">
                Solicitar Orçamento
              </a>
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};