import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  TrendingUp,
  Briefcase,
  Award,
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Download,
  ArrowRight,
  BadgeCheck,
  Sparkles,
  Linkedin,
  Github,
  Twitter,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import portrait from "@/assets/julio-portrait.jpg";

/* ---------------- Data ---------------- */

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "honors", label: "Honors" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

const STATS = [
  { value: 10, suffix: "+", label: "Years of Experience" },
  { value: 70, prefix: "$", suffix: "M+", label: "Revenue Generated" },
  { value: 150, prefix: "$", suffix: "M+", label: "Cost Savings Delivered" },
  { value: 9, suffix: "", label: "Company Awards & Recognitions" },
];

const EXPERIENCE = [
  {
    company: "Accenture",
    role: "Business HR Advisor",
    period: "Oct 2024 – Present",
    location: "Buenos Aires, Argentina",
    bullets: [
      "Leads LATAM's HR process consultation management for Accenture Argentina employees.",
      "Drives automation initiatives that improve HR process speed and quality.",
      "Manages employee data across Workday, SAP HR, and SharePoint.",
      "Delivers ad hoc HR reporting across LATAM countries and trains new employees on HR tools.",
    ],
  },
  {
    company: "Accenture",
    role: "Business Management Advisor",
    period: "Jul 2023 – Oct 2024",
    location: "Buenos Aires, Argentina",
    bullets: [
      "Led the global HR reporting process for Europe (hiring & resignations).",
      "Directed automation projects as liaison between technical and functional teams — a 22% increase in process digitalization vs. FY23, equivalent to saving 2–3 headcount positions.",
      "Applied agile methodologies to optimize two regional processes, saving $5,000–$7,000/month.",
      "Led ServiceNow (CRM) training for internal teams.",
    ],
  },
  {
    company: "Accenture",
    role: "HR Business Partner",
    period: "Oct 2021 – Jul 2023",
    location: "Buenos Aires, Argentina",
    bullets: [
      "Managed end-to-end candidate medical check-up and background-check processes.",
      "Prioritized and resolved urgent HR case management for employees.",
      "Streamlined HR processes for faster, more agile employee access.",
    ],
  },
  {
    company: "Accenture",
    role: "CRM Analyst",
    period: "Jun 2019 – Oct 2021",
    location: "Buenos Aires, Argentina",
    bullets: [
      "Managed daily global SNOW reporting and complex SAP-FICO vendor payment cases.",
      "Cut FTE requirements by 15% through process automation.",
      "Implemented a quality plan that reduced monthly errors by 10%.",
      "Led quality processes and trained new agents across Spain/LATAM teams.",
    ],
  },
  {
    company: "DIRECTV",
    role: "Coordinator of Business, Sales, Collections, Retention & CX",
    period: "Jan 2016 – Sep 2018",
    location: "Caracas, Venezuela",
    bullets: [
      "Led cross-functional strategies to optimize churn, gross adds, revenue, and collections KPIs.",
      "Overachieved HD migration sales targets by 25%, generating $70M+ in additional revenue.",
      "Delivered 6,000 reconnections, beating the regional target by 16%.",
    ],
  },
  {
    company: "DIRECTV",
    role: "Churn Campaign Coordinator (CX)",
    period: "Jun 2013 – Jan 2016",
    location: "Caracas, Venezuela",
    bullets: [
      "Stabilized prepaid churn to 0.11% — the lowest in LATAM.",
      "Reduced call volume 11%, saving $150M+ through service redefinition.",
      "Applied COPC methodologies to improve First Call Resolution.",
    ],
  },
  {
    company: "Movilnet (Telecommunications)",
    role: "Coordinator of Vendor Management",
    period: "Apr 2002 – Jun 2013",
    location: "Caracas, Venezuela",
    bullets: [
      "Supervised outsourced service providers (Atento, Unisys) and led COPC standard implementation.",
      "Directed technical and operational optimization across customer service channels.",
    ],
  },
  {
    company: "Movilnet (Telecommunications)",
    role: "Supervisor of Call Center",
    period: "Jul 1999 – Mar 2002",
    location: "Caracas, Venezuela",
    bullets: [
      "Supervised a 20-person operator team, improving service levels by 25% during peak hours.",
      "Led the \"Success Profile\" outsourcing project, lifting customer satisfaction 17% annually.",
      "Implemented a flash-reporting system for real-time service monitoring.",
    ],
  },
];

const SKILL_GROUPS = [
  {
    title: "Leadership & Strategy",
    items: ["Team Leadership", "Strategic Planning", "Change Management", "Negotiation", "Team Motivation", "Supervisory Management"],
  },
  {
    title: "Process & Operations",
    items: ["Business Process Optimization", "Process Improvement", "KPI Implementation", "Project Management", "Outsourcing", "Process Auditing"],
  },
  {
    title: "Customer & Relationship",
    items: ["Customer Experience", "CRM Management", "Results-Oriented", "Adaptability"],
  },
];

const TOOLS = [
  "SAP", "Workday", "ServiceNow", "Success Factors", "Oracle HR/CMS",
  "Microsoft Excel", "PowerPoint", "Word", "Project", "Teams", "Outlook",
  "Power BI", "Celonis", "COPC Standards", "Kanban", "Zoom", "Google Meet", "AnyDesk",
];

const EDUCATION = [
  { degree: "BBA, Business Administration", school: "Universidad Nacional Simón Rodríguez, Caracas", years: "2011 – 2018" },
  { degree: "Design Thinking Certificate", school: "Polytechnic University of Madrid / Miríadax", years: "2018" },
  { degree: "Diploma, Digital Marketing & Community Management", school: "University of Business and Social Sciences, Buenos Aires", years: "2021" },
];

const CERTS = [
  { name: "Generative AI Badge", issuer: "Accenture / Pluralsight", year: "2024" },
  { name: "Data Badge", issuer: "Accenture / Pluralsight", year: "2024" },
  { name: "Cloud Badge", issuer: "Accenture / Pluralsight", year: "2023" },
  { name: "AI Badge", issuer: "Accenture / Pluralsight", year: "2023" },
  { name: "Automation Badge", issuer: "Accenture / Pluralsight", year: "2023" },
  { name: "Enterprise Platforms Badge", issuer: "Accenture / Pluralsight", year: "2023" },
  { name: "Strategic Human Resources", issuer: "LinkedIn Learning", year: "2019" },
  { name: "Learn SCRUM", issuer: "LinkedIn Learning", year: "2019" },
];

const HONORS = [
  { title: "Authentic Partner", detail: "Data Analysis Support, SNOW Dashboard", year: "2024" },
  { title: "Client Value Creation", detail: "HR Process Support for Spain", year: "2024" },
  { title: "Client Value Creation", detail: "Continuous Training Programs", year: "2022" },
  { title: "Legacy Recognition", detail: "Process Improvement, We@ Program", year: "2021" },
  { title: "Social Innovator", detail: "Diversity & Inclusion / Impact Hiring", year: "2021" },
  { title: "Legacy Recognition", detail: "Quality Process Documentation", year: "2021" },
  { title: "Annual Monetary Bonus", detail: "Exceeded LATAM Sales Objectives", year: "2017" },
  { title: "Outstanding Commitment", detail: "Customer Day Initiative", year: "2015" },
  { title: "Customer Service Excellence", detail: "Initial Training Course Recognition", year: "1995" },
];

const TESTIMONIALS = [
  {
    name: "Daniel Fernández Hernández",
    title: "Program & Project Mgmt Analyst",
    quote:
      "Working with you has been a pleasure. Your contribution to the account has been remarkable in everything we've worked on together, especially matters that required immediate attention — you always handle them professionally. You've mastered your field and work closely with the executive team.",
  },
  {
    name: "Julian Soto",
    title: "Workplace Location Associate Manager",
    quote:
      "Julio has become a reference for the Workplace team in Spain, providing invaluable assistance during major transformations. His immediate availability and quick response are commendable.",
  },
  {
    name: "Mónica Carretero Pérez",
    title: "Procurement Practice Associate Manager",
    quote:
      "Julio's work has been very helpful for our Procurement area. He helped us improve the P.O.T. metrics for Spain and supported several invoice-approval requests.",
  },
  {
    name: "Juan C. Torres",
    title: "Delivery Lead Associate Director",
    quote:
      "Julio regularly resolves discrepancies related to approvals, invoice allocations, and payments. His diligence helps resolve issues quickly, saving us valuable time.",
  },
  {
    name: "Ines Sebesta",
    title: "Total Rewards Specialist",
    quote:
      "Julio is always proactive and ready to resolve any issues that come up, with excellent response time and quality.",
  },
  {
    name: "Maria Agustina Booth",
    title: "Corporate Mobility Associate Manager",
    quote:
      "Julio has been a great help for Mobility Iberia, especially with Corporate Housing processes — always ready and proactive in resolving things quickly.",
  },
];

/* ---------------- Helpers ---------------- */

const fadeUp: import("framer-motion").Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

function Section({
  id,
  className = "",
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`relative w-full px-6 py-24 md:py-32 ${className}`}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, light = false }: { eyebrow: string; title: string; light?: boolean }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="mb-14"
    >
      <p className={`font-mono text-xs uppercase tracking-[0.25em] ${light ? "text-graphite/60" : "text-signal-teal"}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-3 font-display text-4xl font-bold md:text-5xl ${light ? "text-graphite" : "text-white"}`}>
        {title}
      </h2>
    </motion.div>
  );
}

/* ---------------- Count-up ---------------- */

function CountUp({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduce) { setN(value); return; }
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className="font-mono">
      {prefix}
      {n}
      {suffix}
    </span>
  );
}

/* ---------------- Hero KPI line SVG ---------------- */

function KpiLine() {
  const reduce = useReducedMotion();
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1200 600"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="kpi-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2FE0C0" stopOpacity="0" />
          <stop offset="30%" stopColor="#2FE0C0" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#2FE0C0" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="kpi-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2FE0C0" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#2FE0C0" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* grid */}
      <g stroke="#2FE0C0" strokeOpacity="0.06">
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={"h" + i} x1="0" x2="1200" y1={100 * (i + 1)} y2={100 * (i + 1)} />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={"v" + i} y1="0" y2="600" x1={100 * (i + 1)} x2={100 * (i + 1)} />
        ))}
      </g>
      {/* fill under line */}
      <motion.path
        d="M0,480 L120,455 L240,470 L360,410 L480,430 L600,360 L720,320 L840,270 L960,220 L1080,140 L1200,80 L1200,600 L0,600 Z"
        fill="url(#kpi-fill)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1 }}
      />
      {/* line */}
      <motion.path
        d="M0,480 L120,455 L240,470 L360,410 L480,430 L600,360 L720,320 L840,270 L960,220 L1080,140 L1200,80"
        fill="none"
        stroke="url(#kpi-grad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.2, ease: "easeInOut" }}
      />
      {/* nodes */}
      {[
        [360, 410], [600, 360], [840, 270], [1080, 140],
      ].map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r="4"
          fill="#2FE0C0"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.6 + i * 0.15, duration: 0.4 }}
        />
      ))}
    </svg>
  );
}

/* ---------------- Navbar ---------------- */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", ...NAV.map((n) => n.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-ink-navy/85 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#hero" className="group flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-signal-teal font-display text-sm font-bold text-ink-navy transition-transform group-hover:scale-105">
            JC
          </span>
          <span className="hidden font-display text-sm font-semibold text-white sm:block">Julio Chacón</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`font-sans text-sm transition-colors ${
                  active === n.id ? "text-signal-teal" : "text-slate-soft hover:text-white"
                }`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/julio-chacon-cv.pdf"
            download
            className="inline-flex items-center gap-2 rounded-md border border-white/15 px-3.5 py-2 font-sans text-xs font-medium text-white transition-colors hover:border-signal-teal/60 hover:text-signal-teal"
          >
            <Download className="h-3.5 w-3.5" />
            Download CV
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md bg-amber-badge px-4 py-2 font-sans text-xs font-semibold text-ink-navy transition-colors hover:bg-amber-deep"
          >
            Let's Connect
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-md p-2 text-white lg:hidden"
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-5 bg-current transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-5 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-5 bg-current transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-ink-navy/95 backdrop-blur-md lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className={`block py-2 font-sans text-sm ${active === n.id ? "text-signal-teal" : "text-slate-soft"}`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 flex gap-2">
                <a href="/julio-chacon-cv.pdf" download className="flex-1 rounded-md border border-white/15 px-3 py-2 text-center font-sans text-xs text-white">
                  Download CV
                </a>
                <a href="#contact" onClick={() => setOpen(false)} className="flex-1 rounded-md bg-amber-badge px-3 py-2 text-center font-sans text-xs font-semibold text-ink-navy">
                  Let's Connect
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden bg-ink-navy pt-24">
      <div className="absolute inset-0 opacity-70">
        <KpiLine />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink-navy/20 via-ink-navy/30 to-ink-navy" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-mono text-xs uppercase tracking-[0.28em] text-signal-teal"
          >
            HR & Business Process Optimization Consultant
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="mt-5 font-display text-5xl font-bold leading-[1.05] text-white md:text-7xl"
          >
            Julio Chacón
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-6 max-w-2xl font-sans text-lg leading-relaxed text-slate-soft md:text-xl"
          >
            Turning customer experience and HR operations into measurable business impact — across
            Latin America and Europe.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.8 }}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-panel-navy/60 px-3.5 py-1.5"
          >
            <MapPin className="h-3.5 w-3.5 text-signal-teal" />
            <span className="font-mono text-xs text-white/80">Buenos Aires, Argentina</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#experience"
              className="group inline-flex items-center gap-2 rounded-md bg-amber-badge px-6 py-3.5 font-sans text-sm font-semibold text-ink-navy shadow-lg shadow-amber-badge/20 transition-all hover:bg-amber-deep hover:shadow-amber-deep/30"
            >
              View My Experience
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-amber-badge px-6 py-3.5 font-sans text-sm font-semibold text-ink-navy shadow-lg shadow-amber-badge/20 transition-all hover:bg-amber-deep hover:shadow-amber-deep/30"
            >
              Get in Touch
              <Mail className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        {/* Portrait — swap image src to update headshot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto lg:mx-0 lg:justify-self-end"
        >
          <div className="absolute -inset-6 rounded-full bg-signal-teal/10 blur-2xl" />
          <div className="relative aspect-square w-64 md:w-80 lg:w-[22rem]">
            <div className="absolute inset-0 rounded-full p-[3px] bg-gradient-to-br from-amber-badge via-amber-deep to-amber-badge shadow-[0_20px_60px_-15px_rgba(227,165,66,0.4)]">
              <div className="h-full w-full overflow-hidden rounded-full bg-ink-navy">
                <img
                  src={portrait}
                  alt="Portrait of Julio Chacón"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */

function About() {
  return (
    <Section id="about" className="bg-ink-navy">
      <SectionTitle eyebrow="About" title="Operator's mind. Consultant's toolkit." />
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr]">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="font-sans text-lg leading-relaxed text-slate-soft"
        >
          CX and Business Process Optimization Consultant with over 10 years of experience in HR
          management, customer experience strategy, project management, and team leadership. Proven
          track record optimizing key business metrics — churn reduction, customer satisfaction,
          and talent retention — through strategic initiatives. Skilled at leading high-performance
          teams, driving process improvement, and managing change in fast-moving sectors like
          telecommunications.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 gap-4"
        >
          {STATS.map((s) => (
            <div
              key={s.label}
              className="group rounded-xl border border-white/5 bg-panel-navy/70 p-5 transition-all hover:-translate-y-1 hover:border-signal-teal/40 hover:shadow-[0_10px_40px_-10px_rgba(47,224,192,0.25)]"
            >
              <TrendingUp className="h-4 w-4 text-signal-teal" />
              <div className="mt-4 text-3xl font-bold text-signal-teal md:text-4xl">
                <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="mt-2 font-sans text-xs leading-snug text-slate-soft">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

/* ---------------- Experience ---------------- */

function ExperienceTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 30%"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Section id="experience" className="bg-ink-navy">
      <SectionTitle eyebrow="Experience" title="A career built one KPI at a time." />
      <div ref={ref} className="relative">
        {/* rail */}
        <div className="absolute left-4 top-2 bottom-2 w-px bg-white/10 md:left-1/2 md:-translate-x-px" />
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-4 top-2 w-px bg-gradient-to-b from-signal-teal via-signal-teal to-transparent md:left-1/2 md:-translate-x-px"
        />

        <ul className="space-y-12">
          {EXPERIENCE.map((job, i) => {
            const left = i % 2 === 0;
            return (
              <motion.li
                key={`${job.company}-${job.period}`}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                className={`relative grid grid-cols-[2.5rem_1fr] gap-4 md:grid-cols-2 md:gap-10 ${
                  left ? "" : "md:[&>*:first-child]:col-start-2"
                }`}
              >
                {/* node */}
                <span className="absolute left-4 top-6 z-10 -translate-x-1/2 md:left-1/2">
                  <span className="relative block h-3 w-3 rounded-full bg-signal-teal shadow-[0_0_0_4px_rgba(47,224,192,0.15),0_0_20px_rgba(47,224,192,0.55)]" />
                </span>

                {/* card slot */}
                <div className={`col-start-2 md:col-span-1 ${left ? "md:pr-8 md:text-right" : "md:col-start-2 md:pl-8"}`}>
                  <div className="group rounded-xl border border-white/5 bg-panel-navy/70 p-6 transition-all hover:-translate-y-1 hover:border-signal-teal/40 hover:shadow-[0_10px_40px_-10px_rgba(47,224,192,0.2)]">
                    <div className={`flex items-center gap-2 text-signal-teal ${left ? "md:justify-end" : ""}`}>
                      <Briefcase className="h-4 w-4" />
                      <span className="font-mono text-xs uppercase tracking-widest">{job.company}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white md:text-xl">{job.role}</h3>
                    <div className={`mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-soft ${left ? "md:justify-end" : ""}`}>
                      <span>{job.period}</span>
                      <span className="opacity-40">•</span>
                      <span>{job.location}</span>
                    </div>
                    <ul className={`mt-4 space-y-2 font-sans text-sm leading-relaxed text-slate-soft ${left ? "md:text-right" : ""}`}>
                      {job.bullets.map((b, bi) => (
                        <li key={bi}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

/* ---------------- Skills ---------------- */

function Skills() {
  return (
    <Section id="skills" className="bg-ink-navy">
      <SectionTitle eyebrow="Skills" title="What I bring into every engagement." />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {SKILL_GROUPS.map((g) => (
          <motion.div
            key={g.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="rounded-xl border border-white/5 bg-panel-navy/70 p-6"
          >
            <h3 className="font-display text-base font-semibold text-white">{g.title}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span
                  key={s}
                  className="cursor-default rounded-full border border-white/10 bg-ink-navy/60 px-3 py-1.5 font-sans text-xs text-slate-soft transition-all hover:border-signal-teal/60 hover:text-white hover:shadow-[0_0_0_1px_rgba(47,224,192,0.4),0_0_18px_rgba(47,224,192,0.2)]"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-10 rounded-xl border border-white/5 bg-panel-navy/40 p-6"
      >
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-signal-teal">Software & Tools</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {TOOLS.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-ink-navy/60 px-3 py-1.5 font-mono text-xs text-slate-soft transition-all hover:border-signal-teal/60 hover:text-white hover:shadow-[0_0_0_1px_rgba(47,224,192,0.35),0_0_16px_rgba(47,224,192,0.18)]"
            >
              {t}
            </span>
          ))}
        </div>
        <p className="mt-6 font-mono text-xs text-slate-soft">
          Spanish — Native &nbsp;·&nbsp; English — Intermediate (B2)
        </p>
      </motion.div>
    </Section>
  );
}

/* ---------------- Certifications ---------------- */

function Certifications() {
  return (
    <Section id="certifications" className="bg-ink-navy">
      <SectionTitle eyebrow="Certifications & Education" title="Continuous learning, credentialed." />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {EDUCATION.map((e) => (
          <motion.div
            key={e.degree}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="rounded-xl border border-white/5 bg-panel-navy/70 p-6 transition-all hover:-translate-y-1 hover:border-signal-teal/40 hover:shadow-[0_10px_40px_-10px_rgba(47,224,192,0.25)]"
          >
            <GraduationCap className="h-5 w-5 text-signal-teal" />
            <h3 className="mt-4 font-display text-base font-semibold text-white">{e.degree}</h3>
            <p className="mt-1 font-sans text-sm text-slate-soft">{e.school}</p>
            <p className="mt-3 font-mono text-xs text-signal-teal">{e.years}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-14">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-signal-teal">Featured Certifications</p>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CERTS.map((c) => (
            <motion.div
              key={c.name + c.year}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="flex items-start gap-3 rounded-lg border border-white/5 bg-panel-navy/60 p-4 transition-all hover:-translate-y-0.5 hover:border-signal-teal/40"
            >
              <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-signal-teal" />
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold leading-tight text-white">{c.name}</p>
                <p className="mt-1 font-sans text-xs text-slate-soft">{c.issuer}</p>
                <p className="mt-1 font-mono text-[10px] text-slate-soft/70">{c.year}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="mt-6 font-sans text-sm italic text-slate-soft/80">
          30+ additional professional development courses completed since 1998, available on request.
        </p>
      </div>
    </Section>
  );
}

/* ---------------- Honors ---------------- */

function Honors() {
  return (
    <Section id="honors" className="bg-ink-navy">
      <SectionTitle eyebrow="Honors & Awards" title="Recognition, earned quietly." />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {HONORS.map((h, i) => (
          <motion.div
            key={h.title + i}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="group relative overflow-hidden rounded-xl border border-white/5 bg-panel-navy/70 p-6 transition-all hover:-translate-y-1 hover:border-amber-badge/40 hover:shadow-[0_10px_40px_-10px_rgba(227,165,66,0.3)]"
          >
            <div className="flex items-start justify-between gap-4">
              <Award className="h-5 w-5 text-amber-badge" />
              <span className="rounded-full border border-amber-badge/40 bg-amber-badge/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-badge">
                {h.year}
              </span>
            </div>
            <h3 className="mt-4 font-display text-base font-semibold text-white">{h.title}</h3>
            <p className="mt-1 font-sans text-sm text-slate-soft">{h.detail}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Testimonials ---------------- */

function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(t);
  }, [paused, reduce]);

  const t = TESTIMONIALS[i];

  return (
    <Section id="testimonials" className="bg-paper">
      <SectionTitle eyebrow="Testimonials" title="In their words." light />
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative mx-auto max-w-3xl"
      >
        <Quote className="mx-auto h-10 w-10 text-graphite/15" />
        <div className="relative mt-4 min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <p className="font-sans text-lg leading-relaxed text-graphite md:text-xl">
                "{t.quote}"
              </p>
              <footer className="mt-6">
                <p className="font-display text-sm font-semibold text-graphite">{t.name}</p>
                <p className="mt-0.5 font-mono text-xs text-graphite/60">{t.title}</p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            aria-label="Previous testimonial"
            onClick={() => setI((n) => (n - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
            className="grid h-9 w-9 place-items-center rounded-full border border-graphite/15 text-graphite transition-colors hover:border-graphite/40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Go to testimonial ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === i ? "w-6 bg-graphite" : "w-1.5 bg-graphite/25"
                }`}
              />
            ))}
          </div>
          <button
            aria-label="Next testimonial"
            onClick={() => setI((n) => (n + 1) % TESTIMONIALS.length)}
            className="grid h-9 w-9 place-items-center rounded-full border border-graphite/15 text-graphite transition-colors hover:border-graphite/40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Contact ---------------- */

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <Section id="contact" className="bg-ink-navy">
      <SectionTitle eyebrow="Contact" title="Let's talk about your operation." />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-4"
        >
          <p className="font-sans text-base leading-relaxed text-slate-soft">
            Whether you're rethinking a customer journey, digitalising an HR workflow, or need a
            second set of eyes on a process, I'm happy to talk.
          </p>
          <a
            href="mailto:jchaconrojas@gmail.com"
            className="flex items-center gap-3 rounded-lg border border-white/5 bg-panel-navy/70 p-4 transition-all hover:border-signal-teal/40"
          >
            <Mail className="h-4 w-4 text-signal-teal" />
            <span className="font-mono text-sm text-white">jchaconrojas@gmail.com</span>
          </a>
          <a
            href="tel:+541138464884"
            className="flex items-center gap-3 rounded-lg border border-white/5 bg-panel-navy/70 p-4 transition-all hover:border-signal-teal/40"
          >
            <Phone className="h-4 w-4 text-signal-teal" />
            <span className="font-mono text-sm text-white">+54 11 3846-4884</span>
          </a>
          <div className="flex items-center gap-3 rounded-lg border border-white/5 bg-panel-navy/70 p-4">
            <MapPin className="h-4 w-4 text-signal-teal" />
            <span className="font-mono text-sm text-white">Buenos Aires, Argentina</span>
          </div>
        </motion.div>

        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            setTimeout(() => setSent(false), 4000);
            (e.target as HTMLFormElement).reset();
          }}
          className="rounded-xl border border-white/5 bg-panel-navy/70 p-6 md:p-8"
        >
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-slate-soft">Name</label>
              <input
                required
                className="w-full rounded-md border border-white/10 bg-ink-navy/60 px-4 py-3 font-sans text-sm text-white placeholder:text-slate-soft/50 focus:border-signal-teal/60 focus:outline-none"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-slate-soft">Email</label>
              <input
                required
                type="email"
                className="w-full rounded-md border border-white/10 bg-ink-navy/60 px-4 py-3 font-sans text-sm text-white placeholder:text-slate-soft/50 focus:border-signal-teal/60 focus:outline-none"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-slate-soft">Message</label>
              <textarea
                required
                rows={5}
                className="w-full resize-none rounded-md border border-white/10 bg-ink-navy/60 px-4 py-3 font-sans text-sm text-white placeholder:text-slate-soft/50 focus:border-signal-teal/60 focus:outline-none"
                placeholder="Tell me a bit about what you're working on..."
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-amber-badge px-6 py-3.5 font-sans text-sm font-semibold text-ink-navy transition-all hover:bg-amber-deep"
            >
              {sent ? (
                <>
                  <Sparkles className="h-4 w-4" /> Message sent — I'll be in touch.
                </>
              ) : (
                <>
                  Send Message <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </Section>
  );
}

/* ---------------- Footer ---------------- */

function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-navy">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-md bg-signal-teal font-display text-xs font-bold text-ink-navy">JC</span>
              <span className="font-display text-sm font-semibold text-white">Julio Chacón</span>
            </div>
            <p className="mt-3 max-w-sm font-sans text-sm text-slate-soft">
              Built on 25+ years of turning operations into outcomes.
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="font-sans text-xs text-slate-soft transition-colors hover:text-signal-teal">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {[Linkedin, Github, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-slate-soft transition-all hover:border-signal-teal/60 hover:text-signal-teal"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/5 pt-6 md:flex-row md:items-center">
          <p className="font-mono text-xs text-slate-soft">© 2026 Julio Chacón</p>
          <p className="font-mono text-[10px] text-slate-soft/60">
            Social links are placeholders — real URLs to be added.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Root ---------------- */

export default function Portfolio() {
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "smooth";
    return () => { html.style.scrollBehavior = prev; };
  }, []);

  return (
    <div className="min-h-screen bg-ink-navy font-sans text-white antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ExperienceTimeline />
        <Skills />
        <Certifications />
        <Honors />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}