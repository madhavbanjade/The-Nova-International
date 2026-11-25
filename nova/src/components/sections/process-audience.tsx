"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/button";

type ProcessAudienceProps = {
  eyebrow: string;
  title: string;
  overseasLabel: string;
  japanLabel: string;
  overseasNote: string;
  japanNote: string;
  stepLabels: string[];
  steps: string[];
};

export default function ProcessAudience({ eyebrow, title, overseasLabel, japanLabel, overseasNote, japanNote, stepLabels, steps }: ProcessAudienceProps) {
  const [audience, setAudience] = useState<"overseas" | "japan">("overseas");

  return (
    <section className="bg-light py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-[560px]">
            <p className="eyebrow mb-3 text-[10px]">{eyebrow}</p>
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">{title}</h2>
          </div>
          <div className="flex w-fit rounded-md bg-line p-1 text-[10px]">
        <Button
          type="button"
          variant={audience === "overseas" ? "primary" : "ghost"}
          size="sm"
          aria-pressed={audience === "overseas"}
          onClick={() => setAudience("overseas")}
          className={`h-8 rounded px-3 text-[10px] ${audience === "overseas" ? "bg-white text-blue shadow-sm hover:bg-white" : "text-copy-muted"}`}
        >
          {overseasLabel}
        </Button>
        <Button
          type="button"
          variant={audience === "japan" ? "primary" : "ghost"}
          size="sm"
          aria-pressed={audience === "japan"}
          onClick={() => setAudience("japan")}
          className={`h-8 rounded px-3 text-[10px] ${audience === "japan" ? "bg-white text-blue shadow-sm hover:bg-white" : "text-copy-muted"}`}
        >
          {japanLabel}
        </Button>
      </div>
        </div>
        <div className="relative mt-10">
          <div aria-hidden="true" className="absolute left-3 right-3 top-[11px] hidden h-px bg-blue/25 lg:block" />
          <ol className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
            {steps.map((step, index) => (
              <li key={`${index}-${step}`} className="relative">
                <span className="relative z-10 grid size-6 place-items-center rounded-full border-2 border-blue bg-light text-[9px] font-semibold text-blue">{index + 1}</span>
                <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.14em] text-green">{stepLabels[index]}</p>
                <h3 className="mt-1 font-serif text-sm font-semibold leading-snug text-ink">{step}</h3>
              </li>
            ))}
          </ol>
        </div>
        <p aria-live="polite" className="mt-7 border-l-2 border-green bg-white px-4 py-3 text-xs text-copy-muted">
        {audience === "overseas" ? overseasNote : japanNote}
        </p>
      </div>
    </section>
  );
}
