import { t } from "@/i18n";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import StatsCounter from "./StatsCounter";
import DotPortrait from "./DotPortrait";
import { orbIcons } from "@/data/orbIcons";

const TECH = ["React", "Solidity", "Python", "TypeScript", "Tailwind CSS", "Next.js", "JavaScript", "Node.js"];

export default function Introduction() {
  return (
    <Section id="about" className="pb-10 md:pb-12">
      <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr_.8fr]">
        <div data-reveal>
          <SectionHeading eyebrow="About" title="About Me" />
          <p className="mt-8 text-xl leading-8 text-fg">{t("about1")}</p>
          <div className="mt-4 space-y-4 text-base leading-7 text-muted">
            <p>{t("about2")}</p>
            <p>{t("about3")}</p>
          </div>
          <a href="/cv.pdf" download="Ahmad-Choirudin-CV.pdf" className="mt-8 inline-block rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-bg">
            {t("Download CV")}
          </a>
        </div>

        <div data-reveal>
          <DotPortrait
            label="Portrait of Ahmad Choirudin"
            className="mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-line bg-card"
          />
        </div>

        <div data-reveal className="space-y-3">
          <StatsCounter />
          <ul className="grid grid-cols-4 gap-2 rounded-2xl border border-line bg-card p-3">
            {TECH.map((name) => (
              <li key={name} title={name} className="grid aspect-square place-items-center rounded-xl border border-line text-fg">
                <svg viewBox="0 0 24 24" role="img" aria-label={name} className="w-1/2 fill-current">
                  <path d={orbIcons.find((i) => i.name === name)?.path} />
                </svg>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
