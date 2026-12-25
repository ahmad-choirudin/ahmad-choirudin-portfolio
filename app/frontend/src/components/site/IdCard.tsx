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
          <defs>
            <linearGradient id="tag-metal" x1="0" x2="1">
              <stop offset="0" stopColor="#6b6b6b" />
              <stop offset=".45" stopColor="#f2f2f2" />
              <stop offset="1" stopColor="#7a7a7a" />
            </linearGradient>
          </defs>
          <path className="tag-band" d="M24 0 L117 826" />
          <path className="tag-band" d="M216 0 L123 826" />
          <path className="tag-stitch" d="M24 0 L117 826 M216 0 L123 826" />
          <rect x="107" y="816" width="26" height="22" rx="4" fill="url(#tag-metal)" />
          <circle cx="120" cy="847" r="10" fill="none" stroke="url(#tag-metal)" strokeWidth="5" />
          <rect x="113" y="855" width="14" height="20" rx="4" fill="url(#tag-metal)" />
          <path d="M115 872 V891 Q115 898 120 898 Q125 898 125 891 V872" fill="none" stroke="url(#tag-metal)" strokeWidth="5" />
        </svg>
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
