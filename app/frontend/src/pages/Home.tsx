import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Introduction from "@/components/site/Introduction";
import ServiceStack from "@/components/site/ServiceStack";
import SelectWork from "@/components/site/SelectWork";
import Contact from "@/components/site/Contact";
import FloatingOrb from "@/components/site/FloatingOrb";
import { usePageMeta } from "@/usePageMeta";
import { routes } from "@/config/seo";

export default function Home() {
  usePageMeta(routes["/"]);
  return (
    <>
      <Hero />
      <Marquee />
      <SelectWork rings />
      <Introduction />
      <ServiceStack />
      <Contact />
      <FloatingOrb />
    </>
  );
}
