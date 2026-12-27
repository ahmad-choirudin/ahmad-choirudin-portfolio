import { lang, t } from "@/i18n";
import HeroFolder from "./HeroFolder";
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

const VIEW_WORK = {
  en: "View projects",
  id: "Lihat proyek",
  zh: "查看项目",
  ar: "عرض المشاريع",
};

const SUBLINE = {
  en:
    "Frontend developer. I also research crypto projects " +
    "and evaluate AI outputs. Open to remote work.",
  id:
    "Frontend developer. Saya juga meriset proyek kripto " +
    "dan mengevaluasi output AI. Terbuka untuk kerja remote.",
  zh: "前端开发者，同时研究加密项目并评估 AI 输出。可远程工作。",
  ar:
    "مطوّر واجهات، وأبحث أيضًا في مشاريع العملات المشفرة " +
    "وأقيّم مخرجات الذكاء الاصطناعي. متاح للعمل عن بُعد.",
};

const SECTION =
  "flex min-h-[calc(100svh-4.5rem)] " +
  "flex-col overflow-hidden";

const GREET =
  "hero-up relative z-10 mb-2 font-display " +
  "text-lg font-bold text-muted md:text-2xl";

const TITLE =
  "hero-up relative z-10 max-w-3xl font-display " +
  "text-[clamp(2rem,7vw,3.5rem)] font-bold " +
  "leading-[1.1] tracking-tight";

const SUB =
  "hero-up relative z-10 mt-3 max-w-xl font-display " +
  "text-base font-bold tracking-tight " +
  "text-muted md:text-lg";

const ACTIONS =
  "hero-up relative z-10 mt-5 " +
  "flex flex-wrap justify-center gap-3";

const PRIMARY =
  "rounded-full bg-accent px-6 py-3 " +
  "text-sm font-medium text-bg";

const SECONDARY =
  "rounded-full border border-fg/40 bg-bg " +
  "px-6 py-3 text-sm font-medium text-fg";

export default function Hero() {
  return (
    <section className={SECTION}>
      <div className="hero-head relative isolate pb-6 pt-6 md:pt-8">
        <HeroLogos />
        <Container className="flex flex-col items-center text-center">
          <p className={GREET}>{GREETING[lang]}</p>
          <h1 className={TITLE}>{HEADLINE[lang]}</h1>
          <p className={SUB}>{SUBLINE[lang]}</p>
          <div className={ACTIONS}>
            <a href="/work" className={PRIMARY}>
              {VIEW_WORK[lang]}
            </a>
            <a
              href="/cv.pdf"
              download="Ahmad-Choirudin-CV.pdf"
              className={SECONDARY}
            >
              {t("Download CV")}
            </a>
          </div>
        </Container>
      </div>

      <div className="hero-wall flex-1">
        <div className="hero-tag z-10 overflow-hidden">
          <HeroFolder />
        </div>
      </div>
    </section>
  );
}
