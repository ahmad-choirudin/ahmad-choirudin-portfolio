import { t } from "@/i18n";
import { site } from "@/data/site";
import "./hero-folder.css";

const COLUMNS = [
  { name: "NFT", side: "left", items: [0, 1, 2] },
  { name: "Market", side: "right", items: [2, 0, 1] },
];

export default function HeroFolder() {
  return (
    <div className="hf">
      <div className="hf-stage tag-card">
        {COLUMNS.map(({ name, side, items }) => (
          <div key={side} className={`hf-col hf-${side}`} aria-hidden="true">
            <b>{name}</b>
            <div className="hf-window">
              <div className="hf-track">
                {[...items, ...items].map((n, i) => (
                  <img key={i} src={`/hero-wall/${n}.webp`} alt="" />
                ))}
              </div>
            </div>
          </div>
        ))}
        <div className="hf-photo">
          <img src={site.heroImage} alt={site.name} fetchPriority="high" />
        </div>
        <svg className="hero-map" viewBox="0 0 318 200" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0H88L104 16H214L230 0H318V150H244L206 188H12L0 176Z" />
        </svg>
        <div className="hf-label">
          <strong>CUBBIE</strong>
          <small>{t("Frontend Developer · Indonesia")}</small>
        </div>
      </div>
    </div>
  );
}
