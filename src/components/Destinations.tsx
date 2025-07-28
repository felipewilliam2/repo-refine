import { DestinationCard } from "./DestinationCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const destinations = [
  {
    id: "1",
    name: "Cristo Redentor & Pão de Açúcar",
    location: "Rio de Janeiro, RJ",
    image: "https://images.unsplash.com/photo-1544989164-7017d01e2088?auto=format&fit=crop&w=800&q=80",
    price: 1200,
    rating: 4.8,
    reviews: 324,
    duration: "3 dias / 2 noites",
    highlights: ["Cristo Redentor", "Pão de Açúcar", "Copacabana", "Ipanema"],
    isPopular: true
  },
  {
    id: "2", 
    name: "Pelourinho & Centro Histórico",
    location: "Salvador, BA",
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=800&q=80",
    price: 980,
    rating: 4.7,
    reviews: 189,
    duration: "4 dias / 3 noites",
    highlights: ["Pelourinho", "Elevador Lacerda", "Mercado Modelo", "Igreja do Bonfim"]
  },
  {
    id: "3",
    name: "Recife Antigo & Porto de Galinhas",
    location: "Recife, PE",
    image: "https://images.unsplash.com/photo-1580665350574-8a6b2b5c4a66?auto=format&fit=crop&w=800&q=80",
    price: 1400,
    rating: 4.9,
    reviews: 256,
    duration: "5 dias / 4 noites",
    highlights: ["Porto de Galinhas", "Marco Zero", "Instituto Ricardo Brennand", "Oficina Cerâmica"],
    isPopular: true
  },
  {
    id: "4",
    name: "Centro Histórico & Vila Madalena",
    location: "São Paulo, SP",
    image: "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?auto=format&fit=crop&w=800&q=80",
    price: 890,
    rating: 4.6,
    reviews: 412,
    duration: "2 dias / 1 noite",
    highlights: ["MASP", "Vila Madalena", "Mercado Municipal", "Teatro Municipal"]
  },
  {
    id: "5",
    name: "Pantanal Sul & Bonito",
    location: "Campo Grande, MS",
    image: "https://images.unsplash.com/photo-1605538883669-825200433431?auto=format&fit=crop&w=800&q=80",
    price: 2200,
    rating: 5.0,
    reviews: 89,
    duration: "6 dias / 5 noites",
    highlights: ["Pantanal", "Bonito", "Gruta Azul", "Rio da Prata"]
  },
  {
    id: "6",
    name: "Amazônia & Encontro das Águas",
    location: "Manaus, AM",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80",
    price: 1800,
    rating: 4.8,
    reviews: 167,
    duration: "5 dias / 4 noites",
    highlights: ["Encontro das Águas", "Teatro Amazonas", "Mercado Municipal", "Floresta Amazônica"]
  }
];

export const Destinations = () => {
  return (
    <section id="destinos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Destinos <span className="text-primary">Incríveis</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Conheça os destinos mais procurados do Brasil. Cada lugar tem sua magia, 
            sua história e experiências únicas esperando por você.
          </p>
        </div>

        <Tabs defaultValue="populares" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
            <TabsTrigger value="populares">Populares</TabsTrigger>
            <TabsTrigger value="economicos">Econômicos</TabsTrigger>
            <TabsTrigger value="aventura">Aventura</TabsTrigger>
          </TabsList>

          <TabsContent value="populares">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {destinations.filter(dest => dest.isPopular || dest.rating >= 4.8).map((destination) => (
                <DestinationCard key={destination.id} {...destination} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="economicos">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {destinations.filter(dest => dest.price <= 1200).map((destination) => (
                <DestinationCard key={destination.id} {...destination} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="aventura">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {destinations.filter(dest => 
                dest.highlights.some(h => 
                  h.toLowerCase().includes('pantanal') || 
                  h.toLowerCase().includes('amazônia') ||
                  h.toLowerCase().includes('bonito')
                )
              ).map((destination) => (
                <DestinationCard key={destination.id} {...destination} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-primary hover:bg-primary-hover">
            Ver Todos os Destinos
          </Button>
        </div>
      </div>
    </section>
  );
};