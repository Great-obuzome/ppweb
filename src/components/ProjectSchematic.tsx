import React from "react";
import { ProjectItem } from "@/data/projects";

interface ProjectSchematicProps {
  category: ProjectItem["category"];
  steps?: string[];
  compact?: boolean;
}

export function ProjectSchematic({
  category,
  steps = [],
  compact = false,
}: ProjectSchematicProps) {
  const labels = steps.slice(0, 3);

  return (
    <div className="w-full h-full relative overflow-hidden bg-[#0a120e] flex flex-col items-center justify-center p-4 select-none">
      {/* Subtle dotted architectural grid */}
      <svg className="absolute inset-0 w-full h-full opacity-55" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <pattern id={`sch-dots-${category}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="0.9" fill="#8DBF9F" fillOpacity="0.22" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#sch-dots-${category})`} />
      </svg>

      {/* Soft brand glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 75% 25%, rgba(31,70,51,0.45) 0%, rgba(10,18,14,0) 65%)",
        }}
        aria-hidden="true"
      />

      {/* Category-specific minimalist SVG schematic */}
      <div className="relative z-10 w-full max-w-[260px] flex flex-col items-center gap-3">
        {category === "Clay" && (
          <svg viewBox="0 0 220 74" className="w-full h-auto" fill="none" aria-hidden="true">
            <rect x="6" y="10" width="54" height="54" rx="10" fill="#1F4633" fillOpacity="0.45" stroke="#8DBF9F" strokeOpacity="0.55" strokeWidth="1.2" />
            <line x1="18" y1="26" x2="48" y2="26" stroke="#F7F1DB" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
            <line x1="18" y1="37" x2="42" y2="37" stroke="#8DBF9F" strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
            <line x1="18" y1="48" x2="46" y2="48" stroke="#F7F1DB" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
            <path d="M60 37 H83" stroke="#8DBF9F" strokeWidth="1.5" strokeDasharray="3 3" />
            <rect x="83" y="8" width="54" height="16" rx="5" fill="#101d16" stroke="#8DBF9F" strokeOpacity="0.65" strokeWidth="1.1" />
            <rect x="83" y="29" width="54" height="16" rx="5" fill="#1F4633" stroke="#8DBF9F" strokeWidth="1.2" />
            <rect x="83" y="50" width="54" height="16" rx="5" fill="#101d16" stroke="#8DBF9F" strokeOpacity="0.35" strokeWidth="1.1" />
            <circle cx="94" cy="37" r="3" fill="#F7F1DB" />
            <line x1="103" y1="37" x2="127" y2="37" stroke="#F7F1DB" strokeWidth="2" strokeLinecap="round" />
            <path d="M137 37 H160" stroke="#8DBF9F" strokeWidth="1.5" strokeDasharray="3 3" />
            <rect x="160" y="18" width="54" height="38" rx="10" fill="#F7F1DB" fillOpacity="0.08" stroke="#F7F1DB" strokeOpacity="0.55" strokeWidth="1.2" />
            <path d="M178 37 L184 43 L197 30" stroke="#8DBF9F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}

        {category === "n8n" && (
          <svg viewBox="0 0 220 74" className="w-full h-auto" fill="none" aria-hidden="true">
            <circle cx="28" cy="37" r="14" fill="#1F4633" stroke="#8DBF9F" strokeWidth="1.4" />
            <circle cx="28" cy="37" r="4" fill="#F7F1DB" />
            <path d="M42 37 C62 37, 62 18, 86 18" stroke="#8DBF9F" strokeWidth="1.4" />
            <path d="M42 37 C62 37, 62 56, 86 56" stroke="#8DBF9F" strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="3 3" />
            <rect x="86" y="6" width="48" height="24" rx="7" fill="#101d16" stroke="#8DBF9F" strokeWidth="1.3" />
            <rect x="86" y="44" width="48" height="24" rx="7" fill="#101d16" stroke="#F7F1DB" strokeOpacity="0.35" strokeWidth="1.1" />
            <circle cx="100" cy="18" r="3" fill="#8DBF9F" />
            <line x1="108" y1="18" x2="124" y2="18" stroke="#F7F1DB" strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
            <line x1="98" y1="56" x2="122" y2="56" stroke="#F7F1DB" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
            <path d="M134 18 C156 18, 156 37, 174 37" stroke="#8DBF9F" strokeWidth="1.4" />
            <rect x="174" y="21" width="40" height="32" rx="8" fill="#1F4633" fillOpacity="0.65" stroke="#8DBF9F" strokeWidth="1.3" />
            <path d="M187 37 L192 42 L202 32" stroke="#F7F1DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}

        {category === "Outbound" && (
          <svg viewBox="0 0 220 74" className="w-full h-auto" fill="none" aria-hidden="true">
            <rect x="12" y="14" width="52" height="46" rx="10" fill="#1F4633" fillOpacity="0.45" stroke="#8DBF9F" strokeWidth="1.2" />
            <path d="M22 28 L38 40 L54 28" stroke="#F7F1DB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M64 25 H96" stroke="#8DBF9F" strokeWidth="1.3" strokeDasharray="3 3" />
            <path d="M64 37 H96" stroke="#8DBF9F" strokeWidth="1.5" />
            <path d="M64 49 H96" stroke="#8DBF9F" strokeWidth="1.3" strokeDasharray="3 3" />
            <rect x="96" y="10" width="48" height="16" rx="6" fill="#101d16" stroke="#8DBF9F" strokeOpacity="0.55" />
            <rect x="96" y="29" width="48" height="16" rx="6" fill="#1F4633" stroke="#8DBF9F" />
            <rect x="96" y="48" width="48" height="16" rx="6" fill="#101d16" stroke="#8DBF9F" strokeOpacity="0.55" />
            <path d="M144 37 H168" stroke="#8DBF9F" strokeWidth="1.5" />
            <circle cx="188" cy="37" r="19" fill="#F7F1DB" fillOpacity="0.08" stroke="#8DBF9F" strokeWidth="1.3" />
            <path d="M180 37 L186 43 L197 31" stroke="#8DBF9F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}

        {category === "AI Agents" && (
          <svg viewBox="0 0 220 74" className="w-full h-auto" fill="none" aria-hidden="true">
            <rect x="10" y="20" width="52" height="34" rx="8" fill="#101d16" stroke="#F7F1DB" strokeOpacity="0.4" />
            <line x1="20" y1="33" x2="52" y2="33" stroke="#F7F1DB" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
            <line x1="20" y1="42" x2="42" y2="42" stroke="#8DBF9F" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
            <path d="M62 37 H86" stroke="#8DBF9F" strokeWidth="1.5" />
            <rect x="86" y="13" width="48" height="48" rx="14" fill="#1F4633" stroke="#8DBF9F" strokeWidth="1.6" />
            <path d="M110 24 L113.5 33.5 L123 37 L113.5 40.5 L110 50 L106.5 40.5 L97 37 L106.5 33.5 Z" fill="#F7F1DB" />
            <path d="M134 37 H158" stroke="#8DBF9F" strokeWidth="1.5" />
            <rect x="158" y="10" width="52" height="16" rx="5" fill="#101d16" stroke="#8DBF9F" strokeOpacity="0.8" />
            <rect x="158" y="29" width="52" height="16" rx="5" fill="#101d16" stroke="#F7F1DB" strokeOpacity="0.3" />
            <rect x="158" y="48" width="52" height="16" rx="5" fill="#101d16" stroke="#F7F1DB" strokeOpacity="0.2" />
            <line x1="168" y1="18" x2="200" y2="18" stroke="#8DBF9F" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}

        {category === "Dashboards" && (
          <svg viewBox="0 0 220 74" className="w-full h-auto" fill="none" aria-hidden="true">
            <rect x="10" y="10" width="200" height="54" rx="10" fill="#101d16" stroke="#8DBF9F" strokeOpacity="0.45" />
            <line x1="24" y1="22" x2="72" y2="22" stroke="#F7F1DB" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
            <rect x="28" y="44" width="14" height="10" rx="2" fill="#1F4633" />
            <rect x="48" y="37" width="14" height="17" rx="2" fill="#1F4633" />
            <rect x="68" y="31" width="14" height="23" rx="2" fill="#8DBF9F" fillOpacity="0.7" />
            <rect x="88" y="39" width="14" height="15" rx="2" fill="#1F4633" />
            <rect x="108" y="26" width="14" height="28" rx="2" fill="#8DBF9F" />
            <path d="M138 48 L154 40 L170 43 L192 26" stroke="#F7F1DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="192" cy="26" r="3.5" fill="#8DBF9F" />
          </svg>
        )}

        {!compact && labels.length > 0 && (
          <div className="flex items-center justify-center gap-1.5 flex-wrap">
            {labels.map((label, i) => (
              <React.Fragment key={label}>
                <span className="text-[9px] font-mono font-semibold text-[#F7F1DB]/75 tracking-tight">
                  {label}
                </span>
                {i < labels.length - 1 && (
                  <span className="text-[9px] text-[#8DBF9F]/80">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
