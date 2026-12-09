import { Link } from "wouter";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const SRC = `${import.meta.env.BASE_URL}projects/pool-hall-site-map/index.html`;

export default function PoolHallMap() {
  return (
    <div className="min-h-[100dvh] bg-[#141414]">
      <header className="h-14 flex items-center justify-between gap-4 px-4 md:px-6 border-b border-white/10 text-[#F2EFE9]">
        <Link href="/#projects" data-testid="link-back" className="font-mono text-xs uppercase tracking-widest flex items-center gap-2 hover:text-[#F25C05] transition-colors shrink-0">
          <ArrowLeft className="w-4 h-4" /> <span className="hidden sm:inline">Back to Projects</span>
        </Link>
        <h1 className="text-sm truncate">
          <span className="font-display text-[13px]">Pool Hall Site Map</span>
          <span className="hidden md:inline text-white/50"> — St. Augustine Site Selection</span>
        </h1>
        <a href={SRC} target="_blank" rel="noreferrer" data-testid="link-fullscreen" className="font-mono text-xs uppercase tracking-widest flex items-center gap-1.5 bg-[#F25C05] text-[#FBFAF8] px-3 py-1.5 rounded-[3px] hover:bg-[#d94f00] shrink-0">
          <span className="hidden sm:inline">Open Fullscreen</span><ArrowUpRight className="w-4 h-4" />
        </a>
      </header>
      <iframe src={SRC} title="Pool Hall Site Map" className="w-full block border-0 bg-[#F2EFE9]" style={{ height: "calc(100vh - 56px)" }} data-testid="iframe-map" />
    </div>
  );
}
