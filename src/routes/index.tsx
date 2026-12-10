import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Braces,
  CalendarDays,
  Check,
  ExternalLink,
  FileText,
  Maximize2,
  Mail,
  Menu,
  Moon,
  Sun,
  Webhook,
  X,
  Zap,
  GitBranch,
  MailCheck,
  LayoutGrid,
  Table,
  type LucideIcon,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
   type ReactNode,
} from "react";


const CALENDLY_URL = "https://calendly.com/vincenttop1cle/30min";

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
        content:
          "Zapier, Make.com and n8n workflows, API integrations and AI automations that save businesses hundreds of manual hours.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Vincent Plaza" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Vincent Plaza — Workflow and AI Automation Specialist" },
      {
        name: "twitter:description",
        content:
          "Zapier, Make.com and n8n workflows, API integrations and AI automations that save businesses hundreds of manual hours.",
      },
    ],
  }),
  component: Index,
});

const NAV = [
  ["Home", "#top"],
  ["Services", "#services"],
  ["Experience", "#experience"],
  ["Projects", "#work"],
  ["Testimonials", "#testimonials"],
  ["Contact", "#contact"],
] as const;

const SERVICES = [
  {
    n: "01",
    t: "Workflow and AI Automation",
    d: "End-to-end scenarios in Zapier, Make.com and n8n that replace repetitive manual tasks with reliable, autonomous systems.",
    outcome: "Repetitive work runs reliably in the background.",
  },
  {
    n: "02",
    t: "API & Webhook Integrations",
    d: "Custom REST connectors and webhooks that make your apps talk to each other — including legacy internal systems.",
    outcome: "Consistent data flows between every tool.",
  },
  {
    n: "03",
    t: "AI-Powered Automations",
    d: "OpenAI-driven lead scoring, replies and data handling, with carefully engineered prompts that stay on-brand.",
    outcome: "Faster, on-brand lead handling at scale.",
  },
  {
    n: "04",
    t: "CRM Setup & Data Sync",
    d: "HighLevel and HubSpot pipelines kept in sync with Sheets, Airtable and Notion — no silos, no double entry.",
    outcome: "One reliable view of every customer.",
  },
  {
    n: "05",
    t: "Workflow Audits",
    d: "A clear review of your current processes to find integration gaps and cut operational overhead.",
    outcome: "A prioritized path to lower operational overhead.",
  },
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
    img: "/images/AI%20Lead%20Capture%2C%20Qualificatio%20%26%20Follow-Up.png",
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
    img: "/images/Zapier%20project%203%20-%20Automated%20Leads%20Enrichment.png",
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
    img: "/images/Zaoier%20project%202%20-%20Asana%20CRM%20Lead%20Engagement%20Workflow%20in%20Zapier.png",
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
    img: "/images/Screenshot%202026-12-05%20030612.png",
  },
];

const TESTIMONIALS = [
  {
    q: "Vincent automated our entire lead intake. What used to take our team a full day each week now runs on its own.",
    a: "Marketing Agency Owner",
    r: "Client",
  },
  {
    q: "Clear communication, fast delivery, and the workflows just work. He spotted gaps in our process we didn't know we had.",
    a: "Operations Manager",
    r: "Client",
  },
  {
    q: "Our CRM and spreadsheets finally agree with each other. Vincent's error handling means we never lose a record.",
    a: "Startup Founder",
    r: "Client",
  },
];

type Tool = {
  name: string;
  logo?: string;
  Icon?: LucideIcon;
};

const TOOLS: Tool[] = [
  { name: "Zapier", logo: "/images/tools/zapier.svg" },
  { name: "Make.com", logo: "/images/tools/make.svg" },
  { name: "n8n", logo: "/images/tools/n8n.svg" },
  { name: "OpenAI", logo: "/images/tools/openai.png" },
  { name: "HubSpot", logo: "/images/tools/hubspot.svg" },
  { name: "HighLevel", logo: "/images/tools/highlevel.png" },
  { name: "Airtable", logo: "/images/tools/airtable.svg" },
  { name: "Notion", logo: "/images/tools/notion.svg" },
  { name: "Google Sheets", logo: "/images/tools/google-sheets.svg" },
  { name: "Webhooks", Icon: Webhook },
  { name: "REST APIs", Icon: Braces },
];

const CERTS = [
  "Zapier Certified Specialist",
  "Make Advanced Scenario Builder",
  "n8n Fundamentals",
  "AI Prompt Engineering Specialist",
];

type Certificate = {
  title: string;
  issuer: string;
  date: string;
  dateTime: string;
  image: string;
  thumb: string;
  pdf: string;
  width: number;
  height: number;
};

const CERTIFICATES: Certificate[] = [
  {
    title: "No Code Automation with Zapier",
    issuer: "Tara AI Community+",
    date: "October 6, 2026",
    dateTime: "2026-10-06",
    image: "/images/certificates/zapier.jpg",
    thumb: "/images/certificates/zapier-thumb.jpg",
    pdf: "/images/certificates/zapier.pdf",
    width: 1600,
    height: 1131,
  },
  {
    title: "No Code Automation with Make.com",
    issuer: "Tara AI Community+",
    date: "October 21, 2026",
    dateTime: "2026-10-21",
    image: "/images/certificates/make.jpg",
    thumb: "/images/certificates/make-thumb.jpg",
    pdf: "/images/certificates/make.pdf",
    width: 1482,
    height: 1048,
  },
  {
    title: "AI Automation with n8n",
    issuer: "Tara AI Community+",
    date: "November 11, 2026",
    dateTime: "2026-11-11",
    image: "/images/certificates/n8n.jpg",
    thumb: "/images/certificates/n8n-thumb.jpg",
    pdf: "/images/certificates/n8n.pdf",
    width: 1600,
    height: 1131,
  },
  {
    title: "Prompt Engineering",
    issuer: "Tara AI Community+",
    date: "November 11, 2026",
    dateTime: "2026-11-11",
    image: "/images/certificates/prompt-engineering.jpg",
    thumb: "/images/certificates/prompt-engineering-thumb.jpg",
    pdf: "/images/certificates/prompt-engineering.pdf",
    width: 1600,
    height: 1131,
  },
];

const CONTACTS = [
  ["Phone", "+63 905 497 6267", "tel:+639054976267"],
  ["LinkedIn", "linkedin.com/in/vincentplaza", "https://www.linkedin.com/in/vincentplaza"],
  ["Upwork", "View profile", "https://www.upwork.com/freelancers/~015d5cc815596d114d"],
  ["OnlineJobs.ph", "View profile", "https://www.onlinejobs.ph/jobseekers/info/5077439"],
] as const;

function Logo() {
  return (
    <a
      href="#top"
      aria-label="Vincent Plaza — back to top"
      className="press flex shrink-0 items-center gap-3 rounded-full font-display text-2xl tracking-tight"
    >
      <span className="grid size-9 place-items-center rounded-full border border-primary/40 bg-primary/10 font-mono text-xs font-semibold text-primary">
        VP
      </span>
      <span className="hidden min-[380px]:inline">
        Vincent<span className="italic text-primary">.</span>Plaza
      </span>
    </a>
  );
}

function SectionHead({ tag, title }: { tag: string; title: ReactNode }) {
  return (
    <div className="reveal mb-12 md:mb-16">
      <div className="flex items-center gap-4">
        <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.22em] text-primary">// {tag}</p>
        <span className="h-px flex-1 bg-border/80" aria-hidden="true" />
      </div>
      <h2 className="mt-6 max-w-3xl text-balance font-display text-5xl font-normal leading-[1.02] tracking-[-0.025em] md:text-6xl">
        {title}
      </h2>
    </div>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved ? saved === "dark" : true;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggle = () => {
    const isDark = !dark;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="press grid size-11 shrink-0 place-items-center rounded-full border border-border/80 bg-background/30 text-foreground transition-colors hover:border-primary/50 hover:text-primary"
    >
      <span key={String(dark)} className="animate-in spin-in-45 fade-in duration-300">
        {dark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
      </span>
    </button>
  );
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="site-header" data-scrolled={scrolled || open}>
      <div
        className={`relative mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 transition-[padding] duration-300 sm:px-10 ${
          scrolled || open ? "py-3" : "py-5"
        }`}
      >
        <Logo />
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 rounded-full border border-border/80 bg-background/45 px-5 py-1 shadow-sm backdrop-blur-md lg:flex xl:gap-6 xl:px-6"
        >
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="nav-link text-xs font-medium text-muted-foreground hover:text-foreground">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contact"
            className="press hidden min-h-11 shrink-0 items-center whitespace-nowrap rounded-full bg-primary px-4 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90 min-[380px]:inline-flex sm:px-5"
          >
            Hire me
          </a>
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
            className="press grid size-11 place-items-center rounded-full border border-border/80 bg-background/30 lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
        {open && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="absolute inset-x-5 top-[calc(100%-0.25rem)] origin-top rounded-2xl border border-border bg-popover p-3 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200 sm:inset-x-10 lg:hidden"
          >
            {NAV.map(([label, href], index) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center justify-between rounded-xl px-4 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <span>{label}</span>
                <span className="font-mono text-[10px] text-muted-foreground">0{index + 1}</span>
              </a>
            ))}
            <a
              href="mailto:vincenttop1cle@gmail.com?subject=Automation%20project%20inquiry"
              className="press mt-2 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground"
            >
              Start a project <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

function useEffects() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08, rootMargin: "0px 0px -32px" },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

    let frame = 0;
    const updateProgress = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? window.scrollY / height : 0);
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const element = (event.target as HTMLElement).closest(".press") as HTMLElement | null;
      if (!element) return;
      const bounds = element.getBoundingClientRect();
      const size = Math.max(bounds.width, bounds.height) / 2;
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      Object.assign(ripple.style, {
        width: `${size}px`,
        height: `${size}px`,
        left: `${event.clientX - bounds.left - size / 2}px`,
        top: `${event.clientY - bounds.top - size / 2}px`,
      });
      element.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 600);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return progress;
}

function ProjectTags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span key={tag} className="rounded-full border border-border px-3 py-1 font-mono text-[10px] text-muted-foreground">
          {tag}
        </span>
      ))}
    </div>
  );
}

function ProjectPoints({ points }: { points: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {points.map((point) => (
        <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
          <ArrowRight className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}

function CertificatePreview({ certificate, onClose }: { certificate: Certificate; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${certificate.title} certificate`}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-background/90 p-4 backdrop-blur-md animate-in fade-in duration-200 sm:p-8"
      onClick={onClose}
    >
      <div
        className="flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="truncate font-display text-2xl leading-tight">{certificate.title}</p>
            <p className="mt-1 truncate text-xs text-muted-foreground">
              {certificate.issuer} · {certificate.date}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="press grid size-11 shrink-0 place-items-center rounded-full border border-border/80 transition-colors hover:border-primary/50 hover:text-primary"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-auto bg-muted/50 p-3 sm:p-5">
          <img
            src={certificate.image}
            alt={`${certificate.title} certificate of completion awarded to Vincent Plaza by ${certificate.issuer} on ${certificate.date}`}
            width={certificate.width}
            height={certificate.height}
            className="mx-auto h-auto w-full rounded-lg border border-border/70"
          />
        </div>
        <div className="flex justify-end border-t border-border px-5 py-4 sm:px-6">
          <a
            href={certificate.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <FileText className="size-4" aria-hidden="true" />
            Open original PDF
          </a>
        </div>
      </div>
    </div>
  );
}

function Certifications() {
  const [active, setActive] = useState<Certificate | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section id="certifications" className="scroll-mt-8 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 md:py-32">
        <SectionHead tag="certifications" title="Certifications & Professional Development" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATES.map((certificate, index) => (
            <article
              key={certificate.title}
              className="reveal group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-primary/45"
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <button
                type="button"
                onClick={() => setActive(certificate)}
                aria-label={`View larger preview of ${certificate.title} certificate`}
                className="project-image relative block border-b border-border bg-muted/50 p-3"
              >
                <img
                  src={certificate.thumb}
                  alt={`${certificate.title} certificate`}
                  width={certificate.width}
                  height={certificate.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-lg border border-border/70"
                />
                <span className="absolute bottom-5 right-5 grid size-9 place-items-center rounded-full border border-border/70 bg-background/85 text-foreground opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100" aria-hidden="true">
                  <Maximize2 className="size-4" />
                </span>
              </button>
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary">{certificate.issuer}</p>
                <h3 className="mt-3 font-display text-2xl font-normal leading-tight">{certificate.title}</h3>
                <p className="mt-2 text-xs text-muted-foreground">
                  Completed <time dateTime={certificate.dateTime}>{certificate.date}</time>
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-5">
                  <button
                    type="button"
                    onClick={() => setActive(certificate)}
                    className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold transition-colors hover:text-primary"
                  >
                    <Maximize2 className="size-3.5" aria-hidden="true" />
                    Preview
                  </button>
                  <a
                    href={certificate.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open original ${certificate.title} certificate PDF`}
                    className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
                  >
                    <FileText className="size-3.5" aria-hidden="true" />
                    Original PDF
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {active && <CertificatePreview certificate={active} onClose={close} />}
    </section>
  );
}

function Index() {
  const progress = useEffects();
  const featuredProjects = PROJECTS.filter((project) => !project.img);
  const workflowProjects = PROJECTS.filter((project) => project.img);

  return (
    <div id="top" className="site-shell min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-primary px-4 py-3 text-sm font-bold text-primary-foreground transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <div
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <Navigation />

      <div className="p-3 sm:p-5">
        <div className="hero-frame relative mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] border border-border/70 bg-hero">
          <div className="hero-ambient pointer-events-none absolute inset-0" aria-hidden="true" />

          <section aria-labelledby="hero-title" className="relative">
            <div className="grid-bg absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden="true">
              <div className="grid-lights absolute inset-0" />
            </div>
            <div className="relative mx-auto max-w-[1320px] px-5 sm:px-10">
              <div className="grid min-h-[660px] items-center gap-10 pb-12 pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:pb-0 lg:pt-0">
                <div className="reveal relative z-20 py-6 lg:py-20">
                  <p className="inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    <span className="size-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" aria-hidden="true" />
                    Available for new projects · Butuan City, PH
                  </p>
                  <h1
                    id="hero-title"
                    className="mt-8 max-w-3xl text-balance font-display text-[clamp(3.55rem,7.2vw,6.9rem)] font-normal leading-[0.93] tracking-[-0.035em]"
                  >
                    I build systems that do the <span className="italic text-primary">busywork</span> for you.
                  </h1>
                  <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground">
                    Certified Workflow and AI Automation Specialist. I design scalable Zapier, Make.com and n8n workflows, API
                    integrations and AI automations that cut manual overhead and help businesses grow.
                  </p>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <a
                      href="#work"
                      className="press group inline-flex min-h-12 items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      See my work
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </a>
                    <a
                      href="#contact"
                      className="press inline-flex min-h-12 items-center rounded-full border border-border/80 bg-background/20 px-7 py-3.5 text-sm font-semibold transition-colors hover:border-primary/60 hover:bg-accent"
                    >
                      Get in touch
                    </a>
                  </div>
                </div>

                <div className="reveal relative flex min-h-[460px] items-end justify-center self-end lg:min-h-[660px]" style={{ transitionDelay: "120ms" }}>
                  <div className="portrait-halo absolute inset-x-0 bottom-0 top-8" aria-hidden="true" />
                  <div className="relative z-10 aspect-square w-full max-w-[500px] shrink-0">
                    <div className="absolute -inset-7 rounded-full border border-dashed border-primary/20" aria-hidden="true" />
                    <div className="absolute -inset-3 rounded-full border border-primary/25" aria-hidden="true" />
                    <div className="portrait-ring absolute inset-0 overflow-hidden rounded-full border-2 border-primary/60 bg-tool-logo-surface">
                      <img
                        src="/images/vincent-headshot.webp.png"
                        alt="Vincent Plaza, Workflow and AI Automation Specialist"
                        width="1254"
                        height="1254"
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        className="h-full w-full origin-bottom scale-[1.06] object-cover object-bottom"
                      />
                    </div>
                    <div className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-border/70 bg-background/85 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground shadow-lg backdrop-blur-md">
                      Workflow &amp; AI Automation Specialist
                    </div>
                  </div>
                </div>
              </div>

              <div className="reveal relative z-20 grid grid-cols-2 border-t border-border/60 md:grid-cols-4">
                {STATS.map(([value, label], index) => (
                  <div
                    key={label}
                    className={`px-4 py-7 sm:px-7 ${index % 2 !== 0 ? "border-l border-border/60" : ""} ${index > 1 ? "border-t border-border/60 md:border-t-0" : ""} ${index === 2 ? "md:border-l" : ""}`}
                  >
                    <div className="font-display text-5xl tabular-nums text-primary">{value}</div>
                    <div className="mt-2 max-w-36 text-xs leading-5 text-muted-foreground">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      <main id="main-content">
        <section id="services" className="mx-auto max-w-7xl scroll-mt-8 px-6 py-24 sm:px-10 md:py-32">
          <SectionHead tag="services" title="What I can automate for you" />
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.65fr)_minmax(260px,0.75fr)] lg:gap-16">
            <div className="reveal border-t border-border">
              {SERVICES.map((service) => (
                <article key={service.n} className="service-row group border-b border-border py-7 md:py-8">
                  <div className="grid gap-4 sm:grid-cols-[3rem_1fr]">
                    <span className="font-mono text-xs text-signal">{service.n}</span>
                    <div>
                      <span className="block h-px w-8 bg-primary transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                      <h3 className="mt-4 font-display text-3xl font-normal tracking-tight">{service.t}</h3>
                      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">{service.d}</p>
                      <p className="mt-4 text-xs leading-5 text-foreground/80">
                        <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">Outcome</span>
                        {service.outcome}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <aside className="reveal self-start border-l-2 border-primary/40 pl-6 lg:sticky lg:top-24" style={{ transitionDelay: "100ms" }}>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">Toolbox</p>
              <p className="mt-4 font-display text-3xl leading-tight">The right tool for every handoff.</p>
              <div className="tool-marquee" aria-hidden="true">
                {[TOOLS.slice(0, 6), TOOLS.slice(6)].map((row, rowIndex) => (
                  <div className="tool-marquee-row" key={rowIndex}>
                    <div
                      className={`tool-marquee-track${rowIndex === 1 ? " tool-marquee-track-reverse" : ""}`}
                      style={{ "--marquee-duration": `${rowIndex === 0 ? 20 : 26}s` } as CSSProperties}
                    >
                      {[0, 1].map((copy) => (
                        <div className={`tool-marquee-group${copy === 1 ? " tool-marquee-duplicate" : ""}`} key={copy}>
                          {row.map((tool) => {
                            const Icon = tool.Icon;
                            return (
                              <div className="tool-pill" key={tool.name} title={tool.name}>
                                <span className="tool-pill-logo bg-tool-logo-surface">
                                  {tool.logo ? (
                                    <img src={tool.logo} alt="" width="22" height="22" loading="eager" decoding="async" />
                                  ) : Icon ? (
                                    <Icon className="size-5 text-primary" />
                                  ) : null}
                                </span>
                                <span>{tool.name}</span>
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <ul className="sr-only" aria-label="Tools and technologies">
                {TOOLS.map((tool) => (
                  <li key={tool.name}>{tool.name}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section id="about" className="scroll-mt-8 border-y border-border bg-card/35">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 sm:px-10 md:py-28 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
            <div className="reveal">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">// about</p>
              <h2 className="mt-6 max-w-sm font-display text-5xl font-normal leading-[1.04] tracking-tight">A practical approach to better work.</h2>
            </div>
            <div className="reveal lg:pt-10" style={{ transitionDelay: "100ms" }}>
              <p className="max-w-3xl text-balance font-display text-3xl leading-[1.3] text-foreground md:text-4xl">
                I’m Vincent Plaza, a Workflow and AI Automation Specialist based in Butuan City. I help businesses replace repetitive tasks with dependable systems across sales, operations and client communication.
              </p>
              <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground">
                My work combines practical process thinking with Zapier, Make.com, n8n, APIs and AI. The goal is simple: cleaner handoffs, consistent data and more time for work that needs a human.
              </p>
            </div>
          </div>
        </section>

        <section id="experience" className="scroll-mt-8">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 sm:px-10 md:py-32 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
            <div>
              <SectionHead tag="experience" title="Work experience" />
              <div className="reveal relative ml-1 border-l border-border pl-8 md:pl-10">
                <span className="absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 border-primary bg-background shadow-[0_0_0_6px_var(--background)]" aria-hidden="true" />
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">2023 — Present</p>
                <h3 className="mt-4 font-display text-3xl font-normal">Lead Automation Specialist</h3>
                <p className="mt-1 text-sm text-muted-foreground">Independent &amp; Contract</p>
                <p className="mt-6 max-w-2xl leading-7 text-muted-foreground">
                  Leading the digital transformation of numerous businesses by designing and deploying scalable workflow solutions with Zapier, Make.com and n8n.
                </p>
                <ul className="mt-7 space-y-5">
                  {[
                    "Designed and executed 30+ bespoke automation scenarios, cutting 300+ manual work hours per month for clients.",
                    "Developed custom API connectors that standardized agency operations and improved lead conversion by 25%.",
                    "Ran workflow audits to find integration gaps, saving clients an average of 30% in operational overhead.",
                  ].map((point) => (
                    <li key={point} className="flex gap-4 text-sm leading-7">
                      <span className="mt-3 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="reveal space-y-8 lg:pt-32">
              <div className="border-t-2 border-primary/50 pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Certifications</p>
                <ul className="mt-5 space-y-4">
                  {CERTS.map((certification) => (
                    <li key={certification} className="flex items-start gap-3 text-sm leading-6">
                      <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                      {certification}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-border pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Education</p>
                <p className="mt-4 font-display text-2xl">BS in Criminology</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">Holy Child Colleges of Butuan · 2023</p>
                <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Languages</p>
                <p className="mt-3 text-sm">English (Fluent) · Filipino (Native)</p>
              </div>
            </div>
          </div>
        </section>

        <Certifications />

        <section id="work" className="scroll-mt-8 border-y border-border bg-card/35">
          <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 md:py-32">
            <SectionHead tag="previous work" title="Project highlights" />
            <div className="space-y-5">
              {featuredProjects.map((project, index) => (
                <article key={project.t} className="reveal group grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-[1fr_280px]">
                  <div className="p-7 md:p-10">
                    <div className="mb-7 flex items-center justify-between gap-4">
                      <ProjectTags tags={project.stack} />
                      <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                    </div>
                    <h3 className="max-w-2xl font-display text-3xl font-normal leading-tight md:text-4xl">{project.t}</h3>
                    <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">{project.d}</p>
                    <ProjectPoints points={project.points} />
                  </div>
                  {project.metric && (
                    <div className="metric-grid grid-lights grid-lights-sm relative isolate overflow-hidden flex min-h-52 flex-col justify-between border-t border-border bg-primary/5 p-7 md:p-8 lg:border-l lg:border-t-0">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">Measured impact</span>
                      <div className="mt-10">
                        <div className="font-display text-7xl leading-none tracking-tight text-primary">{project.metric[0]}</div>
                        <div className="mt-3 text-sm text-muted-foreground">{project.metric[1]}</div>
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              {workflowProjects.map((project, index) => (
                <article key={project.t} className="reveal group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-primary/45">
                  <div className="project-image aspect-[16/9] overflow-hidden border-b border-border bg-muted/50 p-4 sm:p-5">
                    <img
                      src={project.img}
                      alt={`${project.t} workflow diagram`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full rounded-lg border border-border/70 object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7 md:p-8">
                    <div className="mb-6 flex items-center justify-between gap-4">
                      <ProjectTags tags={project.stack} />
                      <span className="font-mono text-xs text-muted-foreground">0{index + 3}</span>
                    </div>
                    <h3 className="font-display text-3xl font-normal leading-tight">{project.t}</h3>
                    <p className="mt-4 text-sm leading-7 text-muted-foreground">{project.d}</p>
                    <ProjectPoints points={project.points} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="mx-auto max-w-7xl scroll-mt-8 px-6 py-24 sm:px-10 md:py-32">
          <SectionHead tag="testimonials" title="What clients say" />
          <div className="reveal grid border-y border-border md:grid-cols-3">
            {TESTIMONIALS.map((testimonial, index) => (
              <figure
                key={testimonial.a}
                className={`relative flex flex-col p-7 md:p-8 ${index > 0 ? "border-t border-border md:border-l md:border-t-0" : ""}`}
              >
                <div className="font-display text-6xl leading-none text-primary" aria-hidden="true">“</div>
                <blockquote className="mt-3 flex-1 font-display text-2xl leading-[1.35]">{testimonial.q}</blockquote>
                <figcaption className="mt-8 border-t border-border pt-5 text-sm">
                  <div className="font-semibold">{testimonial.a}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{testimonial.r}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="book" aria-labelledby="book-title" className="mx-auto max-w-7xl scroll-mt-8 px-4 pb-10 sm:px-6 md:pb-14">
          <div className="reveal grid items-center gap-8 rounded-[1.5rem] border border-border bg-card/35 p-6 sm:p-8 md:grid-cols-[1fr_minmax(0,380px)] md:gap-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">// book a call</p>
              <h2 id="book-title" className="mt-4 text-balance font-display text-2xl font-normal leading-tight tracking-tight md:text-3xl">
                Book a 30-minute call
              </h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                Pick a time that suits you and we'll talk through what you'd like to automate.
              </p>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="press group mt-6 inline-flex min-h-11 items-center gap-2.5 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                <CalendarDays className="size-4" aria-hidden="true" />
                Open in Calendly
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
            <div className="calendly-frame overflow-hidden rounded-2xl border border-border">
              <iframe
                src={`${CALENDLY_URL}?hide_gdpr_banner=1`}
                title="Book a 30-minute call with Vincent Plaza on Calendly"
                loading="lazy"
                className="block h-[440px] w-full border-0"
              />
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl scroll-mt-8 px-4 pb-6 sm:px-6 md:pb-10">
          <div className="contact-panel hero-frame reveal overflow-hidden rounded-[2rem] border border-primary/30 bg-hero">
            <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
              <div className="p-7 sm:p-10 md:p-14 lg:p-16">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">// contact</p>
                <h2 className="mt-6 max-w-2xl text-balance font-display text-5xl font-normal leading-[1.02] tracking-tight md:text-6xl">
                  Let's automate your next bottleneck.
                </h2>
                <p className="mt-6 max-w-xl leading-7 text-muted-foreground">Tell me what's slowing your team down — I'll show you how to put it on autopilot.</p>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="mailto:vincenttop1cle@gmail.com?subject=Automation%20project%20inquiry"
                    className="press group inline-flex min-h-12 items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Start a project
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                  <a href="mailto:vincenttop1cle@gmail.com" className="press inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                    <Mail className="size-4" aria-hidden="true" />
                    vincenttop1cle@gmail.com
                  </a>
                </div>
              </div>
              <div className="border-t border-border bg-background/25 p-7 sm:p-10 md:p-14 lg:border-l lg:border-t-0 lg:p-12">
                <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Other ways to connect</p>
                <div className="border-t border-border">
                  {CONTACTS.map(([label, value, href]) => {
                    const external = href.startsWith("http");
                     return (
                      <a
                        key={label}
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                         className="press group flex min-h-[76px] items-center justify-between gap-4 border-b border-border px-2 py-4 transition-colors hover:bg-accent/40"
                      >
                        <span className="min-w-0">
                          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{label}</span>
                          <span className="mt-1.5 block truncate text-sm font-medium">{value}</span>
                        </span>
                        {external ? (
                          <ExternalLink className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col items-center justify-between gap-6 border-t border-border py-8 text-sm text-muted-foreground sm:flex-row">
          <Logo />
          <p className="text-center text-xs leading-5">© {new Date().getFullYear()} Vincent Plaza · Workflow and AI Automation Specialist</p>
          <a href="#top" aria-label="Back to top" className="press grid size-11 shrink-0 place-items-center rounded-full border border-border transition-colors hover:border-primary/60 hover:text-primary">
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
