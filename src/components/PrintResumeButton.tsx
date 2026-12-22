"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#050409] hover:bg-[#1F4633] text-[#F7F1DB] text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer print:hidden"
    >
      <Printer className="w-3.5 h-3.5" aria-hidden="true" />
      <span>Save as PDF</span>
    </button>
  );
}
