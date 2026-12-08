"use client";

import { useEffect, useState } from "react";

const INTERESTS = [
  "Life insurance",
  "Retirement planning",
  "Employee benefits",
  "Exit / succession planning",
  "Not sure yet",
];

const SITUATIONS = [
  "Self-employed / sole proprietor",
  "Business owner with employees",
  "Contractor / tradesperson",
  "Employed, looking for personal coverage",
  "Other",
];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-purple-400/50 transition-colors";
const labelClass =
  "block text-xs font-medium text-white/40 mb-2 tracking-wide uppercase";

export function IntakeForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    state: "",
    situation: "",
    bestTime: "",
    message: "",
    consent: false,
    website: "", // honeypot: real people never see or fill this
  });
  const [interests, setInterests] = useState<string[]>([]);
  const [tracking, setTracking] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [leadId, setLeadId] = useState("");

  // Capture where this visitor came from (ad link parameters) so the email can say.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const t: Record<string, string> = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src", "ad", "ref"].forEach(
      (k) => {
        const v = p.get(k);
        if (v) t[k] = v.slice(0, 100);
      }
    );
    if (p.get("fbclid")) t.fbclid = "yes";
    if (p.get("gclid")) t.gclid = "yes";
    t.referrer = document.referrer.slice(0, 200);
    t.landing = (window.location.pathname + window.location.search).slice(0, 300);
    setTracking(t);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const toggleInterest = (item: string) => {
    setInterests((cur) =>
      cur.includes(item) ? cur.filter((i) => i !== item) : [...cur, item]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      setError("Please fill in your name, phone number, and email.");
      return;
    }
    if (!form.consent) {
      setError("Please check the box so we're allowed to contact you.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/financial-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, interests, tracking }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setLeadId(data.leadId || "");
        setStatus("success");
      } else {
        setStatus("error");
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-8">
        <div className="w-12 h-12 rounded-full bg-green-500/15 flex items-center justify-center mx-auto mb-5">
          <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">Request received</h3>
        <p className="text-white/45 text-sm leading-relaxed mb-4">
          Thanks, {form.name.split(" ")[0] || "friend"}. We'll reach out within one business day
          at the number or email you gave us.
        </p>
        {leadId && (
          <p className="text-xs text-white/30">
            Reference: <span className="text-white/60 font-mono">{leadId}</span>
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label className={labelClass}>Your name</label>
        <input
          type="text"
          name="name"
          autoComplete="name"
          placeholder="John Smith"
          value={form.name}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Phone</label>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="(540) 555-0100"
            value={form.phone}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Email</label>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="john@example.com"
            value={form.email}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>State</label>
          <input
            type="text"
            name="state"
            autoComplete="address-level1"
            placeholder="Virginia"
            value={form.state}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Best time to call</label>
          <select
            name="bestTime"
            value={form.bestTime}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="" className="bg-[#0a0f1e]">Anytime</option>
            <option value="Morning" className="bg-[#0a0f1e]">Morning</option>
            <option value="Afternoon" className="bg-[#0a0f1e]">Afternoon</option>
            <option value="Evening" className="bg-[#0a0f1e]">Evening</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Which best describes you?</label>
        <select
          name="situation"
          value={form.situation}
          onChange={handleChange}
          className={inputClass}
        >
          <option value="" className="bg-[#0a0f1e]">Select one</option>
          {SITUATIONS.map((s) => (
            <option key={s} value={s} className="bg-[#0a0f1e]">
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>What are you interested in?</label>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((item) => {
            const on = interests.includes(item);
            return (
              <button
                key={item}
                type="button"
                aria-pressed={on}
                onClick={() => toggleInterest(item)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                  on
                    ? "border-purple-400/60 bg-purple-500/20 text-white"
                    : "border-white/10 bg-white/5 text-white/55 hover:bg-white/10"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className={labelClass}>
          Anything else we should know{" "}
          <span className="text-white/20 normal-case font-normal">(optional)</span>
        </label>
        <textarea
          name="message"
          rows={3}
          placeholder="Tell us a little about your situation. Please don't include SSNs or health details."
          value={form.message}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Honeypot — hidden from people, bots tend to fill it */}
      <div className="hidden" aria-hidden="true">
        <label>Website</label>
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
          className="mt-0.5 h-4 w-4 flex-shrink-0 accent-purple-500"
        />
        <span className="text-xs text-white/35 leading-relaxed">
          I agree that Romero & Locksley may contact me by phone, text, or email about financial
          services. Message and data rates may apply. Consent is not a condition of purchase.
        </span>
      </label>

      {error && <p className="text-red-400 text-xs">{error}</p>}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-white py-3.5 text-sm font-semibold text-[#0a0f1e] transition-all duration-200 hover:bg-purple-100 hover:shadow-[0_0_30px_rgba(167,139,250,0.35)] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Sending…" : "Request My Free Consultation →"}
      </button>

      <p className="text-center text-xs text-white/20">
        No obligation. We respond within one business day.
      </p>
    </form>
  );
}