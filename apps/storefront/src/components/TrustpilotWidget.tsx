"use client";

import { useEffect, useRef } from "react";

/**
 * Real Trustpilot TrustBox. Renders only when a business-unit id is configured
 * (via NEXT_PUBLIC_TRUSTPILOT_BUSINESS_UNIT_ID, passed as a prop from the
 * server). Loads Trustpilot's official widget bootstrap and shows the live,
 * claimed profile — a genuine third-party reputation signal.
 */
export function TrustpilotWidget({
  businessUnitId,
  templateId = "56278e9abfbbba0bdcd568bc", // Review Collector (public template)
  locale = "en-US",
}: {
  businessUnitId?: string;
  templateId?: string;
  locale?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!businessUnitId) return;
    const SRC =
      "https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js";
    function render() {
      const w = window as unknown as {
        Trustpilot?: { loadFromElement: (el: HTMLElement, force?: boolean) => void };
      };
      if (w.Trustpilot && ref.current) w.Trustpilot.loadFromElement(ref.current, true);
    }
    if ((window as unknown as { Trustpilot?: unknown }).Trustpilot) {
      render();
    } else {
      let s = document.querySelector<HTMLScriptElement>('script[data-tp="1"]');
      if (!s) {
        s = document.createElement("script");
        s.src = SRC;
        s.async = true;
        s.dataset.tp = "1";
        s.onload = render;
        document.body.appendChild(s);
      } else {
        s.addEventListener("load", render);
      }
    }
  }, [businessUnitId, templateId]);

  if (!businessUnitId) return null;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        margin: "44px 0 32px",
      }}
    >
      <div
        ref={ref}
        className="trustpilot-widget"
        data-locale={locale}
        data-template-id={templateId}
        data-businessunit-id={businessUnitId}
        data-style-height="100px"
        data-style-width="260px"
        data-theme="dark"
        style={{ transform: "scale(1.6)", transformOrigin: "center" }}
      >
        <a
          href={`https://www.trustpilot.com/businessunit/${businessUnitId}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Trustpilot
        </a>
      </div>
    </div>
  );
}
