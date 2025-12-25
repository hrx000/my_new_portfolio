import React, { useEffect, useState } from "react";

// --- Helper: Smooth scroll ---
const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

// --- Helper: Animated gradient background ---
const AnimatedBg = () => (
  <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    <div className="absolute -top-1/3 left-1/2 h-[120vmax] w-[120vmax] -translate-x-1/2 rounded-full opacity-20 blur-3xl animate-pulse"
      style={{
        background: "conic-gradient(from 180deg at 50% 50%, #6EE7F9, #A78BFA, #F472B6, #60A5FA, #34D399, #FBBF24, #6EE7F9)",
      }}
    />
  </div>
);

// --- Icon set (no external libs) ---
const Icon = {
  Github: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.52 2.87 8.35 6.85 9.71.5.1.68-.22.68-.48 0-.24-.01-.86-.01-1.68-2.78.62-3.37-1.37-3.37-1.37-.46-1.2-1.12-1.51-1.12-1.51-.92-.64.07-.63.07-.63 1.02.07 1.56 1.08 1.56 1.08.9 1.58 2.37 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.15-4.56-5.12 0-1.13.39-2.06 1.04-2.79-.1-.26-.45-1.3.1-2.71 0 0 .85-.28 2.8 1.06A9.39 9.39 0 0 1 12 7.1c.86 0 1.73.12 2.54.34 1.94-1.34 2.79-1.06 2.79-1.06.56 1.41.21 2.45.1 2.71.66.73 1.04 1.66 1.04 2.79 0 3.97-2.34 4.85-4.58 5.11.36.32.68.95.68 1.91 0 1.38-.01 2.49-.01 2.83 0 .26.18.58.69.48A10.03 10.03 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z"/>
    </svg>
  ),
  Linkedin: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.05c.53-1 1.82-2.2 3.74-2.2 3.99 0 4.72 2.63 4.72 6.05V24h-4v-7.1c0-1.69-.03-3.86-2.35-3.86-2.35 0-2.71 1.84-2.71 3.74V24h-4V8z"/>
    </svg>
  ),
  Medium: (props) => (
    <svg viewBox="0 0 1043.63 592.71" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M588.67 296.36c0 163.67-131.5 296.36-293.75 296.36S1.17 460.03 1.17 296.36 132.67 0 294.92 0 588.67 132.69 588.67 296.36zM739.75 296.36c0 154.04-65.75 279-146.86 279S446.03 450.4 446.03 296.36 511.78 17.36 592.89 17.36s146.86 124.98 146.86 279zM1043.63 296.36c0 139.62-35.25 252.86-78.75 252.86s-78.75-113.24-78.75-252.86 35.25-252.86 78.75-252.86 78.75 113.24 78.75 252.86z"/>
    </svg>
  ),
  X: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.244 2H21.5l-7.49 8.56L23.5 22h-7.3l-5.71-6.79L3.9 22H.64l8.02-9.17L.5 2h7.4l5.16 6.18L18.24 2Zm-1.28 18h2.05L7.1 4h-2L16.96 20Z"/>
    </svg>
  ),
  Mail: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 13.06 0 6V4l12 7 12-7v2l-12 7.06ZM0 8v12h24V8l-12 7L0 8Z"/>
    </svg>
  ),
  Phone: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.06-.24c1.16.39 2.41.6 3.53.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C11.4 21 3 12.6 3 2a1 1 0 0 1 1-1h3.46a1 1 0 0 1 1 1c0 1.12.21 2.37.6 3.53a1 1 0 0 1-.24 1.06l-2.2 2.2Z"/>
    </svg>
  )
};

// --- Chip component ---
const Chip = ({ children }) => (
  <span className="inline-flex items-center rounded-full border border-zinc-700 bg-zinc-900/50 px-3 py-1 text-xs text-zinc-300 hover:border-zinc-500 transition">
    {children}
  </span>
);

// --- Section wrapper ---
const Section = ({ id, title, children, subtitle }) => (
  <section id={id} className="mx-auto max-w-6xl px-4 py-20">
    <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-2 text-zinc-400 max-w-2xl">{subtitle}</p>
    )}
    <div className="mt-8">{children}</div>
  </section>
);

// --- Drawer (slide-in contact form) ---
const Drawer = ({ open, onClose, children, title }) => (
  <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}>
    <div className={`absolute inset-0 bg-black/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} onClick={onClose} />
    <div className={`absolute right-0 top-0 h-full w-full max-w-md transform bg-zinc-950 shadow-2xl transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}>
      <div className="flex items-center justify-between border-b border-zinc-800 p-4">
        <h3 className="text-lg font-medium text-white">{title}</h3>
        <button className="text-zinc-400 hover:text-white" onClick={onClose} aria-label="Close contact form">✕</button>
      </div>
      <div className="p-4">{children}</div>
    </div>
  </div>
);

// --- Nav ---
const Nav = ({ onContactClick }) => {
  const [open, setOpen] = useState(false);
  const links = [
    { id: "home", label: "Home" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "publications", label: "Publications" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
  ];

  return (
    <header className="fixed top-0 z-40 w-full backdrop-blur-md border-b border-zinc-800/70 bg-zinc-950/60">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button className="group flex items-center gap-3" onClick={() => scrollToId("home")}>
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-emerald-400 p-[2px]">
            <div className="h-full w-full rounded-[10px] bg-zinc-950 grid place-items-center text-white font-bold">RK</div>
          </div>
          <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition">Rohit Kumar</span>
        </button>

        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <button key={l.id} className="text-sm text-zinc-300 hover:text-white transition" onClick={() => scrollToId(l.id)}>
              {l.label}
            </button>
          ))}
          <button className="rounded-xl bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20 transition" onClick={onContactClick}>
            Get in touch
          </button>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <button className="rounded-xl bg-white/10 px-3 py-2 text-sm text-white hover:bg-white/20 transition" onClick={onContactClick}>Contact</button>
          <button onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" className="rounded-xl bg-white/10 p-2 text-white hover:bg-white/20">
            ☰
          </button>
        </div>
      </nav>

      {/* mobile dropdown */}
      <div className={`md:hidden overflow-hidden border-t border-zinc-800 transition-[max-height] ${open ? "max-h-72" : "max-h-0"}`}>
        <div className="mx-auto max-w-6xl px-4 py-3 grid grid-cols-2 gap-3">
          {links.map((l) => (
            <button key={l.id} className="rounded-lg bg-white/5 p-3 text-left text-sm text-zinc-300 hover:bg-white/10" onClick={() => { scrollToId(l.id); setOpen(false); }}>
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

// --- Card ---
const Card = ({ title, meta, children, href }) => (
  <a href={href} target="_blank" rel="noreferrer" className="group block rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-zinc-600 hover:bg-zinc-900/60 transition">
    <div className="flex items-start justify-between gap-4">
      <div>
        <h3 className="text-white text-lg font-semibold group-hover:translate-x-0.5 transition-transform">{title}</h3>
        {meta && <p className="mt-1 text-xs text-zinc-400">{meta}</p>}
      </div>
      <span className="text-zinc-400 group-hover:text-white transition">↗</span>
    </div>
    {children && <div className="mt-3 text-sm text-zinc-300">{children}</div>}
  </a>
);

// --- Hero ---
const Hero = ({ onContactClick }) => (
  <section id="home" className="mx-auto grid max-w-6xl px-4 pt-28 pb-16 md:grid-cols-12 md:gap-8">
    <div className="md:col-span-7">
      <p className="text-sm text-zinc-400">AI/ML Engineer • Computer Vision • Agentic Systems</p>
      <h1 className="mt-3 bg-gradient-to-br from-white via-zinc-200 to-zinc-400 bg-clip-text text-4xl font-extrabold text-transparent sm:text-6xl leading-tight">
        Building <span className="underline decoration-indigo-500/60 decoration-4 underline-offset-4">agentic</span> apps & vision systems
        that ship to prod.
      </h1>
      <p className="mt-4 text-zinc-300 max-w-xl">
        IIT Kharagpur grad crafting multi-cloud AI agents (GCP, AWS, Azure), LLM fine‑tuning, and real‑time CV systems. I ship value fast—with clean abstractions and strong MLOps.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a href="mailto:rohitobrai11@gmail.com" className="rounded-xl bg-white text-zinc-950 px-5 py-2 text-sm font-semibold hover:opacity-90 transition">Email me</a>
        <button onClick={onContactClick} className="rounded-xl border border-zinc-700 px-5 py-2 text-sm text-white hover:border-zinc-500 transition">Let’s collaborate</button>
        <a href="/Rohit_kumar_CV.pdf" download className="text-sm text-zinc-300 hover:text-white underline decoration-dotted underline-offset-4">Download CV</a>
      </div>
      <div className="mt-6 flex items-center gap-4 text-zinc-400">
        <a href="https://github.com/hrx000" target="_blank" rel="noreferrer" className="hover:text-white transition" aria-label="GitHub"><Icon.Github className="h-5 w-5"/></a>
        <a href="https://www.linkedin.com/in/rohit-kumar-856581181/" target="_blank" rel="noreferrer" className="hover:text-white transition" aria-label="LinkedIn"><Icon.Linkedin className="h-5 w-5"/></a>
        <a href="https://medium.com/@rohitobrai11" target="_blank" rel="noreferrer" className="hover:text-white transition" aria-label="Medium"><Icon.Medium className="h-5 w-5"/></a>
        <a href="https://x.com/" target="_blank" rel="noreferrer" className="hover:text-white transition" aria-label="X / Twitter"><Icon.X className="h-5 w-5"/></a>
      </div>
    </div>

    <div className="md:col-span-5 mt-10 md:mt-0">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
        <p className="text-xs uppercase tracking-widest text-zinc-400">Quick Stats</p>
        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-white/5 p-4">
            <div className="text-2xl font-bold text-white">4+</div>
            <div className="text-[11px] text-zinc-400">Years in AI/ML</div>
          </div>
          <div className="rounded-xl bg-white/5 p-4">
            <div className="text-2xl font-bold text-white">3</div>
            <div className="text-[11px] text-zinc-400">Clouds shipped</div>
          </div>
          <div className="rounded-xl bg-white/5 p-4">
            <div className="text-2xl font-bold text-white">8+</div>
            <div className="text-[11px] text-zinc-400">CV/NLP Projects</div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {["LangGraph","HuggingFace","PyTorch","OpenCV","BigQuery","SageMaker","Azure ACA","Vector DBs"].map(s => <Chip key={s}>{s}</Chip>)}
        </div>
      </div>
    </div>
  </section>
);

// --- Experience data (from CV) ---
const EXPERIENCE = [
  {
    role: "AI/ML Engineer",
    org: "ParadigmIT",
    time: "Jul 2024 – Present",
    desc: "Built 'Agentic Alfred' using LangGraph; automated Sales & Finance workflows across GCP, SageMaker, Azure with fine-tuned LLMs (GPT‑4.0 mini, Qwen 2.5 3B).",
    link: "https://alfred-practus-demo-d8cjc6bschbmhsaa.centralus-01.azurewebsites.net/?"
  },
  {
    role: "Senior ML Engineer",
    org: "Zclap Inc",
    time: "Jan – Jun 2024",
    desc: "Serverless AWS builds, marketplace ops, and jewelry virtual try‑on delivered as SaaS on ECS/EKS.",
    link: "https://medium.com/@rohitobrai11"
  },
  {
    role: "Computer Vision Research Engineer",
    org: "Meta Brix Labs",
    time: "Mar – Dec 2023",
    desc: "3D realistic avatars with intelligent behavior for games; pipelines for NPCs and holography.",
    link: "https://youtu.be/ZqyW30GGZrM"
  },
  {
    role: "Data Science Intern",
    org: "Flair Minds Software Pvt. Ltd.",
    time: "Aug 2021 – Jan 2022",
    desc: "Churn risk analytics with statistical modeling and viz (Matplotlib, SPSS).",
    link: "https://medium.com/@rohitobrai11"
  }
];

// --- Projects ---
const PROJECTS = [
  {
    title: "Image Depth Completion (MTP)",
    meta: "PET Net + Diffusion | KITTI, NYUv2",
    href: "https://github.com/hrx000/Image-Depth-completion-MTP-",
    body: "Predicted missing depth values; improved downstream CV tasks via robust inpainting of depth maps."
  },
  {
    title: "Instance Segmentation in MRI (Mask R‑CNN)",
    meta: "ResNet‑101 | BRATS dataset",
    href: "https://github.com/hrx000/instance-segmentation-using-MASK-R-CNN",
    body: "Transfer learning pipeline: CNN → RPN → ROI → Mask head for tumor instance masks."
  },
  {
    title: "Tokenization Effects for Multilingual NLP",
    meta: "mBERT | 91.5% accuracy",
    href: "https://github.com/hrx000/Effect-of-Tokenization-on-downstream-tasks-with-multinigual-Bert",
    body: "Reduced fertility in non‑English corpora and boosted downstream tasks with tailored tokenization."
  },
  {
    title: "Benign vs Malignant Tumor CNN",
    meta: "Augmentations • L1/L2 • Dropout",
    href: "https://github.com/hrx000/Benign-or-Malignant-Tumor-detection-By-CNN",
    body: "Custom CNN with regularization delivered 93% accuracy for MRI classification."
  },
];

// --- Publications & Writing ---
const WRITING = [
  {
    title: "Automated Cashier Stores: Amazon Go Technology (IRJMETS)",
    href: "https://www.irjmets.com/uploadedfiles/paper/issue_6_june_2022/25558/final/fin_irjmets1654848364.pdf",
    meta: "Journal paper • Computer Vision, Sensors"
  },
  {
    title: "Machine Learning: A Deeper View (Kindle)",
    href: "https://www.amazon.in/Machine-Learning-Deeper-Rohit-Kumar-ebook/dp/B0BFGMRVS8/ref%3Dsr_1_1?crid=2N8ZD1CX3X2EH&keywords=machine%2Blearning%2Ba%2Bdeeper%2Bview&qid=1672858234&sprefix=%2Caps%2C236&sr=8-1",
    meta: "Book • Supervised & Unsupervised, Algorithms, Brain Models"
  },
];

// --- Skills ---
const SKILLS = [
  ["Languages", ["Python","C/C++ (basic)","SQL","MATLAB"]],
  ["Frameworks", ["PyTorch","Lightning","LangChain","LlamaIndex"]],
  ["CV & NLP", ["OpenCV","Mask R‑CNN","YOLO","mBERT"]],
  ["Data", ["NumPy","Pandas","Scikit‑learn","Seaborn","Matplotlib"]],
  ["Cloud", ["GCP (BigQuery)","AWS (SageMaker, ECS/EKS)","Azure (Container Apps)"]],
  ["Platforms", ["Cursor","Windsurf"]],
  ["Vectors & Agents", ["Vector DBs","Agentic (LangGraph)","MCP"]],
];

// --- Education ---
const EDUCATION = [
  { title: "M.Tech, Imaging & Informatics", org: "IIT Kharagpur", meta: "CGPA 8/10 • 2023" },
  { title: "B.Tech, ECE", org: "MJPRU, Bareilly", meta: "83.6% • 2021" },
  { title: "12th, RR SVMIC Dhampur", org: "UP Board", meta: "85.2% • 2017" },
  { title: "10th, SVM Puraini", org: "UP Board", meta: "85.83% • 2015" },
];

export default function Portfolio() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // subtle color cycling on body for a "cool transition"
    const el = document.documentElement;
    el.style.setProperty("--hue", "210");
    const id = setInterval(() => {
      const current = Number(getComputedStyle(el).getPropertyValue("--hue") || 210);
      const next = (current + 1) % 360;
      el.style.setProperty("--hue", String(next));
    }, 80);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200" style={{ backgroundImage: "radial-gradient(60vmax 60vmax at 10% -10%, hsl(var(--hue) 70% 12% / .3), transparent), radial-gradient(60vmax 60vmax at 90% 10%, hsl(calc(var(--hue)+120) 70% 12% / .25), transparent)" }}>
      <AnimatedBg />
      <Nav onContactClick={() => setDrawerOpen(true)} />
      <Hero onContactClick={() => setDrawerOpen(true)} />

      <Section id="experience" title="Experience" subtitle="Impactful work across startups and enterprise—shipping to production across clouds.">
        <div className="grid md:grid-cols-2 gap-4">
          {EXPERIENCE.map((e) => (
            <Card key={e.title + e.org} title={`${e.role} · ${e.org}`} meta={e.time} href={e.link}>
              <p>{e.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Projects" subtitle="Selected work in Computer Vision, NLP, and Agentic systems.">
        <div className="grid md:grid-cols-2 gap-4">
          {PROJECTS.map((p) => (
            <Card key={p.title} title={p.title} meta={p.meta} href={p.href}>
              <p>{p.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="publications" title="Publications & Writing" subtitle="Papers and long‑form writing.">
        <div className="grid md:grid-cols-2 gap-4">
          {WRITING.map((w) => (
            <Card key={w.title} title={w.title} meta={w.meta} href={w.href} />
          ))}
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <div className="grid md:grid-cols-3 gap-4">
          {SKILLS.map(([cat, items]) => (
            <div key={cat} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
              <h4 className="text-white font-semibold">{cat}</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {items.map((s) => <Chip key={s}>{s}</Chip>)}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="education" title="Education">
        <div className="grid md:grid-cols-2 gap-4">
          {EDUCATION.map((ed) => (
            <div key={ed.title} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
              <h3 className="text-white font-semibold">{ed.title}</h3>
              <p className="text-sm text-zinc-400">{ed.org}</p>
              <p className="text-xs text-zinc-500 mt-1">{ed.meta}</p>
            </div>
          ))}
        </div>
      </Section>

      <footer className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
          <div>
            <p className="text-white font-semibold">Let’s build something useful.</p>
            <p className="text-zinc-400 text-sm mt-1">Available for consulting and full-time roles.</p>
          </div>
          <div className="flex items-center gap-4 text-zinc-400">
            <a href="mailto:rohitobrai11@gmail.com" className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20 transition"><Icon.Mail className="h-4 w-4"/>Email</a>
            <a href="tel:+918218705138" className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-4 py-2 text-sm text-white hover:border-zinc-500 transition"><Icon.Phone className="h-4 w-4"/>Call</a>
          </div>
        </div>
        <p className="mt-6 text-xs text-zinc-500">© {new Date().getFullYear()} Rohit Kumar • Built with React + Tailwind • Dark theme</p>
      </footer>

      {/* Contact Drawer */}
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="Get in touch">
        {!submitted ? (
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
            <div>
              <label className="block text-sm text-zinc-300">Name</label>
              <input required className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm text-zinc-300">Email</label>
              <input type="email" required className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="you@company.com" />
            </div>
            <div>
              <label className="block text-sm text-zinc-300">Message</label>
              <textarea rows={4} required className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Tell me about your project..." />
            </div>
            <button type="submit" className="w-full rounded-xl bg-white text-zinc-950 px-5 py-2 text-sm font-semibold hover:opacity-90 transition">Send</button>
            <p className="text-xs text-zinc-500">This demo form shows a success message on submit. Wire it to your backend/email provider to go live.</p>
          </form>
        ) : (
          <div className="text-center">
            <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">✓</div>
            <p className="text-white font-semibold">Thanks! I’ll get back to you soon.</p>
            <button onClick={() => setSubmitted(false)} className="mt-4 rounded-xl border border-zinc-700 px-4 py-2 text-sm text-white hover:border-zinc-500 transition">Send another</button>
          </div>
        )}

        <div className="mt-6 border-t border-zinc-800 pt-4 text-sm text-zinc-400">
          Or reach out directly: <a className="underline decoration-dotted hover:text-white" href="mailto:rohitobrai11@gmail.com">rohitobrai11@gmail.com</a>
        </div>
      </Drawer>
    </div>
  );
}
