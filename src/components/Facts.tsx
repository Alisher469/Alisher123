import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const facts = [
  {
    title: "Социальная жизнь",
    content: "Львы - единственные кошачьи, которые живут группами, называемыми прайдами. Прайд обычно состоит из нескольких взрослых самок, их детенышей и одного-двух взрослых самцов. Самки в прайде часто являются родственницами и вместе охотятся и воспитывают потомство.",
    tag: "Семья",
    image: "https://images.unsplash.com/photo-1594969204306-5e4216a3ea55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW9uJTIwZmFtaWx5fGVufDF8fHx8MTc2NDcwNTE1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Охота и питание",
    content: "Львицы являются основными охотниками в прайде. Они охотятся группами, используя стратегию и командную работу. Самцы обычно едят первыми, хотя самки делают большую часть работы. Львы могут съесть до 30 кг мяса за один раз и затем отдыхать несколько дней.",
    tag: "Охота",
    image: "https://images.unsplash.com/photo-1589638282259-ae5b8a6c7d62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW9uJTIwcHJpZGUlMjB3aWxkbGlmZXxlbnwxfHx8fDE3NjQ3NzgxNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Рёв льва",
    content: "Рык льва - один из самых узнаваемых звуков в природе. Его можно услышать на расстоянии до 8 километров! Львы рычат, чтобы предупредить других львов о своей территории и держать прайд вместе. Обычно рычат на рассвете и в сумерках.",
    tag: "Коммуникация",
    image: "https://images.unsplash.com/photo-1719234523363-ce688024e93f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW9uJTIwbWFqZXN0aWN8ZW58MXx8fHwxNzY0Nzc4MTY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    title: "Отдых и сон",
    content: "Львы проводят большую часть дня отдыхая и спя - до 20 часов в сутки! Это помогает им сохранять энергию для охоты. Львы наиболее активны в прохладные часы раннего утра и позднего вечера. Днём они предпочитают лежать в тени и дремать.",
    tag: "Образ жизни",
    image: "https://images.unsplash.com/photo-1713014186308-4bd68109066c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW9uJTIwY3ViJTIwY3V0ZXxlbnwxfHx8fDE3NjQ3NzgxNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];

export function Facts() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-orange-600">
            Познавательные Факты о Львах
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Удивительные факты о жизни и поведении царей зверей
          </p>
        </div>

        <div className="space-y-8">
          {facts.map((fact, index) => (
            <div 
              key={index} 
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-6 items-center bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300`}
            >
              <div className="w-full md:w-1/2">
                <div className="rounded-xl overflow-hidden shadow-lg">
                  <ImageWithFallback
                    src={fact.image}
                    alt={fact.title}
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2 space-y-3">
                <Badge className="bg-orange-500 hover:bg-orange-600">{fact.tag}</Badge>
                <h3 className="text-gray-800">
                  {fact.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {fact.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
