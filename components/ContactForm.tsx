"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { business } from "@/data/business";
import { contactSchema, fieldErrors, inquiryTypes } from "@/lib/contact";

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed" | "limited">("idle");
  const started = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  useEffect(() => { started.current = Date.now(); }, []);
  useEffect(() => { if (state === "sent") done.current?.focus(); }, [state]);

  const showErrors = (f: Record<string, string>) => {
    setErrors(f);
    const first = ["name", "email", "phone", "type", "message", "consent"].find((k) => f[k]);
    if (first) form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus();
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = { ...Object.fromEntries(f), consent: f.get("consent") === "on" };
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) return showErrors(fieldErrors(parsed.error));
    setErrors({});
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, website: f.get("website"), elapsed: Date.now() - started.current }),
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.ok) return setState("sent");
      if (out.fields) { setState("idle"); return showErrors(out.fields); }
      setState(res.status === 429 ? "limited" : "failed");
    } catch { setState("failed"); }
  }

  if (state === "sent") return (
    <div ref={done} tabIndex={-1} className="border border-white/20 p-8 outline-none"><h3 className="display d-2">Message sent</h3><p className="mt-3 text-lg">The studio will reply by email. For a same-day appointment, call <a className="link" href={business.phoneHref}>{business.phone}</a>.</p></div>
  );

  const aria = (n: string) => ({ "aria-invalid": errors[n] ? true : undefined, "aria-describedby": errors[n] ? `${n}-err` : undefined });
  const err = (n: string) => errors[n] && <p id={`${n}-err`} className="mt-2 text-[#f0a59a]">{errors[n]}</p>;
  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-6 sm:grid-cols-2">
      <div><label htmlFor="name" className="mb-2 block font-medium">Full name</label><input id="name" name="name" autoComplete="name" className="field" {...aria("name")} />{err("name")}</div>
      <div><label htmlFor="email" className="mb-2 block font-medium">Email</label><input id="email" name="email" type="email" autoComplete="email" className="field" {...aria("email")} />{err("email")}</div>
      <div><label htmlFor="phone" className="mb-2 block font-medium">Phone (optional)</label><input id="phone" name="phone" type="tel" autoComplete="tel" className="field" {...aria("phone")} />{err("phone")}</div>
      <div><label htmlFor="type" className="mb-2 block font-medium">Inquiry type</label><select id="type" name="type" className="field" defaultValue="" {...aria("type")}><option value="" disabled>Choose one</option>{inquiryTypes.map((t) => <option key={t}>{t}</option>)}</select>{err("type")}</div>
      <div className="sm:col-span-2"><label htmlFor="message" className="mb-2 block font-medium">Message</label><textarea id="message" name="message" rows={6} className="field" {...aria("message")} />{err("message")}</div>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="sm:col-span-2"><label className="flex items-start gap-3"><input type="checkbox" name="consent" className="mt-1 size-5 shrink-0 accent-ivory" {...aria("consent")} /><span>I agree that the studio may use these details to reply to my message.</span></label>{err("consent")}</div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={state === "sending"} className="btn btn-solid bevel disabled:opacity-60">{state === "sending" ? "Sending" : "Send Message"}</button>
        <div role="alert">
          {state === "failed" && <p className="mt-5 max-w-lg">Your message was not sent. Email <a className="link" href={`mailto:${business.email}`}>{business.email}</a> or call <a className="link" href={business.phoneHref}>{business.phone}</a> instead. Your text is still here to copy.</p>}
          {state === "limited" && <p className="mt-5 max-w-lg">That was several messages in a short time, so this one was not sent. Wait ten minutes, or call <a className="link" href={business.phoneHref}>{business.phone}</a>.</p>}
        </div>
      </div>
    </form>
  );
}
