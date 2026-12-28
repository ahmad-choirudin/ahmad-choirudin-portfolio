import { lang, t } from "@/i18n";
import HeroStage from "./HeroStage";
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
  const [before, after] = HEADLINE[lang].split("Web3");

  return (
    <section className="flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden">
      <div className="hero-head relative z-10 px-2 pb-4 pt-8">
        <Container className="flex flex-col items-center text-center">
          <p className="hero-up mb-3 font-display text-lg font-bold text-muted md:text-2xl">{GREETING[lang]}</p>
          <h1 className="hero-up max-w-3xl font-display text-[clamp(2rem,9vw,3.5rem)] font-bold leading-[1.1] tracking-tight">
            {before}<span className="hs-accent">Web3{after}</span>
          </h1>
          <p className="hero-up mt-4 max-w-xl font-display text-base font-bold tracking-tight text-muted md:text-lg">{SUBLINE[lang]}</p>
          <div className="hero-up hs-actions">
            <a href="/work" className="hs-btn-main">
              <svg viewBox="0 0 24 24"><path d="M3 6h6l2 2h10v11H3zM3 11h18" /></svg>
              {VIEW_WORK[lang]} →
            </a>
            <a href="/cv.pdf" download="Ahmad-Choirudin-CV.pdf" className="hs-btn-alt">
              <svg viewBox="0 0 24 24"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14" /></svg>
              {t("Download CV")}
            </a>
          </div>
        </Container>
      </div>
      <HeroStage />
    </section>
  );
}
