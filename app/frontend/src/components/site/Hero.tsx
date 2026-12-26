import { Link } from "react-router-dom";
import { lang, t } from "@/i18n";
import HeroWall from "./HeroWall";
import IdCard from "./IdCard";
import HeroLogos from "./HeroLogos";
import { Container } from "./Section";

const GREETING = {
  en: "Hi, I'm Ahmad Choirudin",
  id: "Hai, saya Ahmad Choirudin",
  zh: "你好，我是 Ahmad Choirudin",
  ar: "مرحبًا، أنا Ahmad Choirudin",
};

const HEADLINE = {
  en: "I build websites and web apps, mostly for Web3.",
  id: "Saya membuat website dan aplikasi web, terutama untuk Web3.",
  zh: "我打造网站和网页应用，主要面向 Web3。",
  ar: "أبني مواقع وتطبيقات ويب، خصوصًا لمجال Web3.",
};

const VIEW_WORK = { en: "View projects", id: "Lihat proyek", zh: "查看项目", ar: "عرض المشاريع" };
const SUBLINE = {
  en: "Frontend developer. I also research crypto projects and evaluate AI outputs. Open to remote work.",
  id: "Frontend developer. Saya juga meriset proyek kripto dan mengevaluasi output AI. Terbuka untuk kerja remote.",
  zh: "前端开发者，同时研究加密项目并评估 AI 输出。可远程工作。",
  ar: "مطوّر واجهات، وأبحث أيضًا في مشاريع العملات المشفرة وأقيّم مخرجات الذكاء الاصطناعي. متاح للعمل عن بُعد.",
};

export default function Hero() {
  return (
    <section className="flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden">
      <div className="hero-head relative isolate pb-6 pt-6 md:pt-8">
        <HeroLogos />
        <Container className="flex flex-col items-center text-center">
          <p className="hero-up relative z-10 mb-2 font-display text-lg font-bold text-muted md:text-2xl">
            {GREETING[lang]}
          </p>
          <h1 className="hero-up relative z-10 max-w-3xl font-display text-[clamp(2rem,7vw,3.5rem)] font-bold leading-[1.1] tracking-tight">
            {HEADLINE[lang]}
            <p className="hero-up relative z-10 mt-3 max-w-xl text-base text-muted md:text-lg">
            {SUBLINE[lang]}
            </p>
          </h1>
          <div className="hero-up relative z-10 mt-5 flex flex-wrap justify-center gap-3">
            <Link to="/work" className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg">
              {VIEW_WORK[lang]}
            </Link>
            <a href="/cv.pdf" download="Ahmad-Choirudin-CV.pdf" className="rounded-full border border-fg/40 bg-bg px-6 py-3 text-sm font-medium text-fg">
              {t("Download CV")}
            </a>
          </div>
        </Container>
      </div>

      <div className="hero-wall flex-1">
        <div className="hero-up absolute inset-0">
          <HeroWall />
        </div>
        <div className="hero-tag z-10 overflow-hidden pb-2">
          <IdCard />
        </div>
      </div>
    </section>
  );
}
