import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import headshot from "@/assets/vincent-headshot-cutout-v2.png.asset.json";
import makeLeadQualification from "@/assets/make-lead-qualification-workflow.png.asset.json";
import zapierEnrichment from "@/assets/zapier-lead-enrichment-workflow.png.asset.json";
import zapierAsana from "@/assets/zapier-asana-crm-workflow.png.asset.json";
import n8nGemini from "@/assets/n8n-gemini-lead-qualification.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vincent Plaza — Workflow and AI Automation Specialist" },
      {
        name: "description",
        content:
          "Zapier, Make.com and n8n workflows, API integrations and AI automations that save businesses hundreds of manual hours.",
      },
      { property: "og:title", content: "Vincent Plaza — Workflow and AI Automation Specialist" },
      {
        property: "og:description",
        content: "Zapier, Make.com and n8n workflows, API integrations and AI automations that save businesses hundreds of manual hours.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  ["Services", "#services"],
  ["Experience", "#experience"],
  ["Work", "#work"],
  ["Testimonials", "#testimonials"],
  ["Contact", "#contact"],
] as const;

const SERVICES = [
  { n: "01", t: "Workflow and AI Automation", d: "End-to-end scenarios in Zapier, Make.com and n8n that replace repetitive manual tasks with reliable, autonomous systems." },
  { n: "02", t: "API & Webhook Integrations", d: "Custom REST connectors and webhooks that make your apps talk to each other — including legacy internal systems." },
  { n: "03", t: "AI-Powered Automations", d: "OpenAI-driven lead scoring, replies and data handling, with carefully engineered prompts that stay on-brand." },
  { n: "04", t: "CRM Setup & Data Sync", d: "HighLevel and HubSpot pipelines kept in sync with Sheets, Airtable and Notion — no silos, no double entry." },
  { n: "05", t: "Workflow Audits", d: "A clear review of your current processes to find integration gaps and cut operational overhead." },
];

const STATS = [
  ["300+", "manual hours saved monthly"],
  ["30+", "custom automations built"],
  ["25%", "lift in lead conversion"],
  ["30%", "average overhead saved"],
];

type Project = {
  t: string;
  stack: string[];
  d: string;
  points: string[];
  metric?: [string, string];
  img?: string;
};

const PROJECTS: Project[] = [
  {
    t: "Enterprise CRM Data Synchronization",
    stack: ["Make.com", "Custom APIs", "CRM"],
    d: "A high-complexity data orchestration project bridging CRM platforms with internal legacy systems, delivering 100% data consistency and real-time updates across the organization.",
    points: [
      "Eliminated data silos and manual entry errors for 20+ client accounts",
      "Advanced error handling to keep uptime and data integrity under high volume",
    ],
    metric: ["100%", "data consistency"],
  },
  {
    t: "AI-Enhanced Lead Qualification Engine",
    stack: ["Zapier", "Make.com", "n8n", "OpenAI API"],
    d: "A multi-stage lead scoring and engagement system that automatically qualifies incoming prospects using complex business logic.",
    points: [
      "Prioritized high-intent leads and automated routine follow-ups",
      "Custom AI prompts for brand-consistent, human-like email and SMS",
    ],
    metric: ["40%", "sales team efficiency"],
  },
  {
    t: "AI Lead Capture, Qualification & Follow-Up",
    stack: ["Make.com", "Google Sheets", "AI Agent", "Gmail"],
    d: "A Make.com scenario that watches an intake form, removes duplicate submissions, then runs an AI agent to qualify every lead before it is routed to the right follow-up.",
    points: [
      "Deduplicates each submission against a master record store",
      "Routes leads to automated email, human review, or an alternative contact",
      "Retries failed updates so no record is silently dropped",
    ],
    img: makeLeadQualification.url,
  },
  {
    t: "Automated Lead Enrichment & Priority Routing",
    stack: ["Zapier", "Apollo", "Google Sheets", "Slack", "AI by Zapier"],
    d: "Inbound leads are enriched with company data, then split into priority paths — high-priority prospects get an AI-drafted email and a sales alert, the rest a lightweight notification.",
    points: [
      "Enriches every lead with Apollo company data before anyone touches it",
      "Splits into high and low priority paths with different actions",
      "Drafts and sends brand-consistent client emails automatically",
    ],
    img: zapierEnrichment.url,
  },
  {
    t: "Asana CRM Lead Engagement Workflow",
    stack: ["Zapier", "Asana", "Google Drive", "Gmail"],
    d: "Every Asana task update drives the next client action — lead folders, follow-up sequences, quotes, welcome packs and recommendations, all triggered from one board.",
    points: [
      "Five paths covering Ready to Start, No Response, Quoted, Approved and Paid & Closed",
      "Timed follow-up emails with filters so prospects are never chased too often",
      "Client folders and documents generated without manual setup",
    ],
    img: zapierAsana.url,
  },
  {
    t: "AI Lead Qualification with Gemini",
    stack: ["n8n", "Google Sheets", "Google Gemini"],
    d: "A Gemini-powered agent reads each new form submission, scores it with structured output, and hands the result to priority-based email and owner notifications.",
    points: [
      "Structured output parsing keeps AI scores consistent and machine-readable",
      "High, medium and low priority leads each get their own email and owner alert",
      "The agent's reasoning is saved back to the sheet for review",
    ],
    img: n8nGemini.url,
  },
];

const TESTIMONIALS = [
  { q: "Vincent automated our entire lead intake. What used to take our team a full day each week now runs on its own.", a: "Marketing Agency Owner", r: "Client" },
  { q: "Clear communication, fast delivery, and the workflows just work. He spotted gaps in our process we didn't know we had.", a: "Operations Manager", r: "Client" },
  { q: "Our CRM and spreadsheets finally agree with each other. Vincent's error handling means we never lose a record.", a: "Startup Founder", r: "Client" },
];

const TOOLS = ["Zapier", "Make.com", "n8n", "Power Automate", "OpenAI", "HubSpot", "HighLevel", "Airtable", "Notion", "Google Sheets", "Webhooks", "REST APIs"];

const CERTS = ["Zapier Certified Specialist", "Make Advanced Scenario Builder", "Microsoft Power Automate Fundamentals", "API Integration Professional", "AI Prompt Engineering Specialist"];

function Logo() {
  return (
    <a href="#top" className="press flex items-center gap-3 rounded-full font-display text-2xl tracking-tight">
      <span className="grid size-9 place-items-center rounded-full border border-primary/40 bg-primary/10 font-mono text-xs font-semibold text-primary">VP</span>
      <span>
        Vincent<span className="italic text-primary">.</span>Plaza
      </span>
    </a>
  );
}

function SectionHead({ tag, title }: { tag: string; title: ReactNode }) {
  return (
    <div className="reveal mb-12">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary">// {tag}</p>
      <h2 className="mt-4 max-w-2xl font-display text-5xl font-normal leading-[1.05] tracking-tight md:text-6xl">{title}</h2>
    </div>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const d = saved ? saved === "dark" : true;
    setDark(d);
    document.documentElement.classList.toggle("dark", d);
  }, []);
  const toggle = () => {
    const d = !dark;
    setDark(d);
    document.documentElement.classList.toggle("dark", d);
    localStorage.setItem("theme", d ? "dark" : "light");
  };
  return (
    <button onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} className="press grid size-10 place-items-center rounded-full border border-border/70 bg-background/30 text-lg">
      <span key={String(dark)} className="animate-in spin-in-90 fade-in duration-300">{dark ? "☀" : "☾"}</span>
    </button>
  );
}

function useEffects() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setProgress(h > 0 ? scrollY / h : 0);
    };
    const onDown = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest(".press") as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const size = Math.max(r.width, r.height) / 2;
      const s = document.createElement("span");
      s.className = "ripple";
      Object.assign(s.style, { width: size + "px", height: size + "px", left: e.clientX - r.left - size / 2 + "px", top: e.clientY - r.top - size / 2 + "px" });
      el.appendChild(s);
      setTimeout(() => s.remove(), 600);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("pointerdown", onDown);
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); removeEventListener("pointerdown", onDown); };
  }, []);
  return progress;
}

function Index() {
  const progress = useEffects();
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <div className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-primary" style={{ transform: `scaleX(${progress})` }} />
      <div className="p-3 sm:p-5">
        <div className="hero-frame relative mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] border border-border/70 bg-hero">
          <div className="hero-ambient pointer-events-none absolute inset-0" aria-hidden />
          <header className="relative z-50">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5 sm:px-10">
              <Logo />
              <nav className="hidden gap-6 rounded-full border border-border/60 bg-background/30 px-6 py-2.5 text-xs text-muted-foreground md:flex">
                {NAV.map(([l, h]) => (
                  <a key={h} href={h} className="transition-colors hover:text-primary">{l}</a>
                ))}
              </nav>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <a href="#contact" className="press rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground transition hover:opacity-90">
                  Hire me
                </a>
              </div>
            </div>
          </header>

          <section className="relative">
            <div className="grid-bg absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
            <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
              <div className="grid min-h-[640px] items-center gap-8 pb-12 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:pb-0 lg:pt-0">
                <div className="reveal relative z-20 py-8 lg:py-20">
                  <p className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" /> Available for new projects · Butuan City, PH
                  </p>
                  <h1 className="mt-8 max-w-3xl font-display text-6xl font-normal leading-[0.94] tracking-tight sm:text-7xl xl:text-[6.6rem]">
                    I build systems that do the <span className="italic text-primary">busywork</span> for you.
                  </h1>
                  <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground">
                    Certified Workflow and AI Automation Specialist. I design scalable Zapier, Make.com and n8n workflows, API
                    integrations and AI automations that cut manual overhead and help businesses grow.
                  </p>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <a href="#work" className="press rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition hover:opacity-90">See my work</a>
                    <a href="#contact" className="press rounded-full border border-border/80 bg-background/20 px-7 py-3.5 text-sm font-semibold transition hover:border-primary/60 hover:bg-accent">Get in touch</a>
                  </div>
                </div>
                <div className="reveal relative flex min-h-[430px] items-end justify-center self-end lg:min-h-[640px]">
                  <div className="portrait-halo absolute inset-x-0 bottom-0 top-8" aria-hidden />
                  <div className="absolute bottom-0 h-[78%] w-[82%] rounded-t-full border border-primary/15 bg-primary/5" aria-hidden />
                  <img src={headshot.url} alt="Vincent Plaza, Workflow and AI Automation Specialist" className="relative z-10 max-h-[600px] w-full object-contain object-bottom drop-shadow-2xl" />
                  <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-border/70 bg-background/75 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground shadow-lg backdrop-blur-md">
                    Workflow &amp; AI Automation
                  </div>
                </div>
              </div>
              <div className="reveal relative z-20 grid grid-cols-2 border-t border-border/60 md:grid-cols-4">
                {STATS.map(([v, l], index) => (
                  <div key={l} className={`px-4 py-7 sm:px-7 ${index % 2 !== 0 ? "border-l border-border/60" : ""} ${index > 1 ? "border-t border-border/60 md:border-t-0" : ""} ${index === 2 ? "md:border-l" : ""}`}>
                    <div className="font-display text-5xl text-primary">{v}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <SectionHead tag="services" title="What I can automate for you" />
        <div className="reveal grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.n} className="press group rounded-2xl border border-border/80 bg-card/70 p-7 transition hover:border-primary/60">
              <span className="font-mono text-sm text-signal">{s.n}</span>
              <h3 className="mt-4 font-display text-xl font-semibold">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </div>
          ))}
          <div className="rounded-xl border border-dashed border-primary/50 p-7">
            <span className="font-mono text-sm text-primary">toolbox</span>
            <div className="mt-4 flex flex-wrap gap-2">
              {TOOLS.map((t) => (
                <span key={t} className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-20 border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHead tag="experience" title="Work experience" />
            <div className="reveal relative border-l border-border pl-8">
              <span className="absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 border-primary bg-background" />
              <p className="font-mono text-sm text-primary">2023 — Present</p>
              <h3 className="mt-2 font-display text-2xl font-semibold">Lead Automation Specialist</h3>
              <p className="text-muted-foreground">Independent & Contract</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Leading the digital transformation of numerous businesses by designing and deploying scalable workflow
                solutions with Zapier, Make.com and n8n.
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  "Designed and executed 30+ bespoke automation scenarios, cutting 300+ manual work hours per month for clients.",
                  "Developed custom API connectors that standardized agency operations and improved lead conversion by 25%.",
                  "Ran workflow audits to find integration gaps, saving clients an average of 30% in operational overhead.",
                ].map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="reveal space-y-6 lg:pt-28">
            <div className="rounded-xl border border-border bg-card p-6">
              <p className="font-mono text-xs text-muted-foreground">CERTIFICATIONS</p>
              <ul className="mt-4 space-y-2.5">
                {CERTS.map((c) => (
                  <li key={c} className="flex items-center gap-3 text-sm">
                    <span className="text-primary">✓</span>{c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <p className="font-mono text-xs text-muted-foreground">EDUCATION</p>
              <p className="mt-3 font-semibold">BS in Criminology</p>
              <p className="text-sm text-muted-foreground">Holy Child Colleges of Butuan · 2023</p>
              <p className="mt-5 font-mono text-xs text-muted-foreground">LANGUAGES</p>
              <p className="mt-2 text-sm">English (Fluent) · Filipino (Native)</p>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <SectionHead tag="previous work" title="Project highlights" />
        <div className="reveal grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((p) => (
            <article key={p.t} className="press flex flex-col overflow-hidden rounded-xl border border-border bg-card">
              {p.img && (
                <div className="h-64 border-b border-border bg-muted/50 p-4">
                  <img src={p.img} alt={`${p.t} workflow diagram`} loading="lazy" className="h-full w-full rounded-lg border border-border object-contain" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-8">
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-signal">{s}</span>
                  ))}
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold">{p.t}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{p.d}</p>
                <ul className="mt-5 space-y-2">
                  {p.points.map((x) => (
                    <li key={x} className="flex gap-3 text-sm"><span className="text-primary">→</span>{x}</li>
                  ))}
                </ul>
                {p.metric && (
                  <div className="mt-auto pt-8">
                    <div className="flex items-baseline gap-3 border-t border-border pt-6">
                      <span className="font-display text-4xl font-bold text-primary">{p.metric[0]}</span>
                      <span className="text-sm text-muted-foreground">{p.metric[1]}</span>
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="testimonials" className="scroll-mt-20 border-y border-border bg-card/40">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionHead tag="testimonials" title="What clients say" />
          <div className="reveal grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.a} className="press rounded-xl border border-border bg-card p-7">
                <div className="font-display text-5xl leading-none text-primary">“</div>
                <blockquote className="mt-2 leading-relaxed">{t.q}</blockquote>
                <figcaption className="mt-6 text-sm">
                  <div className="font-semibold">{t.a}</div>
                  <div className="text-muted-foreground">{t.r}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <div className="hero-frame reveal rounded-[2rem] border border-primary/30 bg-hero p-10 md:p-14">
          <p className="font-mono text-sm text-primary">// contact</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold tracking-tight md:text-5xl">
            Let's automate your next bottleneck.
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">Tell me what's slowing your team down — I'll show you how to put it on autopilot.</p>
          <a href="mailto:vincenttop1cle@gmail.com" className="mt-8 inline-block rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90">
            vincenttop1cle@gmail.com
          </a>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {([
              ["Phone", "+63 905 497 6267", "tel:+639054976267"],
              ["LinkedIn", "/in/vincentplaza", "https://www.linkedin.com/in/vincentplaza"],
              ["Upwork", "View profile", "https://www.upwork.com/freelancers/~015d5cc815596d114d"],
              ["OnlineJobs.ph", "View profile", "https://www.onlinejobs.ph/jobseekers/info/5077439"],
            ] as const).map(([l, v, h]) => (
              <a key={l} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="press rounded-lg border border-border p-4 transition hover:border-primary/60">
                <div className="font-mono text-xs text-muted-foreground">{l}</div>
                <div className="mt-1 truncate font-medium">{v}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
          <Logo />
          <p>© {new Date().getFullYear()} Vincent Plaza · Workflow and AI Automation Specialist</p>
        </div>
      </footer>
    </div>
  );
}
