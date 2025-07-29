import { Button } from "@/components/ui/button";
import { Search, MapPin, Calendar, Users } from "lucide-react";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-primary via-accent to-secondary flex items-center">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Descubra o
            <span className="block text-secondary"> Brasil</span>
            com a gente
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Experiências únicas, destinos incríveis e momentos inesquecíveis 
            te aguardam. Vamos juntos explorar as belezas do nosso país.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6">
              <Search className="mr-2 h-5 w-5" />
              Explorar Destinos
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-6"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Ver Pacotes
            </Button>
          </div>

          {/* Quick search form */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex items-center space-x-2 text-foreground">
                <MapPin className="h-5 w-5 text-primary" />
                <div>
                  <label className="text-sm font-medium">Destino</label>
                  <select className="w-full bg-transparent border-none text-lg focus:outline-none">
                    <option>Onde quer ir?</option>
                    <option>Rio de Janeiro</option>
                    <option>São Paulo</option>
                    <option>Salvador</option>
                    <option>Recife</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-foreground">
                <Calendar className="h-5 w-5 text-primary" />
                <div>
                  <label className="text-sm font-medium">Check-in</label>
                  <input 
                    type="date" 
                    className="w-full bg-transparent border-none text-lg focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 text-foreground">
                <Calendar className="h-5 w-5 text-primary" />
                <div>
                  <label className="text-sm font-medium">Check-out</label>
                  <input 
                    type="date" 
                    className="w-full bg-transparent border-none text-lg focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 text-foreground">
                <Users className="h-5 w-5 text-primary" />
                <div>
                  <label className="text-sm font-medium">Pessoas</label>
                  <select className="w-full bg-transparent border-none text-lg focus:outline-none">
                    <option>1 Pessoa</option>
                    <option>2 Pessoas</option>
                    <option>3 Pessoas</option>
                    <option>4+ Pessoas</option>
                  </select>
                </div>
              </div>
            </div>
            
            <Button className="w-full mt-6 bg-primary hover:bg-primary-hover text-lg py-6" asChild>
              <a href="https://wa.me/5511528333309" target="_blank" rel="noopener noreferrer">
                <Search className="mr-2 h-5 w-5" />
                Solicitar Orçamento
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};