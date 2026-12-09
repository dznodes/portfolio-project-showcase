import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

const B = import.meta.env.BASE_URL;

export default function RadicalMisalignment() {
  return (
    <div className="min-h-[100dvh] bg-[#F2EFE9] text-[#141414]">
      <nav className="sticky top-0 z-50 bg-[#F2EFE9]/90 backdrop-blur border-b border-[#141414]/15">
        <div className="max-w-[820px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <Link href="/newsletter" className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest hover:text-[#F25C05] transition-colors">
            <ArrowLeft className="w-4 h-4" /> All Issues
          </Link>
          <Link href="/" className="font-mono text-xs text-[#141414]/65 hover:text-[#F25C05] transition-colors">
            josephdwyer<span className="text-[#F25C05]">.me</span>
          </Link>
        </div>
      </nav>

      <article className="max-w-[820px] mx-auto px-5 md:px-8 py-14 md:py-20">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#141414]/60">
          <span className="text-[#F25C05]">The UX Gazette · Issue 001</span>
          <span>·</span>
          <span>Personal Essay</span>
          <span>·</span>
          <span>By Joseph Dwyer</span>
        </div>

        <h1 className="font-display text-4xl md:text-6xl leading-[0.95] mt-5">Radical Misalignment</h1>

        <div className="mt-10 space-y-6 text-lg leading-[1.75] text-[#141414]/85">
          <p>
            Nobody achieves anything significant alone. Every worthwhile endeavor (a business, a friendship, a creative project) requires a coalition. The problem is that every person in that coalition is quietly pointing somewhere else.
          </p>
          <p>
            Self A has a vision of the future. In it, she is financially independent, free to travel, generous, and finally comfortable, living the life her friend Eric seems to already have. To get there, she needs others. She needs Self B, Self C, a whole cast of collaborators.
          </p>
          <p>
            But Self B has his own vision. He also wants to be financially independent, free to travel, generous, and finally comfortable. And, crucially, still a step ahead of Self A. He doesn't <em>need</em> Self A, but he's willing to help, a little, when it's convenient. He likes Self A as his scrappy, striving friend. He would be quietly unsettled by Self A as his equal.
          </p>
          <p>
            This is the quagmire. It's not malice. It's structure. Everyone's vision of success is slightly, and sometimes radically, incompatible with everyone else's. And the energy required to reach any version of success is finite. It can only be spent efficiently when it's focused. When it fragments across competing futures, it dissipates.
          </p>

          <blockquote className="my-10 border-l-4 border-[#F25C05] pl-6 py-2 font-display text-2xl md:text-3xl leading-snug text-[#141414]">
            “He likes me as his poor but friendly friend. Not his equal.”
          </blockquote>

          <p>
            The result: no single vision is ever fully actualized, and even when a project succeeds, everyone is a little disappointed. The outcome wasn't quite the future they'd imagined. It rarely is.
          </p>

          <div className="pt-8">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#F25C05]">Part I</div>
            <h2 className="font-display text-3xl md:text-4xl mt-2 text-[#141414]">The Metaphor</h2>
          </div>

          <p>
            Think of the classic game of pickup sticks. Each stick is a person. Each stick points in two directions: past and future. Drop them on a table and they scatter, no two perfectly parallel, a few nearly aligned but not quite.
          </p>

          <figure className="my-10 bg-[#FBFAF8] border border-[#141414]/15 rounded-[3px] overflow-hidden">
            <img
              src={`${B}images/pickup-sticks.png`}
              alt="A box of pickup sticks next to a scattered pile: perfectly ordered in the box, chaotic on the table."
              className="w-full h-auto block"
            />
            <figcaption className="px-5 py-4 border-t border-[#141414]/15 font-mono text-xs text-[#141414]/65 leading-relaxed">
              <strong className="text-[#F25C05] mr-2">Fig. 01</strong>
              In the box, every stick points the same direction. Dropped on the table, each finds its own path. Neither state is satisfying.
            </figcaption>
          </figure>

          <p>
            In the box, they were perfectly ordered, all pointing the same direction. But nobody's happy in the box. Conversely, scattered on the table, they are free to pursue their own paths of self-actualization, yet they feel stuck, not liking their past, dreaming of a future self <em>if only this would happen, or that would happen.</em>
          </p>
          <p>
            Without alignment and coordination, those hopes will never come true. But how do you achieve this when everyone wants different things, not only for themselves, but for everyone else too?
          </p>

          <div className="pt-8">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#F25C05]">Part II</div>
            <h2 className="font-display text-3xl md:text-4xl mt-2 text-[#141414]">The Design Problem</h2>
          </div>

          <p>
            This isn't just a personal problem. It's the central design challenge of any organization, any product, any relationship. In business, the only durable path forward is what might be called <strong>win-win alignment</strong>: not a single shared vision, but a negotiated overlap. Each party understands what the others actually want (not what they say they want), and is willing to bend slightly toward a shared frame without abandoning their own direction. The sticks don't all point the same way, but they form a loose bundle, moving roughly together.
          </p>
          <p>
            The same principle applies in product design. I can build an app to help users be more effective, though it will have bugs, and it won't be designed exactly the way any particular user would have designed it. One user wants more automation. Another wants less. Some don't want technology in the loop at all. Most want the price lower. A few don't care about price. No single version of the app satisfies everyone, and chasing full satisfaction guarantees paralysis.
          </p>
          <p>
            The question, then, isn't <em>how do I get everyone to want what I want?</em> That's a fantasy. The real question is: <em>how do I design for alignment without demanding sameness?</em>
          </p>
          <p>
            I know where I want to go. I know I can't get there alone. And I know that almost everyone I need to bring with me is quietly headed somewhere else.
          </p>
          <p>
            The work is learning to build a coalition that moves, even when no two sticks point in exactly the same direction.
          </p>
        </div>

        <div className="mt-16 pt-8 border-t border-[#141414]/15 flex items-center justify-between font-mono text-xs uppercase tracking-widest">
          <Link href="/newsletter" className="inline-flex items-center gap-2 hover:text-[#F25C05] transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to The UX Gazette
          </Link>
          <span className="text-[#141414]/50">Issue 001</span>
        </div>
      </article>
    </div>
  );
}
