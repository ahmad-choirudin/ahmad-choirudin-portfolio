import { useEffect, useRef } from "react";
import { t } from "@/i18n";
import { site } from "@/data/site";
import { orbIcons } from "@/data/orbIcons";
import { COLORS } from "./OrbTech";
import "./hero-stage.css";

const LOGOS = [[7, 7], [86, 14], [89, 24], [5, 38], [89, 39], [5, 52], [89, 53]];
const STARS = [[92, 5], [6, 23], [14, 66], [85, 64]];
const FIGURES = ["7% 8%", "88% 45%", "18% 94%"];
const FOLDER = "M1 9Q1 1 9 1H28Q32 1 35 4Q38 7 43 7H91Q99 7 99 15V123Q99 131 91 131H9Q1 131 1 123Z";
const SIDE = "M1 7Q1 1 7 1H18Q21 1 23 4Q25 7 28 7H43Q49 7 49 13V95Q49 101 43 101H7Q1 101 1 95Z";

function Card({ name, side }: { name: string; side: "left" | "right" }) {
  return (
    <div className={`hs-card hs-${side}`}>
      <svg className="hs-line" viewBox="0 0 50 102" preserveAspectRatio="none"><path d={SIDE} /></svg>
      <div className="hs-info">
        <b>{name}</b>
        <p className="hs-up">↗ +1.33%</p>
        <p>▤ 12</p>
        <p>▢ 11 items</p>
        <div className="hs-pics">
          <div className="hs-track">
            {[...FIGURES, ...FIGURES].map((pos, i) => (
              <i key={i} style={{ backgroundPosition: pos }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroStage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current?.closest("section");
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      root.style.setProperty("--r", String(Math.min(1, Math.max(0, scrollY / root.offsetHeight))));
    };
    const schedule = () => { raf ||= requestAnimationFrame(update); };
    update();
    addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <>
      <div className="hs-sky" aria-hidden="true">
        {orbIcons.slice(0, LOGOS.length).map((icon, i) => (
          <span key={icon.name} className="hs-logo" style={{ left: `${LOGOS[i][0]}%`, top: `${LOGOS[i][1]}%`, color: COLORS[icon.name], animationDelay: `-${i * 0.6}s` }}>
            <svg viewBox="0 0 24 24" fill="currentColor"><path d={icon.path} /></svg>
          </span>
        ))}
        {STARS.map(([x, y], i) => (
          <span key={i} className="hs-star" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `-${i}s` }} />
        ))}
      </div>

      <div ref={ref} className="hs">
        <div className="hs-floor" />
        <div className="hs-group">
          <div className="hs-peek hs-left" />
          <div className="hs-peek hs-right" />
          <Card name="NFT" side="left" />
          <Card name="Market" side="right" />

          <div className="hs-folder">
            <svg width="0" height="0">
              <clipPath id="hs-clip" clipPathUnits="objectBoundingBox">
                <path d={FOLDER} transform="scale(0.01 0.0075758)" />
              </clipPath>
            </svg>
            <div className="hs-body">
              <div className="hs-photo">
                <img src={site.heroImage} alt={site.name} fetchPriority="high" />
              </div>
              <div className="hs-name">
                <span aria-hidden="true">↗</span>
                <strong>CUBBIE</strong>
                <small>{t("Frontend Developer · Indonesia")}</small>
              </div>
            </div>
            <svg className="hs-line" viewBox="0 0 100 132"><path d={FOLDER} /></svg>
          </div>
        </div>
      </div>

      <p className="hs-hint" aria-hidden="true"><i />Scroll to explore</p>
    </>
  );
}
