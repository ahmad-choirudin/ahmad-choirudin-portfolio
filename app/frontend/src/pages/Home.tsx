import Curtain from "@/components/site/Curtain";
import Introduction from "@/components/site/Introduction";
import ServiceStack from "@/components/site/ServiceStack";
import HomeProjects from "@/components/site/HomeProjects";
import Contact from "@/components/site/Contact";
import { usePageMeta } from "@/usePageMeta";
import { routes } from "@/config/seo";
import { useStackPast } from "@/hooks/useStackPast";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

export default function Home() {
  usePageMeta(routes["/"]);
  useStackPast();
  useSmoothScroll();
  return (
    <>
      <div className="home-type">
      <Curtain>
      <HomeProjects />
      <Introduction />
      <ServiceStack />
      <Contact />
      </Curtain>
      </div>
    </>
  );
}
