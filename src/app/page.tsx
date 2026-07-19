import Hero from "@/features/homepage/paper/hero";
import Services from "@/features/homepage/paper/services";
import Platform from "@/features/homepage/paper/platform";
import Labels from "@/features/homepage/paper/labels";
import Manifesto from "@/features/homepage/paper/manifesto";
import Cta from "@/features/homepage/paper/cta";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Platform />
      <Labels />
      <Manifesto />
      <Cta />
    </main>
  );
}
