import { useEffect, useRef } from "react";
import { t } from "@/i18n";
import { site } from "@/data/site";
import "./hero-stage.css";

const IMAGES = ["/hero-wall/0.webp", "/projects/web3-research-os.webp", "/projects/airdrop-tracker.webp"];

function Card({ name, side }: { name: string; side: "left" | "right" }) {
  return (
    <div className={`hs-card hs-${side}`}>
      <b>| {name}</b>
      <p className="hs-up">↗ +1.33%</p>
      <p>▣ 12</p>
      <p>◻ 11 items</p>
      <div className="hs-pics">
        <div className="hs-track">
          {[...IMAGES, ...IMAGES].map((src, i) => (
            <img key={i} src={src} alt="" draggable={false} />
          ))}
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
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <>
      <div ref={ref} className="hs">
        <div className="hs-floor" />
        <div className="hs-group">
          <div className="hs-card hs-far hs-left" />
          <div className="hs-card hs-far hs-right" />
          <div className="hs-card hs-peek hs-left" />
          <div className="hs-card hs-peek hs-right" />
          <Card name="NFT" side="left" />
          <Card name="Market" side="right" />

          <div className="hs-folder">
            <div className="hs-shape" />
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
          </div>
        </div>
      </div>
      <p className="hs-hint" aria-hidden="true">🖱 Scroll to explore</p>
    </>
  );
}
