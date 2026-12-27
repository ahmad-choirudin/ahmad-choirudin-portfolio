import { t } from "@/i18n";
import { site } from "@/data/site";
import "./hero-folder.css";

const COLUMNS = [
  { name: "NFT", items: [0, 1] },
  { name: "", items: [] },
  { name: "Market", items: [1, 0] },
];

const TAB =
  "M0 28V11Q0 1 10 1H46C62 1 60 16 76 16" +
  "H90Q100 16 100 26V28Z";

const FOLDER =
  "M1 1H88L104 18H214L230 1H317V150" +
  "H244L206 198H12L1 184Z";

export default function HeroFolder() {
  return (
    <>
      <div className="wall" aria-hidden="true">
        {COLUMNS.map(({ name, items }, c) => (
          <div key={c} className="wall-col">
            <div className="wall-tab">
              <svg viewBox="0 0 100 28" preserveAspectRatio="none">
                <path d={TAB} />
              </svg>
              <b>{name}</b>
            </div>
            <div className="wall-window">
              <div className="wall-track">
                {[...items, ...items, ...items, ...items].map((n, i) => (
                  <img
                    key={i}
                    className="wall-shot"
                    src={`/hero-wall/${n}.webp`}
                    alt=""
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hf">
        <div className="hf-stage tag-card">
          <div className="hf-photo">
            <img src={site.heroImage} alt={site.name} />
          </div>
          <svg
            className="hf-folder"
            viewBox="0 0 318 200"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d={FOLDER} />
          </svg>
          <div className="hf-label">
            <strong>CUBBIE</strong>
            <small>{t("Frontend Developer · Indonesia")}</small>
          </div>
        </div>
      </div>
    </>
  );
}
