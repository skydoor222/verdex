"use client";
import { useState, useEffect, useRef } from "react";
import { t, type Lang } from "./i18n";

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/* ─── Language toggle ─── */
function LangToggle({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <button
      onClick={() => setLang(lang === "en" ? "ja" : "en")}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg card-glass text-xs font-semibold text-slate-300 hover:text-white transition-all border border-white/10 hover:border-brand-400/40"
      aria-label="Toggle language"
    >
      <span className={lang === "en" ? "text-white" : "text-slate-500"}>EN</span>
      <span className="text-slate-600">/</span>
      <span className={lang === "ja" ? "text-white" : "text-slate-500"}>JA</span>
    </button>
  );
}

/* ─── Navbar ─── */
function Navbar({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const tx = t[lang];
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-[#080c1a]/90 backdrop-blur-md border-b border-white/5" : "bg-transparent"
    )}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-gradient-to-br from-brand-400 to-violet-500 flex items-center justify-center text-xs font-bold text-white">V</div>
          <span className="font-bold text-white tracking-tight">Verdex</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {tx.nav.links.map((l) => (
            <a key={l} href="#" className="text-sm text-slate-400 hover:text-white transition-colors">{l}</a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <LangToggle lang={lang} setLang={setLang} />
          <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors hidden md:block">{tx.nav.signIn}</a>
          <a href="#waitlist" className="text-sm bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-lg font-medium transition-all hover:shadow-lg hover:shadow-brand-500/25">
            {tx.nav.cta}
          </a>
        </div>
      </div>
    </nav>
  );
}

/* ─── Score mock widget ─── */
function ScoreMock({ lang }: { lang: Lang }) {
  const tx = t[lang].verdict;
  return (
    <div className="card-glass rounded-2xl p-6 w-64 glow-sm">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-slate-500 font-mono uppercase tracking-widest">{tx.title}</span>
        <span className="text-xs bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-full font-medium">{tx.live}</span>
      </div>
      <div className="flex items-center gap-4 mb-5">
        <div className="relative w-16 h-16">
          <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
            <circle cx="40" cy="40" r="32" fill="none" stroke="#1e2a4a" strokeWidth="6" />
            <circle cx="40" cy="40" r="32" fill="none" stroke="url(#scoreGrad)" strokeWidth="6" strokeLinecap="round" className="score-ring" />
            <defs>
              <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6b8eff" />
                <stop offset="100%" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-white">94</span>
        </div>
        <div>
          <p className="text-white font-semibold text-sm">AnalyticsAI Pro</p>
          <p className="text-emerald-400 text-xs font-medium mt-0.5">{tx.trusted}</p>
          <p className="text-slate-500 text-xs mt-1">3.1ms</p>
        </div>
      </div>
      <div className="space-y-2">
        {[
          { label: tx.accuracy, val: 96, color: "bg-brand-400" },
          { label: tx.latency, val: 88, color: "bg-violet-400" },
          { label: tx.cost, val: 91, color: "bg-sky-400" },
        ].map(({ label, val, color }) => (
          <div key={label}>
            <div className="flex justify-between text-xs mb-0.5">
              <span className="text-slate-500">{label}</span>
              <span className="text-slate-300">{val}</span>
            </div>
            <div className="h-1 bg-white/5 rounded-full overflow-hidden">
              <div className={cn("h-full rounded-full", color)} style={{ width: `${val}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
        <span className="text-xs text-slate-500">{tx.sla}</span>
        <span className="text-xs font-mono text-slate-300">{tx.slaVal}</span>
      </div>
    </div>
  );
}

/* ─── Terminal mock ─── */
function TerminalMock({ lang }: { lang: Lang }) {
  const tx = t[lang].verdict;
  const lines = [
    { t: 0,    text: "$ verdex.lookup('analyticsai-pro')", cls: "text-slate-400" },
    { t: 400,  text: "",                                    cls: "" },
    { t: 600,  text: `  score: 94 / 100`,                  cls: "text-emerald-400" },
    { t: 800,  text: `  risk:  LOW`,                       cls: "text-emerald-400" },
    { t: 1000, text: `  sla_exposure: ${tx.slaVal}`,       cls: "text-slate-300" },
    { t: 1200, text: `  verdict_id: vrd_x7k2m9...`,        cls: "text-slate-500" },
    { t: 1400, text: `  latency: 3.1ms ✓`,                 cls: "text-brand-400" },
    { t: 1600, text: "",                                    cls: "" },
    { t: 1800, text: tx.proceed,                            cls: "text-white font-semibold" },
  ];
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const timers = lines.map((l, i) => setTimeout(() => setShown(i + 1), l.t + 300));
    const reset = setTimeout(() => setShown(0), 4500);
    return () => { timers.forEach(clearTimeout); clearTimeout(reset); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown === 0 ? 0 : -1, lang]);

  return (
    <div className="card-glass rounded-2xl p-5 font-mono text-xs leading-relaxed min-h-[200px]">
      <div className="flex items-center gap-1.5 mb-4">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        <span className="ml-2 text-slate-600 text-[10px]">verdex-sdk ~ agent</span>
      </div>
      {lines.slice(0, shown).map((l, i) => (
        <div key={i} className={l.cls}>{l.text || "\u00a0"}</div>
      ))}
      {shown < lines.length && <span className="inline-block w-1.5 h-3.5 bg-brand-400 animate-pulse" />}
    </div>
  );
}

/* ─── FAQ item ─── */
function FAQ({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button onClick={() => setOpen(!open)} className="w-full text-left card-glass rounded-xl px-6 py-5 card-hover">
      <div className="flex items-start justify-between gap-4">
        <span className="text-sm font-medium text-white">{q}</span>
        <span className={cn("text-brand-400 transition-transform flex-shrink-0 mt-0.5", open && "rotate-45")}>+</span>
      </div>
      {open && <p className="mt-3 text-sm text-slate-400 leading-relaxed">{a}</p>}
    </button>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [submitted, setSubmitted] = useState(false);
  const waitlistRef = useRef<HTMLInputElement>(null);
  const tx = t[lang];

  async function handleWaitlist(e: React.FormEvent) {
    e.preventDefault();
    const email = waitlistRef.current?.value ?? "";
    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (res.ok || res.status === 409) setSubmitted(true);
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar lang={lang} setLang={setLang} />

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-20 text-center overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-violet-500/8 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[250px] h-[250px] bg-sky-500/8 rounded-full blur-[80px] pointer-events-none" />

        <div className="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/20 rounded-full px-4 py-1.5 mb-8 animate-slide-up">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-slate-300 font-medium">{tx.hero.badge}</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6 max-w-4xl animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <span className="text-white">{tx.hero.h1a} </span><br />
          <span className="gradient-text">{tx.hero.h1b}</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: "0.2s" }}>
          {tx.hero.desc}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mb-20 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <a href="#waitlist" className="px-8 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-all glow hover:glow text-sm">
            {tx.hero.ctaPrimary}
          </a>
          <a href="#how-it-works" className="px-8 py-3.5 card-glass text-slate-300 hover:text-white font-medium rounded-xl transition-all text-sm">
            {tx.hero.ctaSecondary}
          </a>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6 animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <div className="animate-float"><ScoreMock lang={lang} /></div>
          <div className="w-72"><TerminalMock lang={lang} /></div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="border-y border-white/5 py-14">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {tx.stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl md:text-4xl font-black gradient-text mb-1">{value}</p>
              <p className="text-sm text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Problem ── */}
      <section className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-brand-400 text-sm font-semibold uppercase tracking-widest mb-3">{tx.problem.eyebrow}</p>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">{tx.problem.h2}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {tx.problem.cards.map(({ icon, title, desc, color }) => (
              <div key={title} className="card-glass card-hover rounded-2xl p-7">
                <div className={cn("text-3xl mb-4 font-bold", color)}>{icon}</div>
                <h3 className="text-white font-semibold mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-28 px-6 bg-white/[0.01]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-brand-400 text-sm font-semibold uppercase tracking-widest mb-3">{tx.features.eyebrow}</p>
            <h2 className="text-4xl md:text-5xl font-black text-white whitespace-pre-line">{tx.features.h2}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {tx.features.items.map(({ icon, title, desc, tag }) => (
              <div key={title} className="card-glass card-hover rounded-2xl p-7">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-2xl">{icon}</span>
                  <span className="text-[10px] text-brand-400 border border-brand-400/30 rounded-full px-2 py-0.5 font-medium">{tag}</span>
                </div>
                <h3 className="text-white font-semibold mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="how-it-works" className="py-28 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-brand-400 text-sm font-semibold uppercase tracking-widest mb-3">{tx.howItWorks.eyebrow}</p>
            <h2 className="text-4xl md:text-5xl font-black text-white">{tx.howItWorks.h2}</h2>
          </div>
          <div className="space-y-4">
            {tx.howItWorks.steps.map(({ step, title, desc }) => (
              <div key={step} className="flex gap-6 card-glass rounded-2xl p-7 card-hover">
                <div className="flex-shrink-0">
                  <span className="text-4xl font-black gradient-text opacity-60">{step}</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="py-28 px-6 bg-white/[0.01]" id="pricing">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-brand-400 text-sm font-semibold uppercase tracking-widest mb-3">{tx.pricing.eyebrow}</p>
            <h2 className="text-4xl md:text-5xl font-black text-white">{tx.pricing.h2}</h2>
            <p className="text-slate-400 mt-3 text-lg">{tx.pricing.sub}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {tx.pricing.plans.map(({ name, price, period, highlight, features, cta }) => (
              <div key={name} className={cn(
                "rounded-2xl p-8 flex flex-col",
                highlight ? "bg-gradient-to-b from-brand-500/20 to-violet-500/10 border border-brand-400/30 glow-sm relative" : "card-glass"
              )}>
                {highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {tx.pricing.badge}
                  </div>
                )}
                <div className="mb-6">
                  <p className="text-slate-400 text-sm font-medium mb-2">{name}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-white">{price}</span>
                    <span className="text-slate-500 text-sm">{period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-300">
                      <span className="text-brand-400 mt-0.5 flex-shrink-0">✓</span>{f}
                    </li>
                  ))}
                </ul>
                <a href="#waitlist" className={cn(
                  "text-center py-3 rounded-xl text-sm font-semibold transition-all",
                  highlight ? "bg-brand-500 hover:bg-brand-600 text-white glow hover:shadow-lg" : "card-glass text-slate-300 hover:text-white hover:bg-white/5"
                )}>{cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quote ── */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="card-glass rounded-3xl p-10 glow-sm">
            <div className="text-3xl mb-6">❝</div>
            <p className="text-xl md:text-2xl text-white font-medium leading-relaxed mb-6">{tx.quote.text}</p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-violet-500 flex items-center justify-center text-sm font-bold text-white">M</div>
              <div className="text-left">
                <p className="text-white font-semibold text-sm">{tx.quote.name}</p>
                <p className="text-slate-500 text-xs">{tx.quote.role}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-28 px-6 bg-white/[0.01]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-brand-400 text-sm font-semibold uppercase tracking-widest mb-3">{tx.faq.eyebrow}</p>
            <h2 className="text-4xl font-black text-white">{tx.faq.h2}</h2>
          </div>
          <div className="space-y-3">
            {tx.faq.items.map((faq) => <FAQ key={faq.q} {...faq} />)}
          </div>
        </div>
      </section>

      {/* ── Waitlist CTA ── */}
      <section id="waitlist" className="py-28 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-brand-500/10 rounded-3xl blur-3xl" />
            <div className="relative card-glass rounded-3xl p-12">
              <p className="text-brand-400 text-sm font-semibold uppercase tracking-widest mb-3">{tx.waitlist.eyebrow}</p>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4">{tx.waitlist.h2}</h2>
              <p className="text-slate-400 mb-8 leading-relaxed">{tx.waitlist.desc}</p>
              {submitted ? (
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-6 py-5 text-emerald-400 font-medium">
                  {tx.waitlist.success}
                </div>
              ) : (
                <form onSubmit={handleWaitlist} className="flex flex-col sm:flex-row gap-3">
                  <input
                    ref={waitlistRef}
                    type="email"
                    required
                    placeholder={tx.waitlist.placeholder}
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-400 transition-colors"
                  />
                  <button type="submit" className="px-7 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-all glow text-sm whitespace-nowrap">
                    {tx.waitlist.cta}
                  </button>
                </form>
              )}
              <p className="text-slate-600 text-xs mt-4">{tx.waitlist.fine}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-brand-400 to-violet-500 flex items-center justify-center text-xs font-bold text-white">V</div>
            <span className="font-bold text-white text-sm">Verdex</span>
          </div>
          <p className="text-slate-600 text-xs">{tx.footer.tagline}</p>
          <div className="flex gap-5">
            {tx.footer.links.map((l) => (
              <a key={l} href="#" className="text-xs text-slate-600 hover:text-slate-400 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
