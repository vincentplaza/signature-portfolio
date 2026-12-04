import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vincent Plaza — Workflow Automation Specialist" },
      {
        name: "description",
        content:
          "Zapier, Make.com and n8n workflows, API integrations and AI automations that save businesses hundreds of manual hours.",
      },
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
  { n: "01", t: "Workflow Automation", d: "End-to-end scenarios in Zapier, Make.com and n8n that replace repetitive manual tasks with reliable, autonomous systems." },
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

const PROJECTS = [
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
    <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
      <span className="grid size-8 place-items-center rounded-md bg-primary font-mono text-sm text-primary-foreground">VP</span>
      <span>
        Vincent<span className="text-primary">.</span>Plaza
      </span>
    </a>
  );
}

function SectionHead({ tag, title }: { tag: string; title: ReactNode }) {
  return (
    <div className="mb-12">
      <p className="font-mono text-sm text-primary">// {tag}</p>
      <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
    </div>
  );
}

function Index() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Logo />
          <nav className="hidden gap-7 text-sm text-muted-foreground md:flex">
            {NAV.map(([l, h]) => (
              <a key={h} href={h} className="transition-colors hover:text-foreground">{l}</a>
            ))}
          </nav>
          <a href="#contact" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90">
            Hire me
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="grid-bg absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-24 md:pt-32">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" /> Available for new projects · Butuan City, PH
          </p>
          <h1 className="mt-8 max-w-4xl font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            I build systems that do the <span className="text-primary">busywork</span> for you.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Certified Workflow Automation Specialist. I design scalable Zapier, Make.com and n8n workflows, API integrations
            and AI automations that cut manual overhead and help businesses grow.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#work" className="rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90">See my work</a>
            <a href="#contact" className="rounded-md border border-border px-6 py-3 font-semibold transition hover:bg-accent">Get in touch</a>
          </div>
          <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
            {STATS.map(([v, l]) => (
              <div key={l} className="bg-card p-6">
                <div className="font-display text-4xl font-bold text-primary">{v}</div>
                <div className="mt-1 text-sm text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <SectionHead tag="services" title="What I can automate for you" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.n} className="group rounded-xl border border-border bg-card p-7 transition hover:border-primary/60">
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
            <div className="relative border-l border-border pl-8">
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
          <div className="space-y-6 lg:pt-28">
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
        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((p) => (
            <article key={p.t} className="flex flex-col rounded-xl border border-border bg-card p-8">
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
              <div className="mt-auto pt-8">
                <div className="flex items-baseline gap-3 border-t border-border pt-6">
                  <span className="font-display text-4xl font-bold text-primary">{p.metric[0]}</span>
                  <span className="text-sm text-muted-foreground">{p.metric[1]}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="testimonials" className="scroll-mt-20 border-y border-border bg-card/40">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionHead tag="testimonials" title="What clients say" />
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.a} className="rounded-xl border border-border bg-card p-7">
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
        <div className="rounded-2xl border border-primary/40 bg-card p-10 md:p-14">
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
              <a key={l} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="rounded-lg border border-border p-4 transition hover:border-primary/60">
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
          <p>© {new Date().getFullYear()} Vincent Plaza · Workflow Automation Specialist</p>
        </div>
      </footer>
    </div>
  );
}
