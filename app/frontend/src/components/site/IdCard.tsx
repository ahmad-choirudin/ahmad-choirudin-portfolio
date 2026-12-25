import { t } from "@/i18n";
import { site } from "@/data/site";
import "./id-card.css";

function Tag({ copy = false }: { copy?: boolean }) {
  const bounce = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Kedua belahan tirai harus memantul bersamaan.
    document.querySelectorAll(".tag-swing").forEach((el) => el.animate(
      [
        { translate: "0 0", rotate: "0deg" },
        { translate: "0 -2.5rem", rotate: "3deg", offset: 0.25 },
        { translate: "0 0", rotate: "-2deg", offset: 0.5 },
        { translate: "0 -.8rem", rotate: "1deg", offset: 0.7 },
        { translate: "0 0", rotate: "0deg" },
      ],
      { duration: 800, easing: "ease-in-out" },
    ));
  };

  return (
    <div className="tag-drop">
      <div className="tag-swing">
        <span className="tag-lanyard" aria-hidden="true" />
        <button type="button" tabIndex={copy ? -1 : undefined} className="tag-card" onClick={bounce} aria-label="Bounce the name tag again">
          <span className="tag-slot" aria-hidden="true" />
          <img src={site.heroImage} alt={site.name} width={1024} height={1280} fetchPriority="high" draggable={false} />
          <strong>CUBBIE</strong>
          <small>{t("Frontend Developer · Indonesia")}</small>
        </button>
      </div>
    </div>
  );
}

// Dua salinan identik: saat digulir, masing-masing hanya menampilkan separuhnya.
export default function IdCard() {
  return (
    <div className="tag-split">
      <span className="tag-nail" aria-hidden="true" />
      <div className="tag-half-l"><Tag /></div>
      <div className="tag-half-r" aria-hidden="true"><Tag copy /></div>
    </div>
  );
}
