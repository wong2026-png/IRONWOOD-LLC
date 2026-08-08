import { baseUrlFor, SITE_NAME } from "@repo/seo";
import { ContactForm } from "@/components/ContactForm";
import { activeRegion } from "@/lib/region";

export function generateMetadata() {
  const region = activeRegion();
  const base = baseUrlFor(region.code);
  return {
    title: `Contact Us | ${SITE_NAME} ${region.name}`,
    description: `Get in touch with ${SITE_NAME} ${region.name} — phone, WhatsApp, email, and enquiry form for containers, trailers, equipment and quotes.`,
    alternates: { canonical: `${base}/contact` },
  };
}

export default function ContactPage() {
  const region = activeRegion();
  const c = region.contact;
  const wa = c.whatsapp
    ? `https://wa.me/${c.whatsapp}?text=${encodeURIComponent("Hi Ironwood, I have a question.")}`
    : null;

  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / Contact
      </p>
      <h1>Contact {SITE_NAME}</h1>
      <p className="muted">
        Questions, quotes, or freight enquiries for {region.name}? Reach us any
        way you like — we reply personally.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 14,
          margin: "18px 0 28px",
        }}
      >
        <div className="card">
          <div className="body">
            <b>Email</b>
            <a href={`mailto:${c.email}`} className="price" style={{ fontSize: 15 }}>
              {c.email}
            </a>
          </div>
        </div>
        {c.phone && (
          <div className="card">
            <div className="body">
              <b>Phone</b>
              <a href={`tel:${c.phone.replace(/[^+\d]/g, "")}`} className="price" style={{ fontSize: 15 }}>
                {c.phone}
              </a>
            </div>
          </div>
        )}
        {wa && (
          <div className="card">
            <div className="body">
              <b>WhatsApp</b>
              <a
                className="btn"
                style={{ background: "#25D366", color: "#052e16", marginTop: 6 }}
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        )}
        <div className="card">
          <div className="body">
            <b>Hours</b>
            <span className="muted">{c.hours}</span>
          </div>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 520, marginBottom: 28 }}>
        <div className="body">
          <b>Business address</b>
          <span className="muted" style={{ fontSize: 14 }}>
            {region.business.legalName}
            <br />
            {region.business.addressLines.join(", ")}
            {region.business.taxId ? (
              <>
                <br />
                {region.business.taxIdLabel}: {region.business.taxId}
              </>
            ) : null}
          </span>
        </div>
      </div>

      <h2>Send us a message</h2>
      <ContactForm />
    </>
  );
}
