import "./hero-wall.css";

const NAMES = ["NFT", "Market", "Research", "Wallet", "Airdrop", "Data"];

const COLUMNS = [
  [0, 3, 1, 2], [2, 0, 5, 3], [4, 2, 0, 1], [1, 5, 3, 4],
  [3, 1, 4, 0], [5, 4, 2, 1], [0, 2, 3, 5], [4, 5, 2, 1],
];

export default function HeroWall() {
  return (
    <div className="wall" aria-hidden="true">
      {COLUMNS.map((items, c) => (
        <div key={c} className="wall-col">
          <div className="wall-track">
            {Array(6).fill(items).flat().map((n: number, i: number) => (
              <div key={i} className="folder">
                <div className="folder-tab">{NAMES[n]}</div>
                <div className="folder-body">
                  <img src={`/hero-wall/${n}.webp`} alt="" draggable={false} />
                  <div className="folder-line" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
