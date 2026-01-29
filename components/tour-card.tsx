import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Anchor } from 'lucide-react';

interface TourCardProps {
  id: number;
  title: string;
  duration: string;
  price: number;
  originalPrice: number;
  highlights: string[];
  departureDate: string;
  image?: string; // Declare the image variable
}

export default function TourCard({
  title,
  duration,
  price,
  originalPrice,
  highlights,
  departureDate,
  image, // Use the image variable in the component
}: TourCardProps) {
  const discount = Math.round(
    ((originalPrice - price) / originalPrice) * 100
  );

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent p-6 text-primary-foreground">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <div className="flex items-center gap-2 text-sm">
              <Anchor size={16} />
              <span>{duration}</span>
            </div>
          </div>
          {discount > 0 && (
            <Badge className="bg-red-500 text-white">{discount}% OFF</Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 flex flex-col">
        {/* Pricing */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl font-bold text-primary">
              {price.toLocaleString()}đ
            </span>
            <span className="text-sm text-muted-foreground line-through">
              {originalPrice.toLocaleString()}đ
            </span>
          </div>
          <p className="text-xs text-muted-foreground">Excludes 8% VAT</p>
        </div>

        {/* Departure Date */}
        <div className="mb-4 pb-4 border-b border-border">
          <p className="text-sm font-medium text-foreground">
            Departure: <span className="font-bold">{departureDate}</span>
          </p>
        </div>

        {/* Highlights */}
        <div className="flex-1">
          <p className="text-sm font-semibold text-foreground mb-3">Highlights:</p>
          <ul className="space-y-2">
            {highlights.slice(0, 3).map((highlight, idx) => (
              <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="text-primary font-bold mt-1">•</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-secondary p-4 text-center">
        <button className="w-full bg-primary text-primary-foreground font-semibold py-2 rounded-lg hover:bg-primary/90 transition-colors">
          Book Now
        </button>
      </div>
    </Card>
  );
}
