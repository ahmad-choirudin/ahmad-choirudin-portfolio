import { t, lang } from "@/i18n";
import IdCard from "./IdCard";
import { Container } from "./Section";

const LINES = {
  en: ["I research", "Web3 and build", "digital", "products."],
  id: ["Saya meriset", "Web3 dan", "membangun produk", "digital."],
  zh: ["我研究", "Web3，", "也打造", "数字产品。"],
  ar: ["أبحث في", "Web3 وأبني", "منتجات", "رقمية."],
};

const GREETING = {
  en: "Hi, I'm Ahmad Choirudin,",
  id: "Hai, saya Ahmad Choirudin,",
  zh: "你好，我是 Ahmad Choirudin，",
  ar: "مرحبًا، أنا Ahmad Choirudin،",
};

export default function Hero() {
  const lines = LINES[lang];
  return (
    <section className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-center overflow-hidden pt-6 pb-4 md:pt-10 md:pb-12">
      <Container className="flex flex-col items-center text-center">
        <p className="hero-up relative z-10 mb-3 font-display text-xl font-bold text-muted md:text-3xl">
          {GREETING[lang]}
        </p>
        <h1
          className="hero-up split relative z-10 font-display text-[clamp(2.25rem,9.5vw,6rem)] font-bold leading-[1] tracking-tight"
          aria-label={lines.join(" ")}
        >
          {lines.map((line, i) => (
            <span key={line} className={`ln ${i > 1 ? "acc" : ""}`} style={{ "--l": i } as React.CSSProperties} aria-hidden="true">
              <span>{line}</span>
            </span>
          ))}
        </h1>

        <div className="hero-up relative z-10 mt-5 flex flex-wrap justify-center gap-3">
          <a href="/work" className="rounded-full bg-[#F59E0B] px-6 py-3.5 text-sm font-medium text-black">
            {t("Explore My Work")}
          </a>
          <a href="/contact" className="rounded-full border border-fg/25 bg-bg px-6 py-3.5 text-sm text-fg">
            {t("Let’s Connect")}
          </a>
        </div>

        <div className="hero-tag w-full overflow-hidden pb-2">
          <IdCard />
        </div>
      </Container>
    </section>
  );
}
