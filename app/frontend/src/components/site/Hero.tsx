import { t, lang } from "@/i18n";
import { site } from "@/data/site";
import NetworkBackground from "./NetworkBackground";
import IdCard from "./IdCard";
import { Container } from "./Section";
import ScrambleText from "./ScrambleText";
import LiveHud from "./LiveHud";
import RoleTyper from "./RoleTyper";

const LINES = {
  en: ["Building at the", "intersection of", "Web3, technology &", "community."],
  id: ["Berkarya di", "persimpangan", "Web3, teknologi &", "komunitas."],
  zh: ["立足于", "交汇之处", "Web3、技术与", "社区。"],
  ar: ["أبني عند", "تقاطع", "Web3 والتقنية", "والمجتمع."],
};

export default function Hero() {
  const lines = LINES[lang];
  return (
    <section className="relative isolate flex min-h-[88svh] items-center overflow-hidden pt-16">
      <NetworkBackground />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl"
      />

      <Container className="relative flow-root pb-16 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-12">
        <div className="hero-tag">
          <IdCard />
        </div>

        <div className="hero-in hero-text max-w-3xl">
          <p className="flex items-center gap-3 font-mono text-eyebrow uppercase text-muted">
            <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
            <ScrambleText text={site.role} />
          </p>

          <h1
            className="split mt-8 font-display text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold leading-[1.02] tracking-tight"
            aria-label={lines.join(" ")}
          >
            {lines.map((line, i) => (
              <span
                key={line}
                className={`ln ${i > 1 ? "acc" : ""}`}
                style={{ "--l": i } as React.CSSProperties}
                aria-hidden="true"
              >
                <span>{line}</span>
              </span>
            ))}
          </h1>

          <p className="mt-8 max-w-lg text-base leading-7 text-muted md:text-lg md:leading-8">
            {t("I work across Web3 research, community operations, AI data quality, and frontend development. I contribute to digital ecosystems through research, evaluation, community support, and hands-on projects.")}
          </p>

          <p className="mt-6 font-mono text-sm text-accent md:text-base">
          <span className="text-subtle">&gt; </span>
          <RoleTyper />
          </p>
          
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="/work"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-bg transition hover:-translate-y-0.5 hover:shadow-[0_10px_26px_-10px_rgb(var(--accent-rgb)/0.7)]"
            >
              {t("Explore My Work")}{" "}
              <span
                aria-hidden="true"
                className="shine transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </a>

            <a
              href="/contact"
              className="rounded-full border border-fg/25 px-6 py-3.5 text-sm text-fg transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              {t("Let’s Connect")}
            </a>
          </div>

          <p className="mt-10 inline-flex items-center gap-2.5 rounded-full border border-line bg-bg/40 px-3.5 py-1.5 font-mono text-xs text-muted backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {t("Open to remote opportunities")}
          </p>
          <LiveHud />
        </div>
      </Container>
    </section>
  );
}
