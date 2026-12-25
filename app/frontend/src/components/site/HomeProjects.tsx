import { t, lang } from "@/i18n";
import { projects } from "@/data/projects";
import "./home-projects.css";

const TOOLS_LABEL = { en: "technologies used", id: "teknologi yang dipakai", zh: "项技术", ar: "تقنيات مستخدمة" };

export default function HomeProjects({ intro = true }: { intro?: boolean }) {
  const Title = intro ? "h2" : "h1";
  return (
    <div className="hp">
      {intro && (
      <section id="work" className="hp-wall">
        <div className="hp-stage">
        <div className="hp-tilt" aria-hidden="true">
          {[0, 1, 2].map((row) => (
            <div key={row} className="hp-row">
              {Array.from({ length: 6 }, (_, i) => {
                const p = projects[(i + row) % projects.length];
                return <img key={i} src={p.image} alt="" width={1672} height={941} loading="lazy" />;
              })}
            </div>
          ))}
        </div>
        <div className="hp-intro">
          <h2 className="font-display text-display-md">{t("Selected Work")}</h2>
          <p>{t("Selected projects across Web3 research, frontend development, and digital products.")}</p>
          <a className="hp-btn" href="#project-list">{t("Explore My Work")} ↓</a>
        </div>
        </div>
      </section>
      )}

      <section id="project-list" className="hp-list">
        <Title className="font-display text-display-md">{t("Built to connect.")}</Title>
        {projects.map((p, i) => {
          const count = p.tools.split(",").length;
          return (
            <article key={p.slug} className="hp-item" style={{ "--i": i } as React.CSSProperties}>
              <span className="hp-tab" style={{ marginInlineStart: `${1 + i * 2}rem` }}>{t(p.category)}</span>
              <div className="hp-card">
                <a className="hp-shot" href={`/work/${p.slug}`}>
                  <span aria-hidden="true">● ● ●</span>
                  <img src={p.image} alt={`${p.title} project screenshot`} width={1672} height={941} loading="lazy" />
                </a>
                <div>
                  <h3 className="font-display">{p.title}</h3>
                  <p className="line-clamp-3">{t(p.text)}</p>
                  <p className="hp-count"><strong>{count}</strong> {TOOLS_LABEL[lang]}</p>
                  <div className="hp-actions">
                    <a className="hp-btn" href={`/work/${p.slug}`}>{t("Case study")} ↗</a>
                    {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer">{t("Live Demo ↗")}</a>}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
