import { ImageWithFallback } from "./figma/ImageWithFallback";

const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1727804606909-108661bf0736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJ0b29uJTIwbGlvbnxlbnwxfHx8fDE3NjQ3NzgxNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Красивый мультяшный лев"
  },
  {
    url: "https://images.unsplash.com/photo-1739387137589-917ce1fb90e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW9uJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc2NDc3ODE2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Иллюстрация льва"
  },
  {
    url: "https://images.unsplash.com/photo-1713014186308-4bd68109066c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW9uJTIwY3ViJTIwY3V0ZXxlbnwxfHx8fDE3NjQ3NzgxNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Милый львёнок"
  },
  {
    url: "https://images.unsplash.com/photo-1719234523363-ce688024e93f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW9uJTIwbWFqZXN0aWN8ZW58MXx8fHwxNzY0Nzc4MTY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Величественный лев"
  },
  {
    url: "https://images.unsplash.com/photo-1589638282259-ae5b8a6c7d62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW9uJTIwcHJpZGUlMjB3aWxkbGlmZXxlbnwxfHx8fDE3NjQ3NzgxNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Прайд львов"
  },
  {
    url: "https://images.unsplash.com/photo-1594969204306-5e4216a3ea55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW9uJTIwZmFtaWx5fGVufDF8fHx8MTc2NDcwNTE1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Семья львов"
  }
];

export function Gallery() {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white to-amber-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-orange-600">
            Галерея Львов
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Коллекция прекрасных изображений величественных царей зверей
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <ImageWithFallback
                src={image.url}
                alt={image.alt}
                className="w-full h-72 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <p>{image.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
