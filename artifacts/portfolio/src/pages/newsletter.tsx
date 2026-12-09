import { useState, type FormEvent } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { useSubscribeNewsletter } from "@workspace/api-client-react";

const upcoming = [
  {
    n: "Issue 002",
    title: "Why Most Forms Fail",
    desc: "Why digital forms quietly bleed trust and conversion — and seven practical rules for fixing them.",
  },
  {
    n: "Issue 003",
    title: "Designing for Thumbs First",
    desc: "A grounded look at mobile-first UX strategy when real people are holding a phone with one hand.",
  },
];

export default function Newsletter() {
  const subscribeNewsletter = useSubscribeNewsletter();
  const [email, setEmail] = useState("");
  const [subscribedMessage, setSubscribedMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    subscribeNewsletter.mutate(
      { data: { email: trimmed } },
      {
        onSuccess: (res) => {
          setSubscribedMessage(
            res.alreadySubscribed
              ? "You're already on the list. Watch your inbox for the next issue."
              : "You're on the list. No spam, unsubscribe any time.",
          );
          setEmail("");
        },
        onError: () => {
          setError("Could not subscribe right now. Please try again.");
        },
      },
    );
  };

  return (
    <div className="min-h-[100dvh] bg-[#F2EFE9] text-[#141414]">
      <nav className="sticky top-0 z-50 bg-[#F2EFE9]/90 backdrop-blur border-b border-[#141414]/15">
        <div className="max-w-[1040px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest hover:text-[#F25C05] transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to josephdwyer.me
          </Link>
          <span className="font-mono text-xs uppercase tracking-widest text-[#141414]/55">Notes & Essays</span>
        </div>
      </nav>

      <main className="max-w-[1040px] mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="border-y-4 border-double border-[#141414] py-5 text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F25C05]">Joseph Dwyer</div>
          <h1 className="font-display text-4xl md:text-7xl mt-2">The UX Gazette</h1>
        </div>

        <p className="mt-8 text-lg md:text-xl text-[#141414]/80 max-w-2xl leading-relaxed">
          Honest writing on product design, UX thinking, and building software that respects the people using it. Sent only when there's something worth reading.
        </p>

        <div className="mt-10 p-6 md:p-8 bg-[#FBFAF8] border border-[#141414]/15 rounded-[3px]">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#141414]/55">Subscribe by email</div>
          {subscribedMessage ? (
            <div className="mt-4 flex items-center gap-3 text-sm font-mono">
              <span className="w-7 h-7 bg-[#F25C05] text-[#FBFAF8] grid place-items-center rounded-[3px]">
                <Check className="w-4 h-4" />
              </span>
              <span>{subscribedMessage}</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} noValidate className="mt-4 flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="flex-1 bg-[#F2EFE9] border border-[#141414]/25 rounded-[3px] px-4 py-3 text-base outline-none focus:border-[#F25C05]"
              />
              <button
                type="submit"
                disabled={subscribeNewsletter.isPending}
                className="bg-[#141414] text-[#F2EFE9] font-mono text-xs uppercase tracking-widest px-6 py-3 rounded-[3px] hover:bg-[#F25C05] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {subscribeNewsletter.isPending ? "Subscribing..." : "Subscribe"}
              </button>
            </form>
          )}
          {error && <p className="mt-2 font-mono text-xs text-[#F25C05]">{error}</p>}
          {!subscribedMessage && <p className="mt-3 font-mono text-[11px] text-[#141414]/50">No spam. Unsubscribe any time.</p>}
        </div>

        <section className="mt-16">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#141414]/55 flex items-center gap-3 pb-4 border-b border-[#141414]/15">
            <span className="w-6 h-px bg-[#F25C05]" /> Issues & Drafts
          </div>

          <Link
            href="/newsletter/radical-misalignment"
            className="group grid md:grid-cols-12 gap-6 py-8 border-b border-[#141414]/15 hover:bg-[#FBFAF8]/60 transition-colors"
          >
            <div className="md:col-span-3 font-mono text-xs uppercase tracking-widest text-[#F25C05]">Issue 001</div>
            <div className="md:col-span-8">
              <h2 className="font-display text-3xl md:text-4xl group-hover:text-[#F25C05] transition-colors">Radical Misalignment</h2>
              <p className="mt-3 text-[#141414]/75 leading-relaxed">
                Everyone in your coalition is quietly pointed somewhere else. The question isn't how to make them all agree — it's how to build something that moves anyway.
              </p>
              <span className="inline-flex items-center gap-1.5 mt-4 font-mono text-xs uppercase tracking-widest group-hover:text-[#F25C05]">
                Read essay <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
            <ArrowUpRight className="hidden md:block md:col-span-1 w-7 h-7 justify-self-end group-hover:text-[#F25C05] transition-colors" />
          </Link>

          {upcoming.map((item) => (
            <div key={item.n} className="grid md:grid-cols-12 gap-6 py-8 border-b border-[#141414]/15 opacity-75">
              <div className="md:col-span-3 font-mono text-xs uppercase tracking-widest text-[#141414]/55">{item.n}</div>
              <div className="md:col-span-8">
                <h2 className="font-display text-2xl md:text-3xl">{item.title}</h2>
                <p className="mt-2 text-[#141414]/70 leading-relaxed">{item.desc}</p>
                <span className="inline-block mt-3 font-mono text-[11px] uppercase tracking-widest text-[#141414]/50 border border-[#141414]/20 px-2.5 py-1 rounded-[3px]">
                  Coming soon
                </span>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
