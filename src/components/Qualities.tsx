import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Heart, Shield, Users, Zap, Brain, Star } from "lucide-react";

const qualities = [
  {
    icon: Shield,
    title: "Храбрость",
    description: "Львы известны своим бесстрашием и готовностью защищать свою семью и территорию от любых угроз.",
    color: "text-red-600"
  },
  {
    icon: Crown,
    title: "Лидерство",
    description: "Как цари зверей, львы обладают природными лидерскими качествами и умением управлять прайдом.",
    color: "text-yellow-600"
  },
  {
    icon: Users,
    title: "Семейные ценности",
    description: "Львы живут в прайдах, где все заботятся друг о друге. Семья для них - самое важное.",
    color: "text-blue-600"
  },
  {
    icon: Zap,
    title: "Сила",
    description: "Невероятная физическая сила позволяет львам быть одними из самых мощных хищников в мире.",
    color: "text-orange-600"
  },
  {
    icon: Brain,
    title: "Интеллект",
    description: "Львы умны и используют стратегию на охоте, работая в команде для достижения цели.",
    color: "text-purple-600"
  },
  {
    icon: Star,
    title: "Благородство",
    description: "Величественная осанка и поведение делают львов настоящими аристократами животного мира.",
    color: "text-amber-600"
  }
];

function Crown(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 20h20" />
      <path d="m4 17 8-13 8 13" />
      <path d="M12 4v13" />
    </svg>
  );
}

export function Qualities() {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-orange-600">
            Лучшие Качества Львов
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Львы обладают множеством удивительных качеств, которые делают их настоящими королями саванны
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {qualities.map((quality, index) => {
            const Icon = quality.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-2 border-orange-100">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-3 rounded-full bg-orange-50 ${quality.color}`}>
                      <Icon className="size-6" />
                    </div>
                  </div>
                  <CardTitle className="text-gray-800">{quality.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {quality.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
