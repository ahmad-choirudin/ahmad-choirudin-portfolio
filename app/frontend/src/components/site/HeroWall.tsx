import "./hero-wall.css";

const COLUMNS = [
  [2, 0, 3, 1],
  [3, 4, 0, 5],
  [],
  [4, 2, 1, 5],
  [0, 5, 2, 3],
];

export default function HeroWall() {
  return (
    <div className="wall" aria-hidden="true">
      {COLUMNS.map((items, c) => (
        <div key={c} className="wall-col">
          <div className="wall-track">
            {Array(6).fill(items).flat().map((n: number, i: number) => (
              <img key={i} className="wall-shot" src={`/hero-wall/${n}.webp`} alt="" draggable={false} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
