import { useState } from "react";
import { site } from "@/data/site";
import "./id-card.css";

export default function IdCard() {
  const [run, setRun] = useState(0);

  return (
    <div key={run} className="tag-drop">
      <div className="tag-swing">
        <span className="tag-strap" aria-hidden="true" />
        <span className="tag-clip" aria-hidden="true" />
        <button type="button" className="tag-card" onClick={() => setRun(run + 1)} aria-label="Drop the name tag again">
          <img src={site.heroImage} alt={site.name} width={1024} height={1280} fetchPriority="high" draggable={false} />
          <strong>{site.name}</strong>
          <small>Digital Professional · Indonesia</small>
        </button>
      </div>
    </div>
  );
}
