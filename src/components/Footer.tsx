import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Mail, Phone } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-primary">
              Anhangá Turismo
            </h3>
            <p className="text-white/80 mb-6">
              Há mais de 15 anos conectando pessoas aos destinos mais incríveis do Brasil. 
              Sua próxima aventura começa aqui.
            </p>
            <div className="flex space-x-4">
              <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white hover:text-foreground" asChild>
                <a href="https://www.facebook.com/profile.php?id=61577955723311" target="_blank" rel="noopener noreferrer">
                  <Facebook className="h-4 w-4" />
                </a>
              </Button>
              <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white hover:text-foreground" asChild>
                <a href="https://instagram.com/anhangatur" target="_blank" rel="noopener noreferrer">
                  <Instagram className="h-4 w-4" />
                </a>
              </Button>
              <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white hover:text-foreground" asChild>
                <a href="https://www.tiktok.com/@anhangatur" target="_blank" rel="noopener noreferrer">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </a>
              </Button>
              <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white hover:text-foreground" asChild>
                <a href="https://www.linkedin.com/company/anhangatur" target="_blank" rel="noopener noreferrer">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-white/80 hover:text-primary transition-colors">Início</a></li>
              <li><a href="#destinos" className="text-white/80 hover:text-primary transition-colors">Destinos</a></li>
              <li><a href="#pacotes" className="text-white/80 hover:text-primary transition-colors">Pacotes</a></li>
              <li><a href="#sobre" className="text-white/80 hover:text-primary transition-colors">Sobre</a></li>
              <li><a href="#contato" className="text-white/80 hover:text-primary transition-colors">Contato</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Serviços</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/80 hover:text-primary transition-colors">Pacotes Nacionais</a></li>
              <li><a href="#" className="text-white/80 hover:text-primary transition-colors">Viagens Corporativas</a></li>
              <li><a href="#" className="text-white/80 hover:text-primary transition-colors">Lua de Mel</a></li>
              <li><a href="#" className="text-white/80 hover:text-primary transition-colors">Excursões</a></li>
              <li><a href="#" className="text-white/80 hover:text-primary transition-colors">Seguro Viagem</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
            <p className="text-white/80 mb-4">
              Receba ofertas exclusivas e dicas de viagem.
            </p>
            <div className="bg-white/10 rounded-lg p-4 border border-white/20">
              <iframe 
                src="https://anhangatur.substack.com/embed" 
                width="100%" 
                height="150" 
                style={{ border: 'none', background: 'transparent' }}
                frameBorder="0" 
                scrolling="no"
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-primary" />
              <span className="text-white/80">(11) 5283-3309</span>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-primary" />
              <span className="text-white/80">contato@anhanga.tur.br</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/60">
              © 2024 Anhangá Turismo. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-white/60 hover:text-primary transition-colors text-sm">
                Política de Privacidade
              </a>
              <a href="#" className="text-white/60 hover:text-primary transition-colors text-sm">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};