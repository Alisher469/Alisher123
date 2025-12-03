import { Hero } from "./components/Hero";
import { Qualities } from "./components/Qualities";
import { Facts } from "./components/Facts";
import { Gallery } from "./components/Gallery";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      <Hero />
      <Qualities />
      <Facts />
      <Gallery />
      <Footer />
    </div>
  );
}
