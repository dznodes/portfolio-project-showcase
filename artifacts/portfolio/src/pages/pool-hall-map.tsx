import { useState, type FormEvent } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowUpRight, Sparkles, ChevronUp, ChevronDown, RotateCcw, Layers } from "lucide-react";

const SRC = `${import.meta.env.BASE_URL}projects/pool-hall-site-map/index.html`;

type ExamplePrompt = {
  id: string;
  label: string;
  region: string;
  live?: boolean;
  prompt: string;
  signals: string[];
};

const EXAMPLES: ExamplePrompt[] = [
  {
    id: "pool-hall",
    label: "Pool Hall · St. Augustine, FL",
    region: "St. Augustine, FL",
    live: true,
    prompt:
      "Find the best ZIP codes and highway corridors within 45 minutes of Butler Beach (St. Augustine, FL) to open a modern pool hall. Prioritize population growth since 2010, spending power after housing costs, affordable real estate, and gaps at least 10 miles from existing billiards rooms.",
    signals: ["99 ZIP Codes (60 mi)", "25 Pool Halls (100 mi)", "2 Highway Corridors", "15 / 30 min Commute Rings"],
  },
  {
    id: "coffee-roaster",
    label: "Coffee Roaster · Charleston, SC",
    region: "Charleston, SC",
    prompt:
      "Identify high-growth neighborhoods within 25 minutes of downtown Charleston for a specialty coffee roaster and bakery. Weight morning commuter corridors, household income above $95k, and gaps at least 2 miles from independent third-wave cafes.",
    signals: ["Commuter Corridors", "Household Income > $95k", "2-Mile Competitor Gaps", "Retail Rent Proxy"],
  },
  {
    id: "pickleball",
    label: "Indoor Pickleball · Raleigh, NC",
    region: "Raleigh-Durham, NC",
    prompt:
      "Score ZIP codes across the Research Triangle for a 12-court indoor pickleball club. Prioritize rapid 2010–2024 population growth, discretionary income after housing, lower industrial lease costs, and areas underserved by existing racquet clubs.",
    signals: ["Population Growth", "Discretionary Income", "Industrial Cost Proxy", "Racquet Club Catchments"],
  },
  {
    id: "vet-clinic",
    label: "Boutique Vet Clinic · Savannah, GA",
    region: "Savannah, GA",
    prompt:
      "Find underserved suburban corridors within 30 minutes of historic Savannah for a modern veterinary clinic. Balance homeowner density, household income, 10-year growth, and distance from multi-doctor animal hospitals.",
    signals: ["Suburban Growth", "Income After Housing", "10-Mile Catchments", "Competitor Mapping"],
  },
];

export default function PoolHallMap() {
  const [prompt, setPrompt] = useState(EXAMPLES[0].prompt);
  const [activeExampleId, setActiveExampleId] = useState<string>(EXAMPLES[0].id);
  const [submittedPrompt, setSubmittedPrompt] = useState(EXAMPLES[0].prompt);
  const [isGenerating, setIsGenerating] = useState(false);
  const [promptOpen, setPromptOpen] = useState(true);

  const isLiveExample =
    activeExampleId === "pool-hall" &&
    submittedPrompt.trim() === EXAMPLES[0].prompt.trim();

  const activeExample = EXAMPLES.find((e) => e.id === activeExampleId);

  const runGenerate = (nextPrompt: string, exampleId: string) => {
    setIsGenerating(true);
    setTimeout(() => {
      setSubmittedPrompt(nextPrompt);
      setActiveExampleId(exampleId);
      setIsGenerating(false);
    }, 420);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    const matched = EXAMPLES.find((ex) => ex.prompt.trim() === prompt.trim());
    runGenerate(prompt.trim(), matched ? matched.id : "custom");
  };

  const handleSelectExample = (ex: ExamplePrompt) => {
    setPrompt(ex.prompt);
    runGenerate(ex.prompt, ex.id);
  };

  const handleResetLive = () => {
    setPrompt(EXAMPLES[0].prompt);
    runGenerate(EXAMPLES[0].prompt, EXAMPLES[0].id);
  };

  return (
    <div className="min-h-[100dvh] bg-[#141414] flex flex-col">
      <header className="h-14 flex items-center justify-between gap-4 px-4 md:px-6 border-b border-white/10 text-[#F2EFE9] shrink-0">
        <Link
          href="/#projects"
          data-testid="link-back"
          className="font-mono text-xs uppercase tracking-widest flex items-center gap-2 hover:text-[#F25C05] transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Back to Projects</span>
        </Link>

        <h1 className="text-sm truncate">
          <span className="font-display text-[13px] tracking-wide uppercase">Site Selection Studio</span>
          <span className="hidden md:inline text-white/50"> — Plain-English Site Analysis</span>
        </h1>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPromptOpen((v) => !v)}
            data-testid="button-toggle-prompt"
            className="font-mono text-[11px] uppercase tracking-widest flex items-center gap-1.5 border border-white/20 text-[#F2EFE9]/85 px-2.5 py-1.5 rounded-[3px] hover:border-[#F25C05] hover:text-[#F25C05] transition-colors cursor-pointer"
          >
            {promptOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{promptOpen ? "Hide Prompt" : "Edit Prompt"}</span>
          </button>
          <a
            href={SRC}
            target="_blank"
            rel="noreferrer"
            data-testid="link-fullscreen"
            className="font-mono text-xs uppercase tracking-widest flex items-center gap-1.5 bg-[#F25C05] text-[#FBFAF8] px-3 py-1.5 rounded-[3px] hover:bg-[#d94f00] transition-colors"
          >
            <span className="hidden sm:inline">Open Map</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      {promptOpen && (
        <section className="bg-[#F2EFE9] text-[#141414] border-b border-[#141414]/20 shrink-0">
          <div className="max-w-[1320px] mx-auto px-4 md:px-6 py-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#141414]/65 flex items-center gap-2">
                <span className="w-4 h-px bg-[#F25C05]" />
                Describe any site selection objective in plain English
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-[3px] bg-[#141414] text-[#F2EFE9]">
                {isLiveExample ? "Live Example Output" : "Concept Preview · Demo Dataset"}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="relative bg-[#FBFAF8] border border-[#141414]/25 rounded-[3px] focus-within:border-[#F25C05] transition-colors">
                <textarea
                  rows={2}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe the business, target region, commute limits, demographic factors, and competitor gaps you want to map..."
                  data-testid="input-site-prompt"
                  className="w-full bg-transparent px-4 pt-3 pb-2 text-sm md:text-[15px] leading-relaxed text-[#141414] placeholder:text-[#141414]/40 outline-none resize-none"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 px-3 pb-2.5 pt-1 border-t border-[#141414]/10">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#141414]/45 mr-1">
                      Examples:
                    </span>
                    {EXAMPLES.map((ex) => {
                      const selected = activeExampleId === ex.id;
                      return (
                        <button
                          key={ex.id}
                          type="button"
                          onClick={() => handleSelectExample(ex)}
                          data-testid={`button-example-${ex.id}`}
                          className={`font-mono text-[11px] px-2.5 py-1 rounded-[3px] border transition-colors cursor-pointer ${
                            selected
                              ? "bg-[#141414] text-[#F2EFE9] border-[#141414]"
                              : "bg-[#F2EFE9] text-[#141414]/75 border-[#141414]/15 hover:border-[#141414]"
                          }`}
                        >
                          {ex.label}
                          {ex.live && <span className="text-[#F25C05] ml-1.5">●</span>}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="submit"
                    disabled={isGenerating || !prompt.trim()}
                    data-testid="button-generate-map"
                    className="font-mono text-xs uppercase tracking-widest flex items-center gap-2 bg-[#141414] text-[#F2EFE9] px-4 py-2 rounded-[3px] hover:bg-[#F25C05] disabled:opacity-50 transition-colors cursor-pointer shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {isGenerating ? "Analyzing..." : "Generate Site Map"}
                  </button>
                </div>
              </div>
            </form>

            {!isLiveExample && (
              <div
                data-testid="banner-concept-preview"
                className="mt-3 p-3.5 bg-[#FBFAF8] border-l-4 border-[#F25C05] border-y border-r border-y-[#141414]/15 border-r-[#141414]/15 rounded-r-[3px] flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-[#F25C05]">
                    Custom Prompt Preview — Parsed Criteria
                  </div>
                  <p className="text-xs md:text-sm text-[#141414]/80 leading-relaxed">
                    This portfolio demo ships with the pre-computed <strong>St. Augustine Pool Hall</strong> dataset below to show what a generated site-selection map looks like in action. Your prompt would assemble{" "}
                    {(activeExample?.signals ?? [
                      "ZIP Demographics & Growth",
                      "Income After Housing",
                      "Competitor Locations & Gaps",
                      "Commute Rings & Corridors",
                    ]).join(" · ")}
                    .
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetLive}
                  data-testid="button-reset-live"
                  className="font-mono text-[11px] uppercase tracking-widest flex items-center gap-1.5 border border-[#141414] px-3 py-2 rounded-[3px] hover:bg-[#141414] hover:text-[#F2EFE9] transition-colors cursor-pointer shrink-0 self-start md:self-center"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Load Live Pool Hall Prompt
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      <div className="bg-[#1b1b1b] border-b border-white/10 px-4 md:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-widest text-white/60 shrink-0">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-[#F25C05]" />
          <span>Generated Output</span>
          <span className="text-white/30">·</span>
          <span className="text-[#F2EFE9]">St. Augustine Pool Hall Example</span>
        </div>
        <div className="hidden sm:flex items-center gap-3 text-white/45">
          <span>99 ZIP Codes</span>
          <span>·</span>
          <span>25 Pool Halls</span>
          <span>·</span>
          <span>2 Candidate Corridors</span>
          <span>·</span>
          <span>Live Weight Sliders</span>
        </div>
      </div>

      <div className="relative flex-1 bg-[#F2EFE9]">
        {isGenerating && (
          <div className="absolute inset-0 z-20 bg-[#141414]/70 backdrop-blur-[2px] flex items-center justify-center">
            <div className="bg-[#FBFAF8] text-[#141414] px-6 py-4 rounded-[3px] border border-[#141414] font-mono text-xs uppercase tracking-widest flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F25C05] animate-pulse" />
              Analyzing demographics, competitors, and corridors...
            </div>
          </div>
        )}
        <iframe
          src={SRC}
          title="Site Selection Studio — Interactive Map Output"
          className="w-full block border-0 bg-[#F2EFE9]"
          style={{ height: promptOpen ? "82vh" : "calc(100vh - 90px)", minHeight: "680px" }}
          data-testid="iframe-map"
        />
      </div>
    </div>
  );
}
