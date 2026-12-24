import { t } from "@/i18n";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import Rings from "./Rings";
import "./floating.css";

export default function RingsIntro() {
  return (
    <Section id="showcase">
      <div className="rings-panel">
        <SectionHeading eyebrow="Creative Work" title="Built to connect." note="Web3 products, dashboards and marketplaces." />
        <Rings className="rings-canvas" />
        <a href="#work">{t("See the work")} <span aria-hidden="true">↓</span></a>
      </div>
    </Section>
  );
}
