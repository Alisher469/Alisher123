import { Crown } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 text-white py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="flex items-center gap-2">
            <Crown className="size-8" />
            <h3>ЛЕВ</h3>
          </div>
          <p className="text-amber-100 max-w-2xl">
            Царь зверей - символ силы, мужества и благородства. Львы вдохновляют нас своей величественностью и семейными ценностями.
          </p>
          <div className="pt-4 border-t border-amber-400 w-full">
            <p className="text-amber-100">
              © 2025 ЛЕВ. Познавательный сайт о львах
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
