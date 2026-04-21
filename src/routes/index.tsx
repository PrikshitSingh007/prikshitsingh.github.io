import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Linkedin, Github, ArrowUpRight, Download } from "lucide-react";

export const Route = createFileRoute("/")({
  component: PortfolioPage,
  head: () => ({
    meta: [
      { title: "Prikshit Singh — Technology & Data Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Prikshit Singh — Technology professional with PwC consulting experience in IT risk, data analytics, Python, SQL and cloud.",
      },
      { property: "og:title", content: "Prikshit Singh — Technology & Data Portfolio" },
      {
        property: "og:description",
        content:
          "Ex-PwC Technology Risk Assurance Specialist. Python, SQL, data analytics, cloud and AI.",
      },
    ],
  }),
});

const NAV = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

function PortfolioPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight">
          PS<span className="text-primary">.</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-muted-foreground transition-smooth hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="mailto:prikshitsingh007@gmail.com"
          className="hidden rounded-full border border-border bg-secondary px-4 py-2 text-xs font-medium transition-smooth hover:border-primary hover:text-primary md:inline-flex"
        >
          Get in touch
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-40 grain">
      <div className="absolute inset-0 bg-hero-glow" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
          <span className="h-px w-10 bg-primary" />
          Portfolio / 2025
        </div>

        <h1 className="font-display text-[clamp(3rem,9vw,8rem)] font-light leading-[0.95] tracking-tight">
          Prikshit
          <br />
          <span className="italic text-gradient">Singh.</span>
        </h1>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Technology professional with{" "}
            <span className="text-foreground">enterprise consulting experience at PwC</span>,
            blending IT risk assurance with a passion for{" "}
            <span className="text-foreground">data analytics, Python and cloud</span> to drive
            better business decisions.
          </p>
          <div className="flex flex-col items-start gap-4 md:items-end md:justify-end">
            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow transition-smooth hover:bg-primary-glow"
              >
                Let's work together
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-medium transition-smooth hover:border-primary hover:text-primary"
              >
                View projects
              </a>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              Bengaluru, India
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-8 border-t border-border pt-8 md:grid-cols-4">
          {[
            { k: "1+", v: "Years at PwC" },
            { k: "2", v: "Enterprise Clients" },
            { k: "7.82", v: "B.E CGPA · PSG Tech" },
            { k: "10+", v: "Tools & Tech" },
          ].map((s) => (
            <div key={s.v}>
              <div className="font-display text-4xl font-light text-primary">{s.k}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                {s.v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ tag, title }: { tag: string; title: React.ReactNode }) {
  return (
    <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-primary">{tag}</div>
        <h2 className="font-display text-4xl font-light leading-tight md:text-6xl">{title}</h2>
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="border-t border-border/50 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          tag="01 / About"
          title={
            <>
              From audit rooms to <span className="italic text-gradient">analytics dashboards</span>
              .
            </>
          }
        />
        <div className="grid gap-12 md:grid-cols-5">
          <div className="md:col-span-3 space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              I'm an Electronics & Communication Engineer who landed in the world of enterprise
              technology consulting. At <span className="text-foreground">PwC</span>, I worked
              alongside Fortune-grade clients evaluating IT controls, walking through systems, and
              translating risk into actionable remediation.
            </p>
            <p>
              Today I'm channeling that same analytical mindset into{" "}
              <span className="text-foreground">data, Python, SQL and cloud</span> — building
              solutions that turn raw information into clarity.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-elegant">
              <div className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Currently
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" />
                  Exploring data analytics & BI roles
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                  Building with Python, SQL & GenAI
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary-glow" />
                  Open to consulting & remote work
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const items = [
    {
      role: "Technology Risk Assurance Specialist",
      company: "PricewaterhouseCoopers (PwC)",
      location: "Gurugram, Haryana",
      period: "Jul 2023 — Jul 2024",
      points: [
        "Delivered 2 enterprise client engagements, coordinating across cross-functional teams to execute IT risk and control assessments.",
        "Performed ITGC and SOX controls testing — evaluating design and operating effectiveness across multiple engagements.",
        "Led end-to-end control walkthroughs and produced audit documentation aligned with regulatory and firm standards.",
        "Partnered with client IT and compliance teams to surface deficiencies and craft actionable remediation plans.",
        "Assessed risk posture across access management, change management and computer operations for large enterprises.",
      ],
    },
  ];
  return (
    <section id="experience" className="border-t border-border/50 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          tag="02 / Experience"
          title={
            <>
              Where I've <span className="italic text-gradient">left a mark</span>.
            </>
          }
        />
        <div className="space-y-10">
          {items.map((it) => (
            <article
              key={it.company}
              className="group grid gap-8 rounded-2xl border border-border bg-surface p-8 transition-smooth hover:border-primary/50 md:grid-cols-12 md:p-10"
            >
              <div className="md:col-span-4">
                <div className="font-mono text-xs uppercase tracking-widest text-primary">
                  {it.period}
                </div>
                <h3 className="mt-3 font-display text-2xl font-medium leading-tight">
                  {it.company}
                </h3>
                <div className="mt-2 text-sm text-muted-foreground">{it.location}</div>
              </div>
              <div className="md:col-span-8">
                <div className="text-lg font-medium text-foreground">{it.role}</div>
                <ul className="mt-5 space-y-3 text-muted-foreground">
                  {it.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed">
                      <span className="mt-2.5 h-px w-4 shrink-0 bg-primary" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const SKILL_GROUPS = [
  {
    title: "Data & Reporting",
    items: ["Excel", "SQL", "Data Visualization", "Data Cleaning"],
  },
  {
    title: "Languages",
    items: ["Python", "HTML", "CSS"],
  },
  {
    title: "Databases",
    items: ["MySQL", "MongoDB", "PostgreSQL", "Firebase"],
  },
  {
    title: "Cloud & Tools",
    items: ["AWS", "Azure", "Git", "GitHub"],
  },
  {
    title: "AI & Data",
    items: ["Generative AI", "Prompt Engineering", "Machine Learning", "Data Analysis"],
  },
  {
    title: "Governance & Risk",
    items: ["ITGC", "SOX Testing", "IT Risk Assessment", "Control Walkthroughs"],
  },
];

function Skills() {
  return (
    <section id="skills" className="border-t border-border/50 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          tag="03 / Toolkit"
          title={
            <>
              The <span className="italic text-gradient">stack</span> I work with.
            </>
          }
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((g) => (
            <div
              key={g.title}
              className="rounded-2xl border border-border bg-surface p-6 transition-smooth hover:bg-surface-elevated"
            >
              <div className="mb-4 font-mono text-xs uppercase tracking-widest text-primary">
                {g.title}
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <span
                    key={i}
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-foreground/90"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROJECTS = [
  {
    n: "01",
    title: "Fire Detection System",
    period: "Mar — May 2022",
    stack: ["Python", "Machine Learning", "Image Processing"],
    desc: "Real-time fire detection using image processing and ML — designed as a cost-effective alternative to smoke detectors for outdoor and high-wind conditions.",
  },
  {
    n: "02",
    title: "Compact Coupled-Line Bandpass Filter",
    period: "Nov 2022 — Apr 2023",
    stack: ["RF Design", "3G/4G/5G", "Signal Integrity"],
    desc: "Designed a compact RF bandpass filter for wireless receivers, improving frequency isolation and signal integrity in high-performance RF modules.",
  },
];

function Projects() {
  return (
    <section id="projects" className="border-t border-border/50 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          tag="04 / Selected Work"
          title={
            <>
              Projects worth <span className="italic text-gradient">talking about</span>.
            </>
          }
        />
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <article
              key={p.title}
              className="group relative overflow-hidden rounded-3xl border border-border bg-surface p-8 transition-smooth hover:border-primary/60 hover:shadow-glow md:p-10"
            >
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-primary opacity-10 blur-3xl transition-smooth group-hover:opacity-30" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-primary">/ {p.n}</span>
                  <span className="font-mono text-xs text-muted-foreground">{p.period}</span>
                </div>
                <h3 className="mt-6 font-display text-3xl font-medium leading-tight md:text-4xl">
                  {p.title}
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{p.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const EDU = [
  {
    school: "PSG College of Technology",
    place: "Coimbatore, Tamil Nadu",
    degree: "B.E, Electronics and Communication Engineering",
    period: "Jul 2019 — Apr 2023",
    grade: "CGPA 7.82 / 10",
  },
  {
    school: "Army Public School, Janglot",
    place: "Kathua, J&K",
    degree: "Class XII — Science",
    period: "2018 — 2019",
    grade: "68.6%",
  },
  {
    school: "Army Public School, Janglot",
    place: "Kathua, J&K",
    degree: "Class X",
    period: "2016 — 2017",
    grade: "CGPA 8.4 / 10",
  },
];

const CERTS = [
  "Databricks — Generative AI Fundamentals",
  "Irresistible Stock Market Architecture 2.0",
  "Workday Basics Series",
  "SQL Foundations",
  "AWS Basics",
  "Excel Basics for Data Analysis",
  "GenAI: Prompt Engineering Basics",
  "Python · Web Design · HTML",
  "Blockchain & Cryptocurrency",
];

function Education() {
  return (
    <section id="education" className="border-t border-border/50 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          tag="05 / Education & Certs"
          title={
            <>
              Always <span className="italic text-gradient">learning</span>.
            </>
          }
        />
        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-4">
            {EDU.map((e) => (
              <div
                key={e.school + e.degree}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <div className="font-mono text-xs uppercase tracking-widest text-primary">
                  {e.period}
                </div>
                <h3 className="mt-3 font-display text-xl">{e.school}</h3>
                <div className="text-sm text-muted-foreground">{e.place}</div>
                <div className="mt-3 text-sm text-foreground">{e.degree}</div>
                <div className="mt-1 text-sm text-muted-foreground">{e.grade}</div>
              </div>
            ))}
          </div>
          <div>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <div className="mb-5 font-mono text-xs uppercase tracking-widest text-primary">
                Certifications & Courses
              </div>
              <ul className="space-y-3">
                {CERTS.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-foreground/90">
                    <span className="mt-2 h-1 w-1 rounded-full bg-accent" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-border/50 py-32">
      <div className="absolute inset-0 bg-hero-glow opacity-70" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <div className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-primary">
          06 / Contact
        </div>
        <h2 className="font-display text-5xl font-light leading-tight md:text-7xl">
          Let's build something
          <br />
          <span className="italic text-gradient">remarkable.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          Open to data analyst, BI and technology consulting roles. Drop a line — I reply within 24
          hours.
        </p>

        <a
          href="mailto:prikshitsingh007@gmail.com"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-display text-xl text-primary-foreground shadow-glow transition-smooth hover:bg-primary-glow"
        >
          prikshitsingh007@gmail.com
          <ArrowUpRight className="h-5 w-5" />
        </a>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <a
            href="tel:+916363758562"
            className="inline-flex items-center gap-2 transition-smooth hover:text-foreground"
          >
            <Phone className="h-4 w-4" /> +91 63637 58562
          </a>
          <a
            href="https://linkedin.com/in/prikshitsingh"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-smooth hover:text-foreground"
          >
            <Linkedin className="h-4 w-4" /> linkedin.com/in/prikshitsingh
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4" /> Bengaluru, India
          </span>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/50 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-muted-foreground md:flex-row">
        <div className="font-mono uppercase tracking-widest">
          © {new Date().getFullYear()} Prikshit Singh
        </div>
        <div className="font-mono uppercase tracking-widest">Designed & built with care</div>
      </div>
    </footer>
  );
}
