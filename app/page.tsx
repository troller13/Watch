import { HeroSection } from "@/components/hero-section";
import { CategoriesSection } from "@/components/categories-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <HeroSection />
      <CategoriesSection />
      <Footer />
    </main>
  );
}
