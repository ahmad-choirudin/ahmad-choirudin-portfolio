import { t } from "@/i18n";
import { site } from "@/data/site";
import { orbIcons } from "@/data/orbIcons";
import "./id-card.css";

const COLORS: Record<string, string> = {
  TypeScript: "#3178C6", JavaScript: "#F7DF1E", React: "#61DAFB", "Tailwind CSS": "#06B6D4",
  "Node.js": "#5FA04E", Laravel: "#FF2D20", PHP: "#777BB4", Python: "#3776AB",
  PostgreSQL: "#4169E1", MySQL: "#4479A1", Docker: "#2496ED", "Google Gemini": "#8E75B2", n8n: "#EA4B71",
};

const ROWS = Math.ceil(orbIcons.length / 2);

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
          {orbIcons.map((icon, i) => (
            <span
              key={icon.name}
              className={`tag-logo ${i % 2 ? "tag-logo-r" : "tag-logo-l"}`}
              style={{ top: `${(Math.floor(i / 2) / ROWS) * 94 + 2}%`, color: COLORS[icon.name], animationDelay: `${i * -0.4}s` }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" fill="currentColor"><path d={icon.path} /></svg>
            </span>
          ))}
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
