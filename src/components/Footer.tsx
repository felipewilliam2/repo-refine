import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Phone } from "lucide-react";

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
              <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white hover:text-foreground">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white hover:text-foreground">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white hover:text-foreground">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white hover:text-foreground">
                <Youtube className="h-4 w-4" />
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
            <div className="space-y-3">
              <Input 
                placeholder="Seu e-mail"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
              />
              <Button className="w-full bg-primary hover:bg-primary-hover">
                <Mail className="mr-2 h-4 w-4" />
                Inscrever-se
              </Button>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-primary" />
              <span className="text-white/80">Rua das Viagens, 123 - Centro, SP</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-primary" />
              <span className="text-white/80">(11) 3333-4444</span>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-primary" />
              <span className="text-white/80">contato@anhangaturismo.com.br</span>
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