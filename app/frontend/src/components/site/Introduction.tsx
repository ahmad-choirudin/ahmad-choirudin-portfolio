import { t } from "@/i18n";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import StatsCounter from "./StatsCounter";
import DotPortrait from "./DotPortrait";

export default function Introduction() {
  return (
    <Section id="about" className="pb-10 md:pb-12">
      <div className="grid gap-12 md:grid-cols-12 md:gap-16">
        <div data-reveal className="md:col-span-7">
          <SectionHeading eyebrow="About" title="About Me" />

          <p className="mt-8 text-xl leading-8 text-fg md:text-2xl md:leading-9">
            {t("about1")}
          </p>

          <div className="mt-6 space-y-5 text-base leading-7 text-muted">
            <p>
              {t("about2")}
            </p>

            <p>
              {t("about3")}
            </p>
          </div>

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

      <div
        data-reveal
        className="mt-16 border-t border-line pt-10 md:mt-24 md:pt-12"
      >
        <StatsCounter />
      </div>
    </Section>
  );
}
