import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Crown } from "lucide-react";

export function Hero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 text-white">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Crown className="size-12 animate-pulse" />
            <h1 className="flex items-center gap-3">
              ЛЕВ
            </h1>
            <Crown className="size-12 animate-pulse" />
          </div>
          <p className="text-xl mb-8 max-w-2xl">
            Величественный царь зверей - символ силы, храбрости и благородства. 
            Познакомьтесь с удивительным миром львов!
          </p>
          <div className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1727804606909-108661bf0736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJ0b29uJTIwbGlvbnxlbnwxfHx8fDE3NjQ3NzgxNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Мультяшный лев"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-amber-50 to-transparent"></div>
    </div>
  );
}
