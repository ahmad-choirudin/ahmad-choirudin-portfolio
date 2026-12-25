import "./hero-wall.css";

// Tiap angka = satu potongan proyek di public/hero-wall/.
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
            {/* Dua salinan supaya putarannya tanpa sambungan. */}
            {[...items, ...items].map((n, i) => (
              <img key={i} src={`/hero-wall/${n}.webp`} alt="" draggable={false} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
