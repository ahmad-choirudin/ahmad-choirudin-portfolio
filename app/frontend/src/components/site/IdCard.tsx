import { t } from "@/i18n";
import { site } from "@/data/site";
import OrbTech from "./OrbTech";
import "./id-card.css";

const bounce = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".tag-swing").forEach((el) => el.animate(
    [{ translate: "0 0" }, { translate: "0 -2rem" }, { translate: "0 0" }, { translate: "0 -.6rem" }, { translate: "0 0" }],
    { duration: 800, easing: "ease-in-out" },
  ));
};

export default function IdCard() {
  return (
    <div className="tag-split">
      <span className="tag-nail" aria-hidden="true" />
      <div className="tag-drop">
        <div className="tag-swing">
          {/* Orbit logo, selalu di belakang kartu */}
          <div
            aria-hidden="true"
            style={{ position: "absolute", left: "50%", top: "50%", width: "150%", aspectRatio: "1", translate: "-50% -50%", zIndex: 0, pointerEvents: "none" }}
          >
            <OrbTech />
          </div>
          <span className="tag-lanyard" aria-hidden="true" />
          <button type="button" className="tag-card" onClick={bounce} aria-label="Bounce the name tag again">
            <span className="tag-slot" aria-hidden="true" />
            <img src={site.heroImage} alt={site.name} width={1024} height={1280} fetchPriority="high" draggable={false} />
            <strong>CUBBIE</strong>
            <small>{t("Frontend Developer · Indonesia")}</small>
          </button>
        </div>
      </div>
    </div>
  );
}
