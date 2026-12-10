"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

export default function AcademicTimeline({ stages }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = stages[activeIdx];

  return (
    <div className="mt-12">
      {/* Horizontal Timeline Selector */}
      <div className="grid border-y border-brand-border md:grid-cols-3">
        {stages.map((stage, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`group relative flex flex-col items-start px-6 py-6 text-left transition-colors md:border-r md:last:border-r-0 border-brand-border ${
                active ? "bg-brand-charcoal text-white" : "bg-white text-brand-charcoal hover:bg-brand-ivory"
              }`}
            >
              <span
                className={`text-[11px] font-bold uppercase tracking-[0.22em] ${
                  active ? "text-brand-amber-bright" : "text-brand-crimson"
                }`}
              >
                0{idx + 1} — {stage.subtitle}
              </span>
              <span className="font-display mt-2 text-xl font-bold tracking-tight">
                {stage.title}
              </span>
              {active && (
                <motion.span
                  layoutId="academic-active-bar"
                  className="absolute inset-x-0 bottom-0 h-1 bg-brand-crimson"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Stage Editorial Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="grid items-stretch border-b border-brand-border bg-brand-ivory lg:grid-cols-12"
        >
          <div className="relative min-h-[320px] lg:col-span-6 lg:min-h-[440px]">
            <Image
              src={current.image}
              alt={current.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-crimson">
                {current.subtitle}
              </p>
              <h3 className="font-display heading-sub mt-3 font-extrabold text-brand-charcoal">
                {current.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-brand-slate">
                {current.description}
              </p>

              <div className="mt-7 border-t border-brand-border pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-charcoal">
                  Core Learning Focus
                </p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {current.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2.5 text-sm text-brand-slate">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-crimson" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <Link
                href="/academics"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-crimson hover:text-brand-crimson-dark"
              >
                <span>Explore Full Curriculum Approach</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
