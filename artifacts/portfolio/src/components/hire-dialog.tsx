import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Calendar, Check } from "lucide-react";
import { useSubmitContact } from "@workspace/api-client-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const INTRO = "Intro Consultation";
const services = [
  ["UX Audit", "End-to-end review of your product with a prioritized fix list.", "$500+"],
  ["UI/UX Design", "Wireframes, interactive prototypes, and polished Figma systems.", "$1,500+"],
  ["Web Development", "Full-stack web applications built clean and production-ready.", "$2,500+"],
  ["Product Strategy", "Roadmaps, user research, and pragmatic go-to-market consulting.", "$750+"],
  ["Brand + Design System", "Identity, style guide, and reusable component library.", "$1,000+"],
  [INTRO, "30-minute video call to talk through your project, no strings.", "Free"],
];

const empty = { name: "", email: "", message: "" };
const field = "w-full bg-[#F2EFE9] border border-[#141414]/15 rounded-[3px] px-3 py-3 text-sm outline-none focus:border-[#F25C05]";
const heading = "font-mono text-xs uppercase tracking-[0.14em] text-[#141414]/70 mb-4";

export function HireDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const submitContact = useSubmitContact();
  const [service, setService] = useState("");
  const [f, setF] = useState(empty);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  const change = (next: boolean) => {
    if (!next && sent) {
      setSent(false);
      setService("");
      setF(empty);
    }
    if (!next) setError("");
    onOpenChange(next);
  };

  const requestCall = () => {
    setService(INTRO);
    setSent(false);
    nameRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    nameRef.current?.focus({ preventScroll: true });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const name = f.name.trim();
    const email = f.email.trim();
    const message = f.message.trim();
    if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
      setError("Please add your name, a valid email, and a message of at least 10 characters.");
      return;
    }
    setError("");
    submitContact.mutate(
      { data: { name, email, message: service ? `[Focus: ${service}]\n${message}` : message } },
      {
        onSuccess: () => setSent(true),
        onError: () => setError("Could not send your inquiry right now. Please try again."),
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={change}>
      <DialogContent className="block w-[calc(100%-1.5rem)] max-w-3xl max-h-[90dvh] p-0 bg-[#FBFAF8] text-[#141414] [&>button]:text-[#F2EFE9]">
        <div className="bg-[#141414] text-[#F2EFE9] px-6 md:px-8 py-5">
          <DialogDescription className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F25C05]">Consulting & Availability</DialogDescription>
          <DialogTitle className="font-display text-2xl md:text-3xl mt-2 font-normal">Work Together</DialogTitle>
        </div>
        <div className="p-6 md:p-8 space-y-8">
          <div>
            <h3 className={heading}>Select a focus area (optional)</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
              {services.map(([title, desc, price]) => (
                <button
                  key={title}
                  type="button"
                  aria-pressed={service === title}
                  onClick={() => setService(service === title ? "" : title)}
                  data-testid={`button-service-${title}`}
                  className={`flex flex-col text-left border rounded-[3px] p-4 transition-colors ${service === title ? "border-[#F25C05] ring-1 ring-[#F25C05] bg-white" : "border-[#141414]/15 bg-[#F2EFE9]/60 hover:border-[#141414]"}`}
                >
                  <span className="font-semibold">{title}</span>
                  <span className="text-xs text-[#141414]/70 mt-2 leading-relaxed flex-1">{desc}</span>
                  <span className="font-mono text-sm font-semibold mt-3">{price}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#141414] text-[#F2EFE9] rounded-[3px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-semibold">Prefer a quick conversation first?</p>
              <p className="text-sm text-white/70">Request a free 30-minute intro call to walk through your project.</p>
            </div>
            <button type="button" onClick={requestCall} data-testid="button-request-call" className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#F25C05] font-mono text-xs uppercase tracking-widest px-4 py-3 rounded-[3px] hover:bg-[#FBFAF8] hover:text-[#141414] transition-colors">
              <Calendar className="w-4 h-4" />Request call
            </button>
          </div>

          <div>
            <h3 className={heading}>Send an inquiry</h3>
            {sent ? (
              <div role="status" data-testid="status-inquiry-sent" className="bg-[#F2EFE9] rounded-[3px] p-8 text-center">
                <Check className="mx-auto text-[#F25C05]" />
                <p className="font-display text-xl mt-3">Inquiry sent.</p>
                <p className="text-sm text-[#141414]/70 mt-2">Expect a reply within two business days.</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <input ref={nameRef} aria-label="Your name" placeholder="Your name" autoComplete="name" maxLength={200} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={field} data-testid="input-hire-name" />
                  <input type="email" aria-label="Your email" placeholder="Your email" autoComplete="email" maxLength={320} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className={field} data-testid="input-hire-email" />
                </div>
                <textarea rows={4} aria-label="Message" placeholder="Tell me about your product, timeline, or problem you're trying to solve..." maxLength={4900} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} className={`${field} resize-none`} data-testid="input-hire-message" />
                {service && <p className="font-mono text-xs text-[#141414]/70">Focus area: {service}</p>}
                {error && <p role="alert" className="text-sm text-[#B94300]">{error}</p>}
                <button type="submit" disabled={submitContact.isPending} data-testid="button-hire-submit" className="flex items-center gap-2 bg-[#F25C05] text-[#FBFAF8] font-mono text-xs uppercase tracking-widest px-6 py-4 rounded-[3px] hover:bg-[#141414] disabled:opacity-60 transition-colors">
                  {submitContact.isPending ? "Sending..." : "Send Inquiry"} <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
