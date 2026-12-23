export type BlueprintKind =
  | "fabrication" | "laser" | "bending" | "rolling" | "welding"
  | "machining" | "coating" | "pipe" | "gate" | "design" | "furniture";

const drawings: Record<BlueprintKind, React.ReactNode> = {
  fabrication: <path d="M60 140V60h40l20 30h80v50ZM60 140h140M100 60v80M160 90v50" />,
  laser: <><path d="M140 40h40v30l-20 25-20-25ZM160 95v35" /><path d="M60 130h200v15H60Z" /><path d="m160 130-18-12m18 12 18-12m-18 12v-16" /></>,
  bending: <><path d="M145 30h30v60l-15 25-15-25Z" /><path d="m90 130 50 0 20 22 20-22h50v30H90Z" /><path d="m95 100 65 45 65-45" strokeWidth="4" /></>,
  rolling: <><circle cx="120" cy="125" r="26" /><circle cx="200" cy="125" r="26" /><circle cx="160" cy="62" r="26" /><path d="M60 105q100 -40 200 0" strokeWidth="4" /></>,
  welding: <><path d="M60 140h95v18H60ZM165 140h95v18h-95Z" /><path d="m215 40-40 60-15 36M200 34l30 16" /><path d="m160 138-14-10m14 10 14-10m-14 10-20 0m20 0h20" /></>,
  machining: <><path d="M145 30h30v55h-30ZM152 85v35l8 10 8-10V85M152 95l16 8m-16 6 16 8" /><path d="M90 130h55v10h30v-10h55v30H90Z" /></>,
  coating: <><path d="M60 80h60v30H60ZM120 87h20v16h-20M80 110l-8 40h24l6-40" /><path d="m150 95 40-20m-40 20h45m-45 0 40 20" strokeDasharray="4 6" /><path d="M215 50h35v100h-35Z" /></>,
  design: <><path d="M80 45h120v110H80Z" /><path d="M100 75h80v50h-80ZM100 140h50" /><circle cx="140" cy="100" r="14" /><path d="m210 150 40-90 14 6-40 90-16 8Z" /></>,
  pipe: <><path d="M60 140h90a50 50 0 0 0 50-50V35M60 112h90a22 22 0 0 0 22-22V35" /><path d="M172 35h28M60 112v28" /></>,
  gate: <path d="M70 160V70q90-55 180 0v90M70 95h180M70 140h180M100 58v102M130 47v113M160 43v117M190 47v113M220 58v102" />,
  furniture: <path d="M90 40v120M90 100h70v60M90 45h10v55M180 80h90M192 80v80M258 80v80" />,
};

export function Blueprint({ kind, className = "" }: { kind: BlueprintKind; className?: string }) {
  return (
    <div className={`blueprint-grid flex items-center justify-center bg-[#0a1b33] ${className}`} aria-hidden="true">
      <svg viewBox="0 0 320 190" className="h-full max-h-56 w-full" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {drawings[kind]}
        <path d="M60 176h200M60 171v10M260 171v10" stroke="#5aa2ff" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
