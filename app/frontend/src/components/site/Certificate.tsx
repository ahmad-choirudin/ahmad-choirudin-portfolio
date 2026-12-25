import { t } from "@/i18n";
import { useCallback, useEffect, useRef, useState } from "react";
import { certificates } from "../../data/certificate";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import "./certificate.css";

type Cert = (typeof certificates)[number];

function Lightbox({ cert, onClose }: { cert: Cert; onClose: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeBtn.current?.focus();
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      
      const nodes = dialog.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!nodes || nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} certificate`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
    >
      <button
        ref={closeBtn}
        type="button"
        onClick={onClose}
        aria-label={t("Close")}
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-fg/25 bg-bg/70 text-lg text-fg backdrop-blur transition-colors hover:border-accent hover:text-accent"
      >
        ✕
      </button>

      <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <img
          src={cert.image}
          alt={`${cert.title} certificate`}
          className="max-h-[78vh] w-full rounded-xl bg-white object-contain"
        />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-accent">{cert.issuer}</p>
            <p className="mt-1 font-display text-lg font-semibold text-fg">{cert.title}</p>
          </div>
          <a
            href={cert.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-fg/25 px-4 py-2 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
          >
            {t("View Certificate ↗")}
          </a>
        </div>
      </div>
    </div>
  );
}

export function Certificate() {
  const [zoom, setZoom] = useState<Cert | null>(null);
  const [expanded, setExpanded] = useState(false);
  const trigger = useRef<HTMLElement | null>(null);

  const open = (c: Cert, el: HTMLElement) => {
    trigger.current = el;
    setZoom(c);
  };

  const close = useCallback(() => {
    setZoom(null);
    trigger.current?.focus();
  }, []);

  const toggle = () => {
    if (expanded) {
      document.getElementById("credentials")?.scrollIntoView({ block: "start" });
    }
    setExpanded(!expanded);
  };

  const card = (c: Cert, copy: boolean) => (
    <li key={c.image} className="cert-item">
      <button
        type="button"
        tabIndex={copy ? -1 : undefined}
        onClick={(e) => open(c, e.currentTarget)}
        aria-label={`Enlarge ${c.title} certificate`}
      >
        <img src={c.image} alt={`${c.title} certificate`} loading="lazy" />
        <span className="cert-caption">
          <span>{c.title}</span>
          <small>{c.issuer}</small>
        </span>
      </button>
    </li>
  );

  return (
    <Section id="credentials">
      <SectionHeading
        eyebrow="Learning & Credentials"
        title="Certificates"
        note="Selected blockchain learning achievements focused on smart contracts, testing, and decentralized application development."
      />

      {!expanded ? (
        <div className="cert-marquee">
          {[0, 1].map((row) => (
            <div key={row} className="cert-track">
              {[0, 1].map((copy) => (
                <ul key={copy} className="cert-set" aria-hidden={copy === 1}>
                  {certificates.filter((_, i) => i % 2 === row).map((c) => card(c, copy === 1))}
                </ul>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <ul className="cert-grid">{certificates.map((c) => card(c, false))}</ul>
      )}

      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={toggle}
          aria-expanded={expanded}
          className="rounded-full border border-fg/25 px-6 py-3 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
        >
          {expanded ? t("Show less") : t("View all {n} certificates").replace("{n}", String(certificates.length))}
        </button>
      </div>

      {zoom && <Lightbox cert={zoom} onClose={close} />}
    </Section>
  );
}

export default Certificate;
