import type { Project } from "@/lib/types";
import { gosaScreens } from "@/content/projects";
import { BrowserFrame, PhoneFrame } from "./visuals/Devices";
import { NigeriaMap } from "./visuals/NigeriaMap";
import { Photo } from "./Photo";

/**
 * The art-directed visual for each piece of work: genuine product screenshots,
 * factual maps or explanatory artwork. Never a personal photograph standing in
 * for documentary evidence of a project.
 */
export function ProjectCover({ project, priority = false, compact = false }: { project: Pick<Project, "cover" | "title" | "stage" | "coverPhoto">; priority?: boolean; compact?: boolean }) {
  if (project.cover === "gosa") {
    return (
      <div className="inverse relative h-full w-full overflow-hidden p-6 sm:p-10">
        <BrowserFrame image={gosaScreens.today} priority={priority} sizes="(min-width: 1024px) 50vw, 90vw" className={compact ? "w-[92%]" : "w-[86%]"} />
        <PhoneFrame image={gosaScreens.member} priority={priority} sizes="(min-width: 1024px) 14vw, 30vw" className={`absolute bottom-[-12%] right-[5%] ${compact ? "w-[26%]" : "w-[24%]"}`} />
      </div>
    );
  }
  if (project.cover === "agency") {
    return (
      <div className="inverse relative flex h-full w-full items-center justify-center overflow-hidden">
        <AgentNetworkArt className="h-full w-full" />
      </div>
    );
  }
  if (project.cover === "photo" && project.coverPhoto) {
    return <Photo id={project.coverPhoto} fill caption={false} priority={priority} sizes="(min-width: 1024px) 60vw, 100vw" className="h-full w-full" />;
  }
  if (project.cover === "mangu") {
    return (
      <div className="inverse relative flex h-full w-full items-center justify-center overflow-hidden p-6 text-inverse-accent">
        <NigeriaMap highlight={["plateau"]} label="Map of Nigeria marking Plateau State" className="h-full max-h-[34rem] w-full" />
      </div>
    );
  }
  if (project.cover === "bordo") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-paper p-6 text-forest">
        <NigeriaMap highlight={["jigawa"]} label="Map of Nigeria marking Jigawa State" className="h-full max-h-[34rem] w-full" />
      </div>
    );
  }
  // Typographic plate for work without approved imagery: a finished cover, not a placeholder.
  const initial = project.title.replace(/^[^A-Za-z]+/, "").charAt(0);
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden border border-rule bg-paper p-6 sm:p-8">
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-[0.18em] -right-[0.04em] font-serif text-[clamp(10rem,6rem+14vw,22rem)] italic leading-none text-forest opacity-[0.07]">
        {initial}
      </span>
      <span className="label relative flex items-center gap-3 text-bronze-ink">
        <span aria-hidden="true" className="h-px w-8 bg-bronze" />
        {project.stage}
      </span>
      <span className="headline relative max-w-[16ch] text-[clamp(1.6rem,1.1rem+1.8vw,2.75rem)] italic text-ink">{project.title.split(":")[0]}</span>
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
      {agents.map((p, i) => (
        <line key={`l${i}`} x1={300} y1={200} x2={p.x} y2={p.y} style={{ stroke: "var(--inverse-accent)" }} strokeOpacity={p.ring === 1 ? 0.5 : 0.22} strokeWidth={1} />
      ))}
      {agents.map((p, i) => (
        <circle key={`c${i}`} cx={p.x} cy={p.y} r={p.ring === 1 ? 5.5 : 4} style={{ fill: i % 7 === 0 ? "var(--inverse-ink)" : "var(--inverse-accent)" }} fillOpacity={p.ring === 1 ? 0.95 : 0.65} />
      ))}
      <circle cx={300} cy={200} r={26} fill="none" style={{ stroke: "var(--inverse-accent)" }} strokeWidth={1.5} />
      <path d="M288 206h24M290 206v-10M296 206v-10M304 206v-10M310 206v-10M286 196l14-9 14 9" style={{ stroke: "var(--inverse-ink)" }} strokeWidth={1.6} fill="none" strokeLinecap="round" />
    </svg>
  );
}
