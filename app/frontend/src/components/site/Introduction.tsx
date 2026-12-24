import { t } from "@/i18n";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import StatsCounter from "./StatsCounter";
import DotPortrait from "./DotPortrait";
import { services } from "@/data/services";

export default function Introduction() {
  return (
    <Section id="about">
      <div className="grid gap-12 md:grid-cols-12 md:gap-16">
        <div data-reveal className="md:col-span-7">
          <SectionHeading eyebrow="About" title="About Me" />

          <p className="mt-8 text-xl leading-8 text-fg md:text-2xl md:leading-9">{t("about1")}</p>
          <p className="mt-6 text-base leading-7 text-muted">{t("about3")}</p>

          <div className="mt-10">
            <StatsCounter />
          </div>

          <ul className="mt-10 border-t border-line">
            {services.map((s) => (
              <li key={s.tab} className="border-b border-line py-4">
                <h3 className="font-display text-lg text-fg">{t(s.title)}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">
                  {s.items.slice(0, 2).map((item) => t(item)).join(" · ")}
                </p>
              </li>
            ))}
          </ul>

          <a href="/cv.pdf" download="Ahmad-Choirudin-CV.pdf" className="mt-8 inline-block rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-bg">
            {t("Download CV")}
          </a>
        </div>

        <div data-reveal className="md:col-span-5">
          <DotPortrait
            label="Portrait of Ahmad Choirudin"
            className="aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-line bg-card md:ml-auto"
          />
        </div>
      </div>
    </Section>
  );
}
