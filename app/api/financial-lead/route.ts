import { NextResponse } from "next/server";
import { Resend } from "resend";

const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string)
  );

// Single-line, length-limited text (safe for subject lines and short fields)
const clean = (v: unknown, max = 200) =>
  String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

function makeLeadId() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `FIN-${date}-${rand}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Honeypot: bots fill the hidden field. Pretend success, send nothing.
    if (clean(body.website)) {
      return NextResponse.json({ success: true, leadId: "" });
    }

    const name = clean(body.name, 100);
    const email = clean(body.email, 150);
    const phone = clean(body.phone, 40);

    if (!name || !email || !phone || !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid name, phone number, and email." },
        { status: 400 }
      );
    }

    const state = clean(body.state, 60);
    const situation = clean(body.situation, 80);
    const bestTime = clean(body.bestTime, 40);
    const message = String(body.message ?? "").trim().slice(0, 2000);
    const interests: string[] = Array.isArray(body.interests)
      ? body.interests.slice(0, 6).map((i: unknown) => clean(i, 60))
      : [];

    const t: Record<string, string> = {};
    if (body.tracking && typeof body.tracking === "object") {
      for (const [k, v] of Object.entries(body.tracking as Record<string, unknown>)) {
        t[clean(k, 30)] = clean(v, 300);
      }
    }

    const leadId = makeLeadId();
    const source = t.utm_source || t.src || (t.referrer ? "referral" : "direct");
    // Who made the content / shared the link (e.g. ?ref=maria). Letters, numbers, - and _ only.
    const ref = (t.ref || "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
    const campaign = t.utm_campaign || "";
    const when = new Date().toLocaleString("en-US", {
      timeZone: "America/New_York",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const subject = `[${leadId}]${ref ? ` [${ref}]` : ""} ${name} — ${source}${campaign ? " / " + campaign : ""}`;

    const row = (label: string, value: string) =>
      value
        ? `<tr><td style="padding:4px 12px 4px 0;color:#666;vertical-align:top;">${esc(label)}</td><td style="padding:4px 0;">${esc(value)}</td></tr>`
        : "";

    const html = `
      <div style="font-family:Arial,sans-serif;font-size:14px;color:#111;">
        <h2 style="margin:0 0 4px;">New financial lead</h2>
        <p style="margin:0 0 8px;color:#666;">Lead ID: <strong>${esc(leadId)}</strong> · ${esc(when)} ET</p>
        ${ref ? `<p style="margin:0 0 16px;font-size:15px;">Content by: <strong>${esc(ref)}</strong></p>` : `<p style="margin:0 0 16px;color:#999;">Content by: (no ref tag, direct or untagged link)</p>`}

        <table style="border-collapse:collapse;margin-bottom:20px;">
          ${row("Name", name)}
          ${row("Phone", phone)}
          ${row("Email", email)}
          ${row("State", state)}
          ${row("Best time to call", bestTime)}
          ${row("Situation", situation)}
          ${row("Interested in", interests.join(", "))}
        </table>

        ${
          message
            ? `<p style="margin:0 0 4px;color:#666;">Message</p>
               <p style="margin:0 0 20px;white-space:pre-wrap;">${esc(message)}</p>`
            : ""
        }

        <h3 style="margin:0 0 6px;">Lead source</h3>
        <table style="border-collapse:collapse;">
          ${row("Source", t.utm_source || t.src || "")}
          ${row("Medium", t.utm_medium || "")}
          ${row("Campaign", t.utm_campaign || "")}
          ${row("Ad / content", t.utm_content || t.ad || "")}
          ${row("Term", t.utm_term || "")}
          ${row("Facebook click ID", t.fbclid ? "present (came from a Meta ad click)" : "")}
          ${row("Google click ID", t.gclid ? "present (came from a Google ad click)" : "")}
          ${row("Referrer", t.referrer || "")}
          ${row("Landing URL", t.landing || "")}
        </table>
        ${
          !t.utm_source && !t.src && !t.fbclid && !t.gclid
            ? `<p style="color:#999;margin-top:8px;">No ad tracking found. This was probably a direct visit or the ad link was missing its tracking tags.</p>`
            : ""
        }
      </div>`;

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Romero & Locksley Leads <contact@romerolocksley.com>",
      to: ["contact@romerolocksley.com"],
      replyTo: email,
      subject,
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "We couldn't send your request. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, leadId });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}