import Curtain from "@/components/site/Curtain";
import Marquee from "@/components/site/Marquee";
import Introduction from "@/components/site/Introduction";
import ServiceStack from "@/components/site/ServiceStack";
import SelectWork from "@/components/site/SelectWork";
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
      <SelectWork rings />
      <Introduction />
      <ServiceStack />
      <Contact />
      </Curtain>
      </div>
    </>
  );
}
