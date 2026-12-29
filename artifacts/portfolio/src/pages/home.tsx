import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Download, Check, ArrowDown, CircleCheck } from "lucide-react";
import { useSubmitContact } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { HireDialog } from "@/components/hire-dialog";

const B = import.meta.env.BASE_URL;
const MAP = `${B}projects/pool-hall-site-map/index.html`;

type Project = { n: string; name: string; kind: string; desc: string; href: string; img: string; internal?: boolean; featured?: boolean };
const projects: Project[] = [
  { n: "01", name: "Ospri", kind: "Web App", desc: "Airport Rides Simplified", href: "https://ospriapp.com/", img: "ospri.png", featured: true },
  { n: "02", name: "AI Site Selection Studio", kind: "Interactive Demo", desc: "Describe any site-selection objective in plain English to generate an interactive demographic, competitor, and corridor map. Includes a live St. Augustine pool hall example.", href: "/projects/pool-hall-site-map", img: "pool-hall-site-map.png", internal: true, featured: true },
  { n: "03", name: "PagePlayer", kind: "Web App", desc: "Listen To The Web", href: "https://page-player.replit.app/", img: "pageplayer.png" },
  { n: "04", name: "PolicyNuts", kind: "Web App", desc: "Crowdfunding Democracy", href: "https://policynuts.com/", img: "policynuts.png" },
  { n: "05", name: "WebRingo", kind: "Web App", desc: "A new webring model for rediscovering the open web.", href: "https://webringo.io/", img: "webringo.png" },
  { n: "06", name: "IP Color Mapper", kind: "Web App", desc: "Visualize IP addresses as colors and musical tones", href: "https://ip-color-mapper.replit.app/", img: "ip-color-mapper.png" },
  { n: "07", name: "BookLens", kind: "Web App", desc: "Turn your bookshelf into a digital library with AI", href: "https://book-shelf-scan--demo.replit.app/", img: "bookshelf-scan.png" },
  { n: "08", name: "CalcuttaButter", kind: "Web App", desc: "Real-time Calcutta auction platform for sports tournaments, live bidding, and automatic payouts.", href: "https://calcuttabutter.com/", img: "calcuttabutter.png" },
  { n: "09", name: "UXFeedback", kind: "Web App", desc: "Real users, real feedback before you ship. Collect bug reports, suggestions, and screen reactions for your app.", href: "https://uxfeedbackapp.com/", img: "ux-feedback-app.png" },
];

type Prototype = { n: string; name: string; kind: string; desc: string };
const prototypes: Prototype[] = [
  { n: "P01", name: "BetterBudgets", kind: "FinTech", desc: "Gamified personal budgeting app with Plaid bank sync and algorithms that detect wasteful spending, subscription creep, and hidden fees." },
  { n: "P02", name: "Chip & Chair", kind: "Sports Tech", desc: "Mobile-first web app for running Chips-format pool tournaments with live table queues, automatic pairings, and director controls." },
  { n: "P03", name: "Plain-Language Genome Explorer", kind: "AI / Science", desc: "Interactive explorer that translates complex genomic data and variant findings into clear, plain-English explanations." },
  { n: "P04", name: "Duplicate Rack Mapper", kind: "Billiards Tool", desc: "Visual mapping tool for comparing rack patterns, break layouts, and duplicate table setups." },
  { n: "P05", name: "SmoothTide AI", kind: "AI Workflow", desc: "AI-assisted workflow and planning prototype designed to turn complex operational decisions into clear next steps." },
];

const log = ["Checkout is 9 steps. Why?", "Too many modals. Again.", "Nobody reads this wall of text.", "Where do users go after step 2?", "This form asks way too much."];

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0.99, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.05 }} transition={{ duration: 0.45, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}

const eyebrow = "font-mono text-[11px] uppercase tracking-[0.2em] text-[#B94300]";
const btn = "inline-flex items-center justify-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 rounded-[3px] transition-colors";
const wrap = "max-w-[1140px] mx-auto px-5 md:px-8";
const card = "bg-white rounded-lg shadow-[0_8px_30px_rgba(20,20,20,0.07)]";

function Nav({ onHire }: { onHire: () => void }) {
  return (
    <nav className="sticky top-0 z-50 bg-[#F2EFE9]/95 backdrop-blur border-b border-[#141414]/10">
      <div className={`${wrap} h-16 flex items-center justify-between gap-3`}>
        <a href="#top" className="flex items-center gap-2 font-head font-extrabold" data-testid="link-home">
          <span className="text-[#F25C05] text-xl">JD</span>
          <span className="hidden sm:inline">josephdwyer.me</span>
        </a>
        <div className="hidden md:flex gap-8 font-mono text-xs uppercase tracking-[0.14em] text-[#55524C]">
          {["About", "Projects", "Writing", "Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} data-testid={`link-nav-${l.toLowerCase()}`} className="hover:text-[#F25C05] transition-colors">{l}</a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onHire} data-testid="button-hire" className="font-mono text-xs font-semibold uppercase tracking-[0.14em] px-3 py-2 hover:text-[#F25C05]">Hire Me</button>
          <a href={`${B}resume.pdf`} target="_blank" rel="noreferrer" data-testid="link-cv" className={`${btn} bg-[#141414] text-white !px-4 !py-2.5 hover:bg-[#F25C05]`}>Download CV</a>
        </div>
      </div>
    </nav>
  );
}

function Hero({ onHire }: { onHire: () => void }) {
  return (
    <header id="top" className="relative">
      <div className={`${wrap} pt-10 md:pt-12 grid md:grid-cols-12 gap-6 items-end`}>
        <div className="md:col-span-8 pb-16 md:pb-20">
          <div className="inline-flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] md:text-[11px] tracking-[0.18em] text-[#55524C] border border-[#141414]/15 bg-[#FBFAF8] rounded-2xl md:rounded-full px-4 py-2">
            {["PRODUCT DEVELOPMENT", "UX STRATEGY", "V1 PROTOTYPES", "FULL-STACK WEB"].map((t, i) => (
              <span key={t}>{i > 0 && <span className="text-[#F25C05] mr-3">•</span>}{t}</span>
            ))}
          </div>
          <p className="font-mono text-xs tracking-[0.2em] text-[#55524C] mt-12">JOSEPH DWYER</p>
          <h1 className="font-display leading-[0.9] mt-4 text-[clamp(2.8rem,7vw,6rem)]">
            Product<br />Developer<span className="text-[#F25C05]">.</span>
          </h1>
          <p className="mt-8 max-w-lg text-lg md:text-xl leading-relaxed text-[#55524C]">
            Not about adding more. <strong className="text-[#141414]">About removing friction</strong>, turning complex ideas into digital products people actually enjoy using.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" data-testid="button-view-projects" className={`${btn} bg-[#141414] text-white hover:bg-[#F25C05]`}>View Projects <ArrowRight className="w-4 h-4" /></a>
            <button type="button" onClick={onHire} data-testid="button-work-together" className={`${btn} bg-[#FBFAF8] border border-[#141414]/25 hover:border-[#141414]`}>Work Together</button>
          </div>
        </div>
        <div className="md:col-span-4 self-end">
          <img src={`${B}images/joseph-cutout.webp`} alt="Joseph Dwyer" className="block w-full max-w-sm mx-auto object-contain grayscale" data-testid="img-portrait" />
        </div>
      </div>
      <a href="#about" aria-label="Scroll down to About" data-testid="link-scroll-down" className="absolute left-1/2 bottom-0 z-10 -translate-x-1/2 translate-y-1/2 w-[92px] h-[92px] rounded-full bg-[#141414] border-4 border-[#F2EFE9] grid place-items-center">
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 w-full h-full animate-[spin_14s_linear_infinite] motion-reduce:animate-none">
          <path id="ring" d="M50 14a36 36 0 1 1-.1 0" fill="none" />
          <text className="font-mono fill-white/70" fontSize="9" letterSpacing="2"><textPath href="#ring" textLength="222">SCROLL DOWN • SCROLL DOWN •</textPath></text>
        </svg>
        <span className="w-10 h-10 rounded-full bg-[#F25C05] text-white grid place-items-center"><ArrowDown className="w-4 h-4" /></span>
      </a>
    </header>
  );
}

function About({ onHire }: { onHire: () => void }) {
  const stats = [["20+", "Years in Tech Leadership"], ["20+", "V1 Client Prototypes Built"], ["9", "Live Web Products Shipped"]];
  return (
    <section id="about" className="relative overflow-hidden bg-[#141414] text-[#F2EFE9] py-24 md:py-28">
      <div aria-hidden="true" className="absolute right-0 top-0 w-64 h-72 hidden md:block opacity-[0.06]" style={{ backgroundImage: "conic-gradient(#fff 25%, transparent 0 50%, #fff 0 75%, transparent 0)", backgroundSize: "64px 64px" }} />
      <div className={`${wrap} relative grid lg:grid-cols-12 gap-14 items-start`}>
        <Reveal className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">Hello</p>
          <h2 className="font-head font-black uppercase text-4xl md:text-5xl mt-3">I'm Joe Dwyer<span className="text-[#F25C05]">.</span></h2>
          <p className="mt-8 text-lg text-white/70 max-w-xl leading-relaxed">A Product Developer with 20+ years leading technology-driven teams. I partner with founders and product organizations to turn complex ideas into V1 prototypes, sharp UX, and shipped web apps.</p>
          <ul className="mt-8 max-w-md">
            {stats.map(([n, l], i) => (
              <li key={l} className="flex items-center gap-4 py-4 border-b border-white/10">
                <CircleCheck className="w-5 h-5 text-[#F25C05] shrink-0" />
                <span className="font-head font-extrabold text-2xl w-14" data-testid={`text-stat-${i}`}>{n}</span>
                <span className="text-sm text-white/70">{l}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <button type="button" onClick={onHire} data-testid="button-about-work" className={`${btn} bg-[#F25C05] text-white hover:bg-white hover:text-[#141414]`}>Work Together <ArrowRight className="w-4 h-4" /></button>
            <a href="#projects" data-testid="link-about-projects" className={`${btn} border border-white/20 hover:border-white`}>See Featured Work</a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="bg-[#1D1D1D] border border-white/10 rounded-lg p-7 md:p-8">
            <div className="flex justify-between gap-3 pb-5 border-b border-white/10 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-[#F25C05] font-semibold">What I Look For</span><span className="text-white/45">UX Margin Log</span>
            </div>
            <ol className="mt-2">
              {log.map((t, i) => (
                <li key={t} className="flex gap-4 py-3.5 items-baseline border-b border-white/15">
                  <span className="font-mono text-xs text-[#F25C05]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[15px]">{t}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex justify-between items-center font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">
              Good UX changes everything.<span className="w-2 h-2 rounded-full bg-[#F25C05]" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const Pill = ({ children }: { children: ReactNode }) => (
  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B94300] bg-[#F25C05]/10 rounded-full px-3 py-1">{children}</span>
);

function Card({ p, wide }: { p: Project; wide?: boolean }) {
  const inner = (
    <>
      <div className={`bg-[#FBFAF8] border-[#141414]/10 p-4 flex items-center justify-center ${wide ? "aspect-[16/10] md:aspect-auto md:min-h-[340px] md:w-[60%] border-b md:border-b-0 md:border-r" : "border-b"} relative ${wide ? "" : "aspect-[16/10] shrink-0"}`}>
        <img src={`${B}images/${p.img}`} alt={p.name} className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] object-contain" />
      </div>
      <div className={`p-6 flex-1 flex flex-col ${wide ? "md:p-9 md:justify-center" : ""}`}>
        <div className="flex justify-between items-center gap-3">
          <Pill>{p.kind}</Pill>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#55524C]">{p.n}{p.featured && " / Featured"}</span>
        </div>
        <h3 className={`font-head font-extrabold mt-4 ${wide ? "text-3xl" : "text-xl"}`}>{p.name}</h3>
        <p className={`mt-2 text-[#55524C] leading-relaxed ${wide ? "" : "flex-1"}`}>{p.desc}</p>
        <div className="mt-6">
          <span className={`font-mono text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-1.5 group-hover:text-[#F25C05] ${wide ? "bg-[#141414] text-white group-hover:text-white group-hover:bg-[#F25C05] px-5 py-3 rounded-[3px]" : ""}`}>
            {p.internal ? "Try interactive demo" : "Visit project"} <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </>
  );
  const cls = `group flex flex-col h-full overflow-hidden hover:-translate-y-1 transition-transform duration-300 ${card} ${wide ? "md:flex-row" : ""}`;
  return p.internal ? (
    <div className="relative h-full">
      <Link href={p.href} className={cls} data-testid={`card-project-${p.n}`}>{inner}</Link>
      <a href={MAP} target="_blank" rel="noreferrer" data-testid="link-map-fullscreen" className="absolute right-5 bottom-5 font-mono text-[11px] uppercase tracking-widest text-[#55524C] hover:text-[#F25C05] underline underline-offset-4">Open fullscreen</a>
    </div>
  ) : (
    <a href={p.href} target="_blank" rel="noreferrer" className={cls} data-testid={`card-project-${p.n}`}>{inner}</a>
  );
}

const SectionHead = ({ eye, title, text }: { eye: string; title: string; text: string }) => (
  <Reveal className="text-center mb-12">
    <p className={eyebrow}>{eye}</p>
    <h2 className="font-head font-black uppercase text-3xl md:text-4xl mt-3">{title}</h2>
    <p className="mt-4 text-[#55524C]">{text}</p>
  </Reveal>
);

function Projects() {
  return (
    <section id="projects" className="py-24 md:py-28">
      <div className={wrap}>
        <SectionHead eye="Selected Work" title="Featured Projects" text="09 products. Prototyped, shipped, and live on the open web." />
        <div className="space-y-6">
          {projects.slice(0, 2).map((p) => <Reveal key={p.n}><Card p={p} wide /></Reveal>)}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6 mt-6">
          {projects.slice(2).map((p, i) => <Reveal key={p.n} delay={(i % 3) * 0.06} className={i === 6 ? "lg:col-span-6" : "lg:col-span-2"}><Card p={p} wide={i === 6} /></Reveal>)}
        </div>

        <div className="mt-24">
          <SectionHead eye="Lab & Experiments" title="V1 Prototypes" text="05 working prototypes built on Replit. Live demos available on request." />
          <div className="flex flex-wrap justify-center gap-6">
            {prototypes.map((proto) => (
              <Reveal key={proto.n} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                <div data-testid={`card-prototype-${proto.n}`} className={`h-full flex flex-col p-6 ${card}`}>
                  <div className="flex justify-between items-center gap-3">
                    <Pill>{proto.kind}</Pill>
                    <span className="font-mono text-[11px] tracking-[0.16em] text-[#55524C]">{proto.n}</span>
                  </div>
                  <h3 className="font-head font-extrabold text-xl mt-4 leading-tight">{proto.name}</h3>
                  <p className="mt-2 text-[15px] text-[#55524C] leading-relaxed flex-1">{proto.desc}</p>
                  <div className="mt-5 pt-4 border-t border-[#141414]/10 flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-widest">
                    <span className="text-[#55524C]">V1 Prototype</span>
                    <a href="#contact" data-testid={`link-demo-${proto.n}`} className="font-semibold hover:text-[#F25C05] flex items-center gap-1">Request demo <ArrowRight className="w-3.5 h-3.5" /></a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Writing() {
  return (
    <section id="writing" className="bg-[#141414] text-[#F2EFE9] py-24">
      <div className={`${wrap} grid lg:grid-cols-12 gap-10 items-center`}>
        <Reveal className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F25C05]">Writing · The Newsletter</p>
          <h2 className="font-head font-black uppercase text-3xl md:text-4xl mt-4 leading-tight">Essays on product & alignment</h2>
          <p className="mt-4 text-white/70 leading-relaxed">Occasional essays on why teams stall, why forms fail, and how to build software people enjoy using.</p>
          <Link href="/newsletter" data-testid="link-newsletter" className="inline-flex mt-6 items-center gap-2 font-mono text-xs uppercase tracking-widest hover:text-[#F25C05]">Browse all issues & subscribe <ArrowRight className="w-4 h-4" /></Link>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <Link href="/newsletter/radical-misalignment" data-testid="link-issue-001" className="group block bg-[#1D1D1D] border border-white/10 hover:border-[#F25C05] rounded-lg p-7 md:p-8 transition-colors">
            <div className="flex justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="text-[#F25C05]">Issue 001 · Featured essay</span><span className="text-white/45">By Joseph Dwyer</span>
            </div>
            <h3 className="font-head font-extrabold text-2xl md:text-3xl mt-4">Radical Misalignment</h3>
            <p className="mt-3 text-white/70 leading-relaxed">Everyone in your coalition is quietly pointed somewhere else. The question isn't how to make them all agree. It's how to build something that moves anyway.</p>
            <span className="inline-flex mt-6 items-center gap-2 font-mono text-xs uppercase tracking-widest group-hover:text-[#F25C05]">Read essay <ArrowRight className="w-4 h-4" /></span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Contact({ onHire }: { onHire: () => void }) {
  const { toast } = useToast();
  const submitContact = useSubmitContact();
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (f.name.trim().length < 2) x.name = "Tell me your name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) x.email = "That email doesn't look right.";
    if (f.message.trim().length < 10) x.message = "A little more detail, please (10+ characters).";
    setErr(x);
    if (Object.keys(x).length) return;
    const firstName = f.name.trim().split(" ")[0];
    submitContact.mutate(
      { data: { name: f.name.trim(), email: f.email.trim(), message: f.message.trim() } },
      {
        onSuccess: () => {
          setSent(true);
          toast({ title: "Message received", description: `Thanks, ${firstName}. I'll reply within two business days.` });
          setF({ name: "", email: "", message: "" });
        },
        onError: () => {
          setErr({ form: "Could not send your message right now. Please try again." });
          toast({ title: "Something went wrong", description: "Please try sending your message again.", variant: "destructive" });
        },
      },
    );
  };
  const field = "w-full bg-[#F2EFE9]/60 border border-[#141414]/15 rounded-[3px] px-3 py-3 text-sm outline-none focus:border-[#F25C05]";
  const label = "font-mono text-[11px] uppercase tracking-[0.2em] text-[#55524C]";
  const socials = [
    ["LinkedIn", "https://www.linkedin.com/in/josephmdwyer/"],
    ["GitHub", "https://github.com/dznodes"],
    ["Resume PDF", `${B}resume.pdf`],
  ];
  return (
    <section id="contact" className="py-24 md:py-28">
      <div className={`${wrap} grid lg:grid-cols-12 gap-12 items-start`}>
        <Reveal className="lg:col-span-5">
          <p className={eyebrow}>Contact</p>
          <h2 className="font-head font-black uppercase text-4xl md:text-5xl mt-4 leading-[1.02]">Let's build something clear<span className="text-[#F25C05]">.</span></h2>
          <p className="mt-6 text-[#55524C] leading-relaxed">Have a product that needs sharper UX, a V1 prototype to get off the ground, or a messy workflow to untangle? Send a note or request a 30-minute intro call.</p>
          <button type="button" onClick={onHire} data-testid="button-view-rates" className={`${eyebrow} mt-6 inline-flex items-center gap-2 text-left font-semibold hover:text-[#141414]`}>View services, rates & availability <ArrowRight className="w-4 h-4 shrink-0" /></button>
          <div className="mt-8 pt-6 border-t border-[#141414]/15">
            <p className={label}>Connect</p>
            <div className="mt-4 flex flex-wrap gap-6">
              {socials.map(([l, h]) => (
                <a key={l} href={h} target="_blank" rel="noreferrer" data-testid={`link-social-${l.split(" ")[0].toLowerCase()}`} className="inline-flex items-center gap-1 text-sm font-semibold hover:text-[#F25C05]">{l}<ArrowUpRight className="w-4 h-4" /></a>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className={`${card} p-6 md:p-8`}>
            {sent ? (
              <div className="py-12 text-center" data-testid="status-sent">
                <Check className="mx-auto text-[#F25C05]" />
                <h3 className="font-head font-extrabold text-2xl mt-4">Message sent.</h3>
                <p className="text-[#55524C] mt-2">Expect a reply within two business days.</p>
                <button onClick={() => setSent(false)} data-testid="button-send-another" className="mt-6 font-mono text-xs uppercase tracking-widest underline underline-offset-4 hover:text-[#F25C05]">Send another</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  {(["name", "email"] as const).map((k) => (
                    <label key={k} className="block">
                      <span className={label}>{k}</span>
                      <input type={k === "email" ? "email" : "text"} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className={`${field} mt-2`} placeholder={k === "name" ? "Your name" : "you@company.com"} data-testid={`input-${k}`} />
                      {err[k] && <span className="block font-mono text-xs text-[#B94300] mt-2">{err[k]}</span>}
                    </label>
                  ))}
                </div>
                <label className="block">
                  <span className={label}>Message</span>
                  <textarea rows={4} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} className={`${field} mt-2 resize-none`} placeholder="What are we building?" data-testid="input-message" />
                  {err.message && <span className="block font-mono text-xs text-[#B94300] mt-2">{err.message}</span>}
                </label>
                {err.form && <p className="font-mono text-xs text-[#B94300]">{err.form}</p>}
                <button type="submit" disabled={submitContact.isPending} data-testid="button-submit" className={`${btn} bg-[#141414] text-white hover:bg-[#F25C05] disabled:opacity-60`}>{submitContact.isPending ? "Sending..." : "Send Message"} <ArrowRight className="w-4 h-4" /></button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const links = [["About", "#about"], ["Projects", "#projects"], ["Writing", "#writing"], ["LinkedIn", "https://www.linkedin.com/in/josephmdwyer/"], ["GitHub", "https://github.com/dznodes"]];
  return (
    <footer className="bg-[#141414] text-white/55 font-mono text-[11px] uppercase tracking-widest py-8">
      <div className={`${wrap} flex flex-col md:flex-row justify-between gap-4`}>
        <span>© 2026 Joseph Dwyer · josephdwyer.me</span>
        <div className="flex flex-wrap gap-6">
          {links.map(([l, h]) => <a key={l} href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="hover:text-white">{l}</a>)}
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  const [hireOpen, setHireOpen] = useState(false);
  const openHire = () => setHireOpen(true);
  return (
    <div className="min-h-[100dvh] bg-[#F2EFE9] text-[#141414]">
      <Nav onHire={openHire} /><Hero onHire={openHire} /><About onHire={openHire} /><Projects /><Writing /><Contact onHire={openHire} /><Footer />
      <HireDialog open={hireOpen} onOpenChange={setHireOpen} />
    </div>
  );
}
