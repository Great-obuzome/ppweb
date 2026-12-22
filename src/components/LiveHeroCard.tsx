"use client";

import React from "react";

interface LiveHeroCardProps {
  className?: string;
}

const stats = [
  { label: "Enriched", value: 28 },
  { label: "Scored", value: 19 },
  { label: "Booked", value: 7 },
];

export function LiveHeroCard({ className = "" }: LiveHeroCardProps) {
  return (
    <div
      className={`w-full sm:w-[312px] rounded-[20px] bg-[#FFFDF6] border border-[#1F4633]/12 px-5 py-4 shadow-[0_12px_36px_rgba(5,4,9,0.06)] select-none ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-[#1F4633]/10">
        <div className="flex items-center gap-2 min-w-0">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1F4633] opacity-55 motion-reduce:hidden" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1F4633]" />
          </span>
          <span className="text-[13px] font-semibold tracking-[-0.01em] text-[#050409] whitespace-nowrap">
            Pipeline, live
          </span>
        </div>
        <span className="text-[11px] font-medium text-[#050409]/60 bg-[#F7F1DB] px-2 py-0.5 rounded-full whitespace-nowrap">
          Sample data
        </span>
      </div>

      {/* Large readable counters — nothing truncated */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col">
            <span className="text-[12px] font-medium text-[#050409]/65 whitespace-nowrap">
              {stat.label}
            </span>
            <span className="text-[28px] leading-[1.15] font-semibold tracking-[-0.03em] text-[#050409] tabular-nums mt-0.5">
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
