import type { Metadata } from "next";
import { IntakeForm } from "./IntakeForm";

export const metadata: Metadata = {
  title: "Financial Planning for Self-Employed & Business Owners | Romero & Locksley",
  description:
    "Life insurance, retirement planning, employee benefits, and exit planning for self-employed individuals and business owners — and anyone who needs a clear plan.",
};

const services = [
  {
    title: "Life insurance",
    desc: "Protect your family and your income, and keep the business standing if something happens to you.",
  },
  {
    title: "Retirement planning",
    desc: "Options built for people without an employer plan, including retirement income and annuity solutions.",
  },
  {
    title: "Employee benefits",
    desc: "Retirement and insurance benefits that help you attract and keep good people.",
  },
  {
    title: "Exit & succession planning",
    desc: "A plan for selling, passing on, or stepping away from your business on your terms.",
  },
];

const steps = [
  { n: "01", title: "Tell us about you", desc: "Fill out the short form. It takes about a minute." },
  { n: "02", title: "We call you", desc: "A real conversation about your situation, with no pressure and no jargon." },
  { n: "03", title: "Review your options", desc: "We lay out what fits and what doesn't. You decide what, if anything, to do next." },
];

export default function FinancialPage() {
  return (
    <main className="relative flex flex-col min-h-screen overflow-hidden bg-[#0a0f1e]">

      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-[-15%] left-[5%] h-[700px] w-[700px] rounded-full bg-[#1e3a8a] opacity-20 blur-[130px]" />
        <div className="absolute top-[25%] right-[-10%] h-[500px] w-[500px] rounded-full bg-[#7c3aed] opacity-10 blur-[120px]" />
      </div>

      {/* Hero + form */}
      <section className="relative z-10 px-6 pt-32 pb-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-start">

          <div className="lg:pt-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
              <span className="text-xs font-medium tracking-widest text-purple-300 uppercase">
                Financial Planning
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white leading-[1.08] mb-6">
              Plans for people who{" "}
              <span
                className="text-transparent"
                style={{
                  backgroundImage: "linear-gradient(90deg, #a78bfa, #60a5fa)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                run their own show.
              </span>
            </h1>

            <p className="text-lg text-white/50 leading-relaxed mb-5 max-w-xl">
              We mainly help self-employed individuals and small business owners, people who
              don't have an employer handling retirement or insurance for them.
            </p>
            <p className="text-white/40 leading-relaxed mb-8 max-w-xl">
              But our team can help anyone who needs life insurance, retirement planning,
              or a clear plan for what comes next.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {["Licensed & insured in Virginia", "Licensed and in business 7+ years"].map((b) => (
                <div
                  key={b}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2"
                >
                  <svg className="w-4 h-4 text-purple-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="text-xs font-medium text-white/70">{b}</span>
                </div>
              ))}
            </div>

            <a
              href="#intake"
              className="lg:hidden inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#0a0f1e]"
            >
              Get started
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>

          <div
            id="intake"
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 md:p-8 backdrop-blur-sm scroll-mt-28"
          >
            <h2 className="text-xl font-semibold text-white mb-1">Request a free consultation</h2>
            <p className="text-sm text-white/40 mb-6">
              A few quick details and we'll be in touch.
            </p>
            <IntakeForm />
          </div>
        </div>
      </section>

      {/* Who we help */}
      <section className="relative z-10 px-6 py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-purple-500/25 bg-purple-500/[0.05] p-8">
            <p className="text-xs font-medium tracking-widest text-purple-300 uppercase mb-3">
              Our focus
            </p>
            <h3 className="text-xl font-semibold text-white mb-3">
              Self-employed & business owners
            </h3>
            <p className="text-sm text-white/50 leading-relaxed">
              Contractors, tradespeople, and small business owners carry the risk and the
              responsibility. We help you protect your income, build retirement savings,
              take care of your team, and plan your exit.
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-8">
            <p className="text-xs font-medium tracking-widest text-white/40 uppercase mb-3">
              Open to everyone
            </p>
            <h3 className="text-xl font-semibold text-white mb-3">Anyone who needs a plan</h3>
            <p className="text-sm text-white/50 leading-relaxed">
              You don't have to own a business to work with us. If you need life insurance or
              want to get serious about retirement, we're happy to help.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative z-10 px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-widest text-purple-400 uppercase mb-4">
              What we help with
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white leading-tight">
              Protect it. Grow it.{" "}
              <span className="text-white/35">Plan your way out of it.</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((s) => (
              <div key={s.title} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mb-4" />
                <h3 className="text-sm font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-xs text-white/40 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-widest text-purple-400 uppercase mb-4">
              How it works
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white">Simple and no-pressure.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-7">
                <p className="text-xs font-medium tracking-widest text-purple-400 mb-4">{s.n}</p>
                <h3 className="text-base font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <a
              href="#intake"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#0a0f1e] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(167,139,250,0.35)]"
            >
              Request a free consultation
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="relative z-10 px-6 pb-16 pt-6">
        <p className="max-w-4xl mx-auto text-[11px] text-white/25 leading-relaxed">
          Romero & Locksley is licensed in Virginia. Products and services may not be available
          in all states. This page is for general information and is not an offer or solicitation
          in any state where it would be unlawful. Insurance and annuity products are subject to availability,
          underwriting, and state regulations. No specific results are guaranteed. Submitting
          this form does not obligate you to purchase anything and is not an application for
          coverage.
        </p>
      </section>
    </main>
  );
}