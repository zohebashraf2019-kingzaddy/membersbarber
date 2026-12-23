import type { CSSProperties, ReactNode } from "react";

/** Page title block. `lines` are uncovered one after another. */
export function PageHead({ lines, children, media }: { lines: string[]; children?: ReactNode; media?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-obsidian pb-14 pt-36 lg:pb-20 lg:pt-48">
      {media && <div className="absolute inset-0 -z-10">{media}<div className="absolute inset-0 bg-obsidian/60" /><div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" /></div>}
      <div className="wrap">
        <h1 className="display d-page">
          {lines.map((l, i) => <span key={l} className="line" style={{ "--d": `${i * 0.1}s` } as CSSProperties}><span>{l} </span></span>)}
        </h1>
        {children && <div className="fade mt-8 max-w-2xl lg:ml-[33.33%]" style={{ "--d": "0.4s" } as CSSProperties}>{children}</div>}
      </div>
    </section>
  );
}
