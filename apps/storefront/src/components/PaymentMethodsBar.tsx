import { activeRegion } from "@/lib/region";

/**
 * Server-rendered accepted-payments strip (shown site-wide). Lists only the
 * methods genuinely honored in this region — derived from the region's enabled
 * payment methods, so it never over-promises card/PayPal that checkout doesn't
 * actually offer. Region-accurate: US bank transfer, EU SEPA/IBAN, AU PayID/Osko/BSB.
 */
export function PaymentMethodsBar() {
  const region = activeRegion();
  const chip: React.CSSProperties = {
    padding: "4px 12px",
    border: "1px solid var(--line)",
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 600,
    color: "var(--text)",
    background: "var(--panel)",
    whiteSpace: "nowrap",
  };
  const methods = region.paymentMethods
    .filter((m) => m.enabled)
    .map((m) => m.label.replace(/^Pay by Invoice\s*[—-]\s*/i, "").trim());

  return (
    <section
      aria-label="Accepted payment methods"
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        margin: "18px 0 4px",
        padding: "14px",
      }}
    >
      <span style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}>
        🔒 Secure SSL checkout —
      </span>
      {methods.map((m) => (
        <span key={m} style={chip}>
          {m}
        </span>
      ))}
      <span style={{ fontSize: 12.5, color: "var(--muted)" }}>
        · You approve your itemized invoice before any payment is due
      </span>
    </section>
  );
}
