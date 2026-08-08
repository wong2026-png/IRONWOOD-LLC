/**
 * Server-side PayPal helpers (Orders v2 REST API). Real money movement.
 * Configured only when both the public Client ID and the server Secret exist —
 * so the PayPal option stays dark until credentials are present.
 */
const CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
const SECRET = process.env.PAYPAL_CLIENT_SECRET;
const BASE =
  process.env.PAYPAL_ENV === "live"
    ? "https://api-m.paypal.com"
    : "https://api-m.sandbox.paypal.com";

/** True when PayPal can actually process a payment (both halves present). */
export function paypalConfigured(): boolean {
  return Boolean(CLIENT_ID && SECRET);
}

async function accessToken(): Promise<string> {
  const auth = Buffer.from(`${CLIENT_ID}:${SECRET}`).toString("base64");
  const res = await fetch(`${BASE}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  if (!res.ok) {
    throw new Error(`PayPal auth failed (${res.status})`);
  }
  const data = (await res.json()) as { access_token: string };
  return data.access_token;
}

/** Create a PayPal order for a store order reference; returns the PayPal order id. */
export async function createPaypalOrder(input: {
  reference: string;
  amountMajor: number;
  currency: string;
  description?: string;
}): Promise<string> {
  const res = await fetch(`${BASE}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${await accessToken()}`,
    },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          custom_id: input.reference,
          description: input.description?.slice(0, 127),
          amount: {
            currency_code: input.currency,
            value: input.amountMajor.toFixed(2),
          },
        },
      ],
    }),
  });
  const data = (await res.json()) as { id?: string; message?: string };
  if (!res.ok || !data.id) {
    throw new Error(data.message || `PayPal create failed (${res.status})`);
  }
  return data.id;
}

/** Capture an approved PayPal order. Returns { status, reference }. */
export async function capturePaypalOrder(
  id: string,
): Promise<{ status: string; reference?: string }> {
  const res = await fetch(`${BASE}/v2/checkout/orders/${id}/capture`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${await accessToken()}`,
    },
  });
  const data = (await res.json()) as {
    status?: string;
    purchase_units?: { payments?: { captures?: { custom_id?: string }[] } }[];
  };
  const reference =
    data.purchase_units?.[0]?.payments?.captures?.[0]?.custom_id;
  return { status: data.status ?? "UNKNOWN", reference };
}
