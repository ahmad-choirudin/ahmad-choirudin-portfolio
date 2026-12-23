import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Introduction from "@/components/site/Introduction";
import ServiceStack from "@/components/site/ServiceStack";
import RingsIntro from "@/components/site/RingsIntro";
import SelectWork from "@/components/site/SelectWork";
import Process from "@/components/site/Process";
import Faq from "@/components/site/Faq";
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
      <ServiceStack />
      <RingsIntro />
      <SelectWork />
      <Introduction />
      <Process />
      <Faq />
      <Contact />
      <FloatingOrb />
    </>
  );
}
