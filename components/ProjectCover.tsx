import type { Project } from "@/lib/types";
import { gosaScreens } from "@/content/projects";
import { BrowserFrame, PhoneFrame } from "./visuals/Devices";
import { NigeriaMap } from "./visuals/NigeriaMap";

/** The art-directed visual for each project. Uses real screenshots or factual maps, never stand-in photos. */
export function ProjectCover({ project, priority = false, compact = false }: { project: Pick<Project, "cover">; priority?: boolean; compact?: boolean }) {
  if (project.cover === "gosa") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-forest-800 p-6 sm:p-10">
        <BrowserFrame image={gosaScreens.today} priority={priority} sizes="(min-width: 1024px) 50vw, 90vw" className={`frame-shadow ${compact ? "w-[92%]" : "w-[86%]"}`} />
        <PhoneFrame
          image={gosaScreens.member}
          priority={priority}
          sizes="(min-width: 1024px) 14vw, 30vw"
          className={`frame-shadow absolute bottom-[-12%] right-[5%] ${compact ? "w-[26%]" : "w-[24%]"}`}
        />
      </div>
    );
  }
  if (project.cover === "agency") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-forest-950">
        <AgentNetworkArt className="h-full w-full" />
      </div>
    );
  }
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#1a2c22] p-6">
      <NigeriaMap tone="dark" highlight={["jigawa"]} label="Map of Nigeria marking Jigawa State" className="h-full max-h-[34rem] w-full" />
    </div>
  );
}

/** Abstract artwork: a bank node radiating to agent nodes. Illustrative, not data. */
export function AgentNetworkArt({ className = "" }: { className?: string }) {
  const agents = Array.from({ length: 28 }, (_, i) => {
    const ring = i < 10 ? 120 : 210;
    const n = i < 10 ? 10 : 18;
    const k = i < 10 ? i : i - 10;
    const a = (k / n) * Math.PI * 2 + (i < 10 ? 0.3 : 0);
    return { x: 300 + Math.cos(a) * ring * 1.25, y: 200 + Math.sin(a) * ring * 0.72, ring: i < 10 ? 1 : 2 };
  });
  return (
    <svg viewBox="0 0 600 400" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="400" fill="#0b1f17" />
      {agents.map((p, i) => (
        <line key={`l${i}`} x1={300} y1={200} x2={p.x} y2={p.y} stroke="#b48c44" strokeOpacity={p.ring === 1 ? 0.45 : 0.2} strokeWidth={1} />
      ))}
      {agents.map((p, i) => (
        <circle key={`c${i}`} cx={p.x} cy={p.y} r={p.ring === 1 ? 6 : 4.5} fill={i % 7 === 0 ? "#c0603b" : "#dcc08a"} fillOpacity={p.ring === 1 ? 0.95 : 0.7} />
      ))}
      <circle cx={300} cy={200} r={26} fill="#1f4433" stroke="#dcc08a" strokeWidth={1.5} />
      <path d="M288 206h24M290 206v-10M296 206v-10M304 206v-10M310 206v-10M286 196l14-9 14 9" stroke="#f4efe4" strokeWidth={1.6} fill="none" strokeLinecap="round" />
    </svg>
  );
}
