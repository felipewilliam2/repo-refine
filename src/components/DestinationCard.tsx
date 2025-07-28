import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Heart, Calendar } from "lucide-react";
import { useState } from "react";

interface DestinationCardProps {
  id: string;
  name: string;
  location: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
  duration: string;
  highlights: string[];
  isPopular?: boolean;
}

export const DestinationCard = ({
  id,
  name,
  location,
  image,
  price,
  rating,
  reviews,
  duration,
  highlights,
  isPopular = false
}: DestinationCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = () => setIsFavorite(!isFavorite);

  return (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative">
        <div 
          className="h-64 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
          style={{ 
            backgroundImage: `linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%), url(${image})`
          }}
        >
          {isPopular && (
            <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground">
              Popular
            </Badge>
          )}
          <button
            onClick={toggleFavorite}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
          >
            <Heart 
              className={`h-5 w-5 ${
                isFavorite 
                  ? 'text-red-500 fill-red-500' 
                  : 'text-white'
              }`} 
            />
          </button>
        </div>
        
        <div className="absolute bottom-4 left-4 text-white">
          <div className="flex items-center space-x-1 mb-2">
            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
            <span className="font-semibold">{rating}</span>
            <span className="text-sm opacity-90">({reviews} avaliações)</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">{location}</span>
          </div>
        </div>
      </div>

      <CardContent className="p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
          {name}
        </h3>
        
        <div className="flex items-center space-x-2 mb-4 text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span className="text-sm">{duration}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {highlights.slice(0, 2).map((highlight, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {highlight}
            </Badge>
          ))}
          {highlights.length > 2 && (
            <Badge variant="outline" className="text-xs">
              +{highlights.length - 2} mais
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary">
              R$ {price.toLocaleString()}
            </span>
            <span className="text-sm text-muted-foreground ml-1">por pessoa</span>
          </div>
          <Button className="bg-primary hover:bg-primary-hover">
            Ver Detalhes
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};