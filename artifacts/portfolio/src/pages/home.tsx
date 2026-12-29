import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Download, Linkedin, Github, FileText, Check } from "lucide-react";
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

const Label = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <div className={`font-mono text-[11px] uppercase tracking-[0.2em] flex items-center gap-3 ${dark ? "text-white/50" : "text-[#141414]/55"}`}>
    <span className="w-6 h-px bg-[#F25C05]" />{children}
  </div>
);

function Nav({ onHire }: { onHire: () => void }) {
  return (
    <nav className="sticky top-0 z-50 bg-[#F2EFE9]/90 backdrop-blur border-b border-[#141414]/15">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3" data-testid="link-home">
          <span className="font-display bg-[#141414] text-[#F2EFE9] w-9 h-9 grid place-items-center rounded-[3px] text-sm">JD</span>
          <span className="font-mono text-sm">josephdwyer<span className="text-[#F25C05]">.me</span></span>
        </a>
        <div className="hidden md:flex gap-8 font-mono text-xs uppercase tracking-widest">
          {["About", "Projects", "Writing", "Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} data-testid={`link-nav-${l.toLowerCase()}`} className="hover:text-[#F25C05] transition-colors">{l}</a>
          ))}
        </div>
        <div className="flex gap-2">
          <a href={`${B}resume.pdf`} target="_blank" rel="noreferrer" data-testid="link-cv" className="hidden sm:flex items-center gap-2 font-mono text-xs uppercase tracking-widest border border-[#141414] px-3 py-2 rounded-[3px] hover:bg-[#141414] hover:text-[#F2EFE9] transition-colors"><Download className="w-3.5 h-3.5" />Download CV</a>
          <button type="button" onClick={onHire} data-testid="button-hire" className="font-mono text-xs uppercase tracking-widest bg-[#F25C05] text-[#FBFAF8] px-4 py-2 rounded-[3px] hover:bg-[#141414] transition-colors">Hire Me</button>
        </div>
      </div>
    </nav>
  );
}

function Hero({ onHire }: { onHire: () => void }) {
  return (
    <header id="top" className="relative overflow-hidden border-b border-[#141414]/15">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 pt-12 md:pt-16 grid md:grid-cols-12 gap-6 items-end">
        <div className="md:col-span-8 pb-14 md:pb-20">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="inline-block font-mono text-[10px] md:text-[11px] tracking-[0.18em] border border-[#141414]/30 bg-[#FBFAF8] rounded-[3px] px-3 py-1.5">
            PRODUCT DEVELOPMENT • UX STRATEGY • V1 PROTOTYPES • FULL-STACK WEB
          </motion.div>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="font-mono text-sm tracking-widest mt-10">JOSEPH DWYER</motion.p>
          <h1 className="font-display leading-[0.88] mt-4 text-[clamp(2.8rem,6.6vw,6.1rem)]">
            {["Product", "Developer"].map((w, i) => (
              <span key={w} className="block">
                <motion.span className="block" initial={{ opacity: 0.9, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08, duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}>
                  {w}{i === 1 && <span className="text-[#F25C05]">.</span>}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0.95, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#141414]/80">
              Not about adding more. About removing friction, turning complex ideas into digital products people actually enjoy using.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" data-testid="button-view-projects" className="group flex items-center gap-2 bg-[#141414] text-[#F2EFE9] font-mono text-xs uppercase tracking-widest px-6 py-4 rounded-[3px] hover:bg-[#F25C05] transition-colors">View Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></a>
              <button type="button" onClick={onHire} data-testid="button-work-together" className="font-mono text-xs uppercase tracking-widest px-6 py-4 rounded-[3px] border border-[#141414] hover:bg-[#FBFAF8] transition-colors">Work Together</button>
            </div>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.9 }} className="md:col-span-4 relative self-end">
          <div className="absolute inset-x-6 bottom-0 top-16 bg-[#F25C05] rounded-t-[3px]" />
          <img src={`${B}images/joseph-cutout.webp`} alt="Joseph Dwyer" className="relative w-full max-w-sm mx-auto object-contain" data-testid="img-portrait" />
        </motion.div>
      </div>
    </header>
  );
}

function About() {
  const stats = [["20+", "Years in Tech Leadership"], ["20+", "V1 Client Prototypes Built"], ["9", "Live Web Products Shipped"]];
  return (
    <section id="about" className="bg-[#141414] text-[#F2EFE9] py-24 md:py-32">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-7">
          <Reveal><Label dark>About</Label></Reveal>
          <Reveal delay={0.1}><h2 className="font-display text-5xl md:text-7xl mt-6 leading-[0.92]">I'm Joe<br />Dwyer<span className="text-[#F25C05]">.</span></h2></Reveal>
          <Reveal delay={0.2}><p className="mt-8 text-lg text-white/70 max-w-xl leading-relaxed">A Product Developer with 20+ years leading technology-driven teams. I partner with founders and product organizations to turn complex ideas into V1 prototypes, sharp UX, and shipped web apps.</p></Reveal>
          <div className="mt-14 grid grid-cols-3 border-t border-white/15">
            {stats.map(([n, l], i) => (
              <Reveal key={l} delay={0.1 * i} className={`pt-6 pr-4 ${i ? "pl-4 border-l border-white/15" : ""}`}>
                <div className="font-display text-4xl md:text-6xl" data-testid={`text-stat-${i}`}>{n}</div>
                <div className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-white/50 mt-3">{l}</div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.2} className="lg:col-span-5">
          <div className="bg-[#FBFAF8] text-[#141414] rounded-[3px] p-7 md:p-9 relative" style={{ backgroundImage: "repeating-linear-gradient(transparent 0 35px, rgba(20,20,20,.08) 35px 36px)" }}>
            <div className="absolute left-12 top-0 bottom-0 w-px bg-[#F25C05]/50" />
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#141414]/55">What I Look For</div>
            <div className="font-display text-2xl mt-1">UX Margin Log</div>
            <ol className="mt-6">
              {log.map((t, i) => (
                <li key={t} className="flex gap-6 py-[7px] items-baseline">
                  <span className="font-mono text-xs text-[#F25C05] w-6">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[15px]">{t}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 pl-12 font-display text-lg">Good UX changes everything<span className="text-[#F25C05]">.</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Card({ p, big }: { p: Project; big?: boolean }) {
  const inner = (
    <>
      <div className={`overflow-hidden border-b border-[#141414]/15 bg-[#EAE5DC] p-3 md:p-4 flex items-center justify-center ${big ? "aspect-[16/9]" : "aspect-[2/1]"}`}>
        <img src={`${B}images/${p.img}`} alt={p.name} className="w-full h-full object-contain rounded-[2px] shadow-xs group-hover:scale-[1.02] transition-transform duration-700" />
      </div>
      <div className="p-5 md:p-6 flex-1 flex flex-col">
        <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#141414]/55">
          <span>{p.n}{p.featured && <span className="text-[#F25C05]"> / Featured</span>}</span><span>{p.kind}</span>
        </div>
        <h3 className={`font-display mt-3 ${big ? "text-3xl md:text-4xl" : "text-2xl"}`}>{p.name}</h3>
        <p className="mt-2 text-[#141414]/70 leading-relaxed flex-1">{p.desc}</p>
        <div className="mt-5 flex items-center justify-between gap-3 flex-wrap">
          <span className="font-mono text-xs uppercase tracking-widest flex items-center gap-1.5 group-hover:text-[#F25C05] transition-colors">
            {p.internal ? "Try interactive demo" : "Visit project"} <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </>
  );
  const cls = "group flex flex-col h-full bg-[#FBFAF8] border border-[#141414]/15 rounded-[3px] overflow-hidden hover:border-[#141414] hover:-translate-y-1 transition-all duration-300";
  return p.internal ? (
    <div className="relative h-full">
      <Link href={p.href} className={cls} data-testid={`card-project-${p.n}`}>{inner}</Link>
      <a href={MAP} target="_blank" rel="noreferrer" data-testid="link-map-fullscreen" className="absolute right-5 bottom-5 md:right-6 md:bottom-6 font-mono text-[11px] uppercase tracking-widest text-[#141414]/55 hover:text-[#F25C05] underline underline-offset-4">Open fullscreen</a>
    </div>
  ) : (
    <a href={p.href} target="_blank" rel="noreferrer" className={cls} data-testid={`card-project-${p.n}`}>{inner}</a>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal><Label>Selected Work</Label><h2 className="font-display text-5xl md:text-7xl mt-5 leading-[0.92]">Featured<br />Projects<span className="text-[#F25C05]">.</span></h2></Reveal>
          <Reveal delay={0.1}><p className="font-mono text-xs uppercase tracking-widest text-[#141414]/55 max-w-xs">09 products. Prototyped, shipped, and live on the open web.</p></Reveal>
        </div>
        <div className="grid md:grid-cols-2 gap-5 mb-5">
          {projects.slice(0, 2).map((p, i) => <Reveal key={p.n} delay={i * 0.1}><Card p={p} big /></Reveal>)}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-5">
          {projects.slice(2).map((p, i) => <Reveal key={p.n} delay={i * 0.06} className="lg:col-span-2"><Card p={p} /></Reveal>)}
        </div>

        <div className="mt-20 pt-14 border-t border-[#141414]/15">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <Reveal>
              <Label>Lab & Experiments</Label>
              <h3 className="font-display text-3xl md:text-5xl mt-4 leading-[0.95]">
                V1 Prototypes<span className="text-[#F25C05]">.</span>
              </h3>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="font-mono text-xs uppercase tracking-widest text-[#141414]/55 max-w-xs">
                05 working prototypes built on Replit. Live demos available on request.
              </p>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {prototypes.map((proto, i) => (
              <Reveal key={proto.n} delay={i * 0.05}>
                <div
                  data-testid={`card-prototype-${proto.n}`}
                  className="h-full flex flex-col bg-[#FBFAF8] border border-[#141414]/15 rounded-[3px] p-5 md:p-6 hover:border-[#141414] transition-colors"
                >
                  <div className="flex justify-between items-center font-mono text-[11px] uppercase tracking-[0.18em] text-[#141414]/55">
                    <span>{proto.n}</span>
                    <span>{proto.kind}</span>
                  </div>
                  <h4 className="font-display text-2xl mt-3 leading-tight">{proto.name}</h4>
                  <p className="mt-2.5 text-sm md:text-[15px] text-[#141414]/70 leading-relaxed flex-1">
                    {proto.desc}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#141414]/10 flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#141414]/55 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#F25C05]" />
                      V1 Prototype
                    </span>
                    <a
                      href="#contact"
                      data-testid={`link-demo-${proto.n}`}
                      className="font-mono text-[11px] uppercase tracking-widest hover:text-[#F25C05] transition-colors flex items-center gap-1"
                    >
                      Request demo <ArrowRight className="w-3.5 h-3.5" />
                    </a>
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
    <section id="writing" className="border-y border-[#141414]/15 bg-[#FBFAF8] py-24 md:py-32">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8">
        <Reveal><Label>Writing</Label></Reveal>
        <Reveal delay={0.1}><div className="mt-6 border-y-4 border-double border-[#141414] py-4 text-center font-display text-4xl md:text-7xl">The Newsletter</div></Reveal>
        <Reveal delay={0.2}>
          <Link href="/newsletter/radical-misalignment" data-testid="link-issue-001" className="group grid md:grid-cols-12 gap-6 mt-12 py-8 border-b border-[#141414]/15">
            <div className="md:col-span-3 font-mono text-xs uppercase tracking-widest text-[#F25C05]">Issue 001</div>
            <div className="md:col-span-8">
              <h3 className="font-display text-3xl md:text-5xl group-hover:text-[#F25C05] transition-colors">Radical Misalignment</h3>
              <p className="mt-4 text-lg text-[#141414]/70 max-w-2xl leading-relaxed">Everyone in your coalition is quietly pointed somewhere else. The question isn't how to make them all agree. It's how to build something that moves anyway.</p>
            </div>
            <ArrowUpRight className="md:col-span-1 w-8 h-8 justify-self-end group-hover:text-[#F25C05] transition-colors" />
          </Link>
          <Link href="/newsletter" data-testid="link-newsletter" className="inline-flex mt-8 items-center gap-2 font-mono text-xs uppercase tracking-widest hover:text-[#F25C05]">Browse all issues & subscribe <ArrowRight className="w-4 h-4" /></Link>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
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
  const field = "w-full bg-transparent border-b border-white/25 py-3 text-lg outline-none focus:border-[#F25C05] transition-colors placeholder:text-white/30";
  const socials = [
    ["LinkedIn", "https://www.linkedin.com/in/josephmdwyer/", Linkedin],
    ["GitHub", "https://github.com/dznodes", Github],
    ["Resume PDF", `${B}resume.pdf`, FileText],
  ] as const;
  return (
    <section id="contact" className="bg-[#141414] text-[#F2EFE9] py-24 md:py-32">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-6">
          <Reveal><Label dark>Contact</Label></Reveal>
          <Reveal delay={0.1}><h2 className="font-display text-5xl md:text-7xl mt-6 leading-[0.92]">Let's build something clear<span className="text-[#F25C05]">.</span></h2></Reveal>
          <Reveal delay={0.2}>
            <div className="mt-12 border-t border-white/15">
              {socials.map(([l, h, I]) => (
                <a key={l} href={h} target="_blank" rel="noreferrer" data-testid={`link-social-${l.split(" ")[0].toLowerCase()}`} className="group flex items-center justify-between py-5 border-b border-white/15 hover:text-[#F25C05] transition-colors">
                  <span className="flex items-center gap-4 font-mono text-sm uppercase tracking-widest"><I className="w-4 h-4" />{l}</span>
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.2} className="lg:col-span-6">
          {sent ? (
            <div className="border border-white/15 rounded-[3px] p-10 h-full flex flex-col justify-center" data-testid="status-sent">
              <div className="w-12 h-12 bg-[#F25C05] grid place-items-center rounded-[3px]"><Check /></div>
              <h3 className="font-display text-3xl mt-6">Message sent.</h3>
              <p className="text-white/60 mt-3">Expect a reply within two business days.</p>
              <button onClick={() => setSent(false)} data-testid="button-send-another" className="mt-8 self-start font-mono text-xs uppercase tracking-widest underline underline-offset-4 hover:text-[#F25C05]">Send another</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-8">
              {(["name", "email"] as const).map((k) => (
                <div key={k}>
                  <label className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">{k}</label>
                  <input type={k === "email" ? "email" : "text"} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className={field} placeholder={k === "name" ? "Your name" : "you@company.com"} data-testid={`input-${k}`} />
                  {err[k] && <p className="font-mono text-xs text-[#F25C05] mt-2">{err[k]}</p>}
                </div>
              ))}
              <div>
                <label className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">Message</label>
                <textarea rows={4} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} className={`${field} resize-none`} placeholder="What are we building?" data-testid="input-message" />
                {err.message && <p className="font-mono text-xs text-[#F25C05] mt-2">{err.message}</p>}
              </div>
              {err.form && <p className="font-mono text-xs text-[#F25C05]">{err.form}</p>}
              <button type="submit" disabled={submitContact.isPending} data-testid="button-submit" className="group flex items-center gap-2 bg-[#F25C05] text-[#FBFAF8] font-mono text-xs uppercase tracking-widest px-7 py-4 rounded-[3px] hover:bg-[#FBFAF8] hover:text-[#141414] disabled:opacity-60 transition-colors">{submitContact.isPending ? "Sending..." : "Send Message"} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></button>
            </form>
          )}
        </Reveal>
      </div>
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 mt-24 pt-6 border-t border-white/15 flex justify-between font-mono text-[11px] uppercase tracking-widest text-white/40">
        <span>© 2026 Joseph Dwyer</span><span>josephdwyer.me</span>
      </div>
    </section>
  );
}

export default function Home() {
  const [hireOpen, setHireOpen] = useState(false);
  const openHire = () => setHireOpen(true);
  return (
    <div className="min-h-[100dvh] bg-[#F2EFE9] text-[#141414]">
      <Nav onHire={openHire} /><Hero onHire={openHire} /><About /><Projects /><Writing /><Contact />
      <HireDialog open={hireOpen} onOpenChange={setHireOpen} />
    </div>
  );
}
