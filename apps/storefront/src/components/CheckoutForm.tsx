"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";

interface PaymentOption {
  kind: string;
  label: string;
}

interface RenderField {
  render: (sel: string) => void;
}
interface CardFieldsInstance {
  isEligible: () => boolean;
  NumberField: () => RenderField;
  ExpiryField: () => RenderField;
  CVVField: () => RenderField;
  submit: () => Promise<void>;
}
interface PayPalNS {
  Buttons: (config: {
    createOrder: () => Promise<string>;
    onApprove: (data: { orderID: string }) => Promise<void>;
    onError?: (err: unknown) => void;
    style?: Record<string, string>;
  }) => { render: (sel: string) => void };
  CardFields: (config: {
    createOrder: () => Promise<string>;
    onApprove: (data: { orderID: string }) => Promise<void>;
    onError?: (err: unknown) => void;
  }) => CardFieldsInstance;
}

export function CheckoutForm({
  slug,
  quoteOnly,
  paymentOptions,
  title,
  valueMajor,
  currency,
  paypalClientId,
}: {
  slug: string;
  quoteOnly: boolean;
  paymentOptions: PaymentOption[];
  title: string;
  valueMajor?: number;
  currency: string;
  paypalClientId?: string;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cardReady, setCardReady] = useState(false); // account eligible + SDK loaded
  const [cardOpen, setCardOpen] = useState(false); // user revealed the form
  const [cardBusy, setCardBusy] = useState(false); // submitting a card payment
  const formRef = useRef<HTMLFormElement>(null);
  const cardFieldsRef = useRef<CardFieldsInstance | null>(null);
  const cardMountedRef = useRef(false);
  const showPaypal = !quoteOnly && !!paypalClientId;

  function readCustomer(): {
    payload: { slug: string; quantity: number; customer: Record<string, unknown> };
    ok: boolean;
  } {
    const fd = new FormData(formRef.current!);
    const required = [
      "name",
      "email",
      "addressLine1",
      "city",
      "stateOrProvince",
      "postalCode",
      "countryCode",
    ];
    const ok = required.every((k) => String(fd.get(k) ?? "").trim().length > 0);
    return {
      ok,
      payload: {
        slug,
        quantity: Number(fd.get("quantity") ?? 1),
        customer: {
          name: fd.get("name"),
          email: fd.get("email"),
          phone: fd.get("phone"),
          addressLine1: fd.get("addressLine1"),
          city: fd.get("city"),
          stateOrProvince: fd.get("stateOrProvince"),
          postalCode: fd.get("postalCode"),
          countryCode: fd.get("countryCode"),
        },
      },
    };
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const { payload } = readCustomer();
    const form = new FormData(e.currentTarget);
    const body = {
      ...payload,
      paymentKind: (form.get("paymentKind") as string) || undefined,
    };
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Order failed");
      if (quoteOnly) {
        track("generate_lead", { method: "quote_request", item_name: title, currency });
      } else {
        track("purchase", {
          transaction_id: data.reference,
          value: valueMajor,
          currency,
          items: [{ item_id: slug, item_name: title, price: valueMajor }],
        });
      }
      const pk = body.paymentKind ? `&pk=${body.paymentKind}` : "";
      window.location.href = `/checkout/confirmation/${data.reference}?quote=${
        quoteOnly ? 1 : 0
      }${pk}`;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Order failed");
      setSubmitting(false);
    }
  }

  // Load the PayPal SDK; render the button and prepare (but don't mount) card fields.
  useEffect(() => {
    if (!showPaypal) return;
    const SRC = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(
      paypalClientId!,
    )}&currency=${currency}&intent=capture&components=buttons,card-fields`;
    let cancelled = false;

    const createOrder = async () => {
      setError(null);
      const { ok, payload } = readCustomer();
      if (!ok) {
        setError("Please fill in your name, email and full delivery address first.");
        throw new Error("missing fields");
      }
      const res = await fetch("/api/paypal/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.id) throw new Error(data.error ?? "PayPal error");
      return data.id as string;
    };

    const onApprove = async ({ orderID }: { orderID: string }) => {
      const res = await fetch(`/api/paypal/orders/${orderID}/capture`, {
        method: "POST",
      });
      const data = await res.json();
      if (data.status === "COMPLETED" && data.reference) {
        track("purchase", {
          transaction_id: data.reference,
          value: valueMajor,
          currency,
          items: [{ item_id: slug, item_name: title, price: valueMajor }],
        });
        window.location.href = `/checkout/confirmation/${data.reference}?paid=1&pk=paypal`;
      } else {
        setError("Payment could not be completed. Please try again.");
        setCardBusy(false);
      }
    };

    function setup() {
      const w = (window as unknown as { paypal?: PayPalNS }).paypal;
      if (!w || cancelled) return;

      const btnBox = document.getElementById("paypal-buttons");
      if (btnBox) {
        btnBox.innerHTML = "";
        w.Buttons({
          style: { layout: "vertical", color: "gold", shape: "rect", label: "paypal" },
          createOrder,
          onApprove,
          onError: () => setError("Something went wrong with PayPal. Please try again."),
        }).render("#paypal-buttons");
      }

      // Prepare card fields — eligibility only; mount later, once revealed.
      try {
        const cf = w.CardFields({
          createOrder,
          onApprove,
          onError: () => {
            setError("Card payment failed. Please check the details and try again.");
            setCardBusy(false);
          },
        });
        if (cf.isEligible()) {
          cardFieldsRef.current = cf;
          setCardReady(true);
        }
      } catch {
        /* card not available — PayPal button still works */
      }
    }

    if ((window as unknown as { paypal?: unknown }).paypal) {
      setup();
    } else {
      let s = document.querySelector<HTMLScriptElement>('script[data-paypal="1"]');
      if (!s) {
        s = document.createElement("script");
        s.src = SRC;
        s.dataset.paypal = "1";
        s.onload = setup;
        document.body.appendChild(s);
      } else {
        s.addEventListener("load", setup);
      }
    }
    return () => {
      cancelled = true;
    };
  }, [showPaypal, paypalClientId, currency, slug, title, valueMajor]);

  // Mount the hosted card fields only once the form is revealed (so the
  // iframes size correctly — hosted fields mis-render inside display:none).
  useEffect(() => {
    if (!cardOpen || cardMountedRef.current) return;
    const cf = cardFieldsRef.current;
    if (!cf) return;
    cf.NumberField().render("#cf-number");
    cf.ExpiryField().render("#cf-expiry");
    cf.CVVField().render("#cf-cvv");
    cardMountedRef.current = true;
  }, [cardOpen]);

  function payByCard() {
    setError(null);
    const { ok } = readCustomer();
    if (!ok) {
      setError("Please fill in your name, email and full delivery address first.");
      return;
    }
    const cf = cardFieldsRef.current;
    if (!cf) return;
    setCardBusy(true);
    cf.submit().catch(() => {
      setError("Card payment failed. Please check the details and try again.");
      setCardBusy(false);
    });
  }

  const field: React.CSSProperties = {
    display: "block",
    width: "100%",
    padding: "10px 12px",
    margin: "6px 0 14px",
    background: "#0f1113",
    border: "1px solid #262b30",
    borderRadius: 8,
    color: "#e8eaed",
  };
  const cardBox: React.CSSProperties = {
    height: 44,
    padding: "2px 12px",
    background: "#0f1113",
    border: "1px solid #262b30",
    borderRadius: 8,
    marginBottom: 10,
  };

  return (
    <form ref={formRef} onSubmit={onSubmit} style={{ maxWidth: 520 }}>
      <input name="name" placeholder="Full name" required style={field} />
      <input name="email" type="email" placeholder="Email" required style={field} />
      <input name="phone" placeholder="Phone (optional)" style={field} />
      <input name="addressLine1" placeholder="Delivery address" required style={field} />
      <input name="city" placeholder="City / suburb" required style={field} />
      <input name="stateOrProvince" placeholder="State / province" required style={field} />
      <input name="postalCode" placeholder="Postcode / ZIP" required style={field} />
      <input name="countryCode" placeholder="Country" required style={field} />
      <input name="quantity" type="number" min={1} defaultValue={1} style={field} />

      {!quoteOnly && paymentOptions.length > 0 && (
        <select name="paymentKind" style={field} defaultValue={paymentOptions[0]?.kind}>
          {paymentOptions.map((o) => (
            <option key={o.kind} value={o.kind}>
              {o.label}
            </option>
          ))}
        </select>
      )}

      {!quoteOnly && (
        <p style={{ fontSize: 13, lineHeight: 1.5, color: "var(--muted)", margin: "2px 0 12px", padding: "10px 12px", background: "var(--bg-2)", border: "1px solid var(--line)", borderRadius: 8 }}>
          <b style={{ color: "var(--text)" }}>Direct Bank Transfer is our preferred payment</b> — fastest to clear and fee-free. Place your order to receive an itemized invoice with ACH / wire details. PayPal and card are also accepted below.
        </p>
      )}

      {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}

      <button className="btn" type="submit" disabled={submitting}>
        {submitting
          ? "Placing order…"
          : quoteOnly
            ? "Request quote"
            : "Place order — receive invoice"}
      </button>

      {showPaypal && (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              margin: "18px 0 12px",
              color: "var(--muted)",
              fontSize: 13,
            }}
          >
            <span style={{ flex: 1, height: 1, background: "#262b30" }} />
            or pay securely now
            <span style={{ flex: 1, height: 1, background: "#262b30" }} />
          </div>

          <div id="paypal-buttons" />

          {cardReady && !cardOpen && (
            <button
              type="button"
              onClick={() => setCardOpen(true)}
              style={{
                width: "100%",
                marginTop: 10,
                padding: "12px",
                background: "transparent",
                border: "1px solid #3a3f45",
                borderRadius: 8,
                color: "#e8eaed",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              💳 Pay by debit / credit card
            </button>
          )}

          {cardReady && cardOpen && (
            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 8 }}>
                Card details
              </div>
              <div id="cf-number" style={cardBox} />
              <div style={{ display: "flex", gap: 10 }}>
                <div id="cf-expiry" style={{ ...cardBox, flex: 1 }} />
                <div id="cf-cvv" style={{ ...cardBox, flex: 1 }} />
              </div>
              <button
                type="button"
                onClick={payByCard}
                disabled={cardBusy}
                className="btn"
                style={{ width: "100%", marginTop: 4 }}
              >
                {cardBusy ? "Processing…" : "Pay by card"}
              </button>
            </div>
          )}

          <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 10 }}>
            🔒 Secure checkout · PayPal, debit or credit card. Covered by PayPal
            Buyer Protection.
          </p>
        </>
      )}

      {!quoteOnly && (
        <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 8 }}>
          Prefer an invoice? Place the order above and we email itemized
          bank-transfer details, due within{" "}
          <a href="/billing" style={{ color: "var(--accent)" }}>
            our payment terms
          </a>
          .
        </p>
      )}
    </form>
  );
}
