import "./hero-wall.css";

const COLUMNS = [
  { name: "NFT", items: [0, 1] },
  { name: "Wallet", items: [1, 0] },
  { name: "", items: [] },
  { name: "Market", items: [0, 1] },
  { name: "Research", items: [1, 0] },
];

export default function HeroWall() {
  return (
    <div className="wall" aria-hidden="true">
      {COLUMNS.map(({ name, items }, c) => (
        <div key={c} className="wall-col">
          {name && <div className="wall-tab"><i /></div>}

          <div className="wall-window">
            <div className="wall-track">
              {Array(4)
                .fill(items)
                .flat()
                .map((n: number, i: number) => (
                  <img
                    key={i}
                    className="wall-shot"
                    src={`/hero-wall/${n}.webp`}
                    alt=""
                    loading="eager"
                    decoding="async"
                    draggable={false}
                  />
                ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
