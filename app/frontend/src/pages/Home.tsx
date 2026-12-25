import Curtain from "@/components/site/Curtain";
import Marquee from "@/components/site/Marquee";
import Introduction from "@/components/site/Introduction";
import ServiceStack from "@/components/site/ServiceStack";
import HomeProjects from "@/components/site/HomeProjects";
import Contact from "@/components/site/Contact";
import { usePageMeta } from "@/usePageMeta";
import { routes } from "@/config/seo";

export default function Home() {
  usePageMeta(routes["/"]);
  return (
    <>
      <div className="home-type">
      <Curtain>
      <Marquee />
      <HomeProjects />
      <Introduction />
      <ServiceStack />
      <Contact />
      </Curtain>
      </div>
    </>
  );
}
