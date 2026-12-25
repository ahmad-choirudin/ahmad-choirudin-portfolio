import HomeProjects from "@/components/site/HomeProjects";
import { usePageMeta } from "@/usePageMeta";
import { routes } from "@/config/seo";

export default function Work() {
  usePageMeta(routes["/work"]);
  return (
    <div className="home-type">
      <HomeProjects intro={false} />
    </div>
  );
}
