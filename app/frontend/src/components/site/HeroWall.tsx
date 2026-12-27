import "./hero-wall.css";

const COLUMNS = [
  { name: "NFT", items: [2, 0, 3, 1] },
  { name: "Wallet", items: [3, 4, 0, 5] },
  { name: "", items: [] },
  { name: "Market", items: [4, 2, 1, 5] },
  { name: "Research", items: [0, 5, 2, 3] },
];

export default function HeroWall() {
  return (
    <div className="wall" aria-hidden="true">
      {COLUMNS.map(({ name, items }, c) => (
        <div key={c} className="wall-col">
          {name && <div className="wall-tab"><i /><i /><i /></div>}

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
