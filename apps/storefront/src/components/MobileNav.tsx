"use client";

import { useState } from "react";
import { TAXONOMY } from "@repo/catalog";

/** Localised labels are resolved server-side and passed in — this is a client
 *  component, so it cannot read REGION (not a NEXT_PUBLIC var). */
export function MobileNav({
  labels,
  availGroups,
  availSubs,
}: {
  labels?: {
    groups?: Record<string, string>;
    subs?: Record<string, string>;
    all?: string;
    bundles?: string;
    guides?: string;
    contact?: string;
  };
  availGroups?: string[];
  availSubs?: string[];
}) {
  const groups = TAXONOMY.filter(
    (g) => !availGroups || availGroups.includes(g.slug),
  );
  const subShown = (gSlug: string, sSlug: string) =>
    !availSubs || availSubs.includes(`${gSlug}/${sSlug}`);
  const gName = (slug: string, fallback: string) =>
    labels?.groups?.[slug] ?? fallback;
  const sName = (slug: string, fallback: string) =>
    labels?.subs?.[slug] ?? fallback;
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="mobile-nav">
      <button
        className="hamburger"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "✕" : "☰"}
      </button>

      {open && (
        <>
          <div className="mobile-scrim" onClick={close} />
          <nav className="mobile-menu">
            <a className="mm-link mm-accent" href="/bundles" onClick={close}>
              {labels?.bundles ?? "Bundles"}
            </a>
            <a className="mm-link" href="/guides" onClick={close}>
              {labels?.guides ?? "Buying Guides"}
            </a>
            <a className="mm-link" href="/contact" onClick={close}>
              {labels?.contact ?? "Contact"}
            </a>
            <div className="mm-divider" />
            {groups.map((g) => (
              <details key={g.slug} className="mm-group">
                <summary>{gName(g.slug, g.name)}</summary>
                <a className="mm-sub mm-sub-all" href={`/${g.slug}`} onClick={close}>
                  {labels?.all ?? "All"} {gName(g.slug, g.name)}
                </a>
                {g.subcategories
                  .filter((s) => subShown(g.slug, s.slug))
                  .map((s) => (
                  <a
                    key={s.slug}
                    className="mm-sub"
                    href={`/${g.slug}/${s.slug}`}
                    onClick={close}
                  >
                    {sName(s.slug, s.name)}
                  </a>
                ))}
              </details>
            ))}
          </nav>
        </>
      )}
    </div>
  );
}
