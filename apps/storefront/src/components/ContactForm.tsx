"use client";

import { useState } from "react";
import { track } from "@/lib/track";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError("");
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          phone: form.get("phone"),
          message: form.get("message"),
        }),
      });
      if (!res.ok) throw new Error((await res.json()).error ?? "Failed");
      track("generate_lead", { method: "contact_form" });
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
      setState("error");
    }
  }

  const field: React.CSSProperties = {
    display: "block",
    width: "100%",
    padding: "10px 12px",
    margin: "6px 0 14px",
    background: "var(--bg-2)",
    border: "1px solid var(--line-2)",
    borderRadius: 8,
    color: "var(--text)",
    fontFamily: "inherit",
    fontSize: 14,
  };

  if (state === "sent") {
    return (
      <div className="notice" style={{ maxWidth: 520 }}>
        ✅ Thanks — your message is on its way to our team. We&apos;ll reply by
        email shortly.
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 520 }}>
      <input name="name" placeholder="Your name" required style={field} />
      <input name="email" type="email" placeholder="Your email" required style={field} />
      <input name="phone" placeholder="Phone (optional)" style={field} />
      <textarea name="message" placeholder="How can we help?" required rows={5} style={field} />
      {state === "error" && <p style={{ color: "#ff6b6b" }}>{error}</p>}
      <button className="btn" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
