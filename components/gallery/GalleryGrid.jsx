"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

export default function GalleryGrid({ items }) {
  const categories = ["All", ...Array.from(new Set(items.map((item) => item.category)))];
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight")
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      if (e.key === "ArrowLeft")
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, filtered.length]);

  return (
    <div>
      {/* Editorial Filter Bar */}
      <div className="mb-10 flex flex-wrap gap-2 border-b border-brand-border pb-5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setActiveCategory(cat);
              setSelectedIndex(null);
            }}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] transition-all ${
              activeCategory === cat
                ? "bg-brand-crimson text-white"
                : "bg-brand-ivory text-brand-charcoal hover:bg-brand-sand"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Asymmetric Editorial Grid */}
      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item, idx) => {
          const isLead = idx === 0 && activeCategory === "All";
          const isWide = idx === 3 && activeCategory === "All";
          return (
            <motion.button
              layout
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className={`group relative overflow-hidden bg-brand-ink text-left ${
                isLead
                  ? "sm:col-span-2 sm:row-span-2 h-80 sm:h-full sm:min-h-[440px]"
                  : isWide
                  ? "sm:col-span-2 h-64"
                  : "h-64"
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center bg-white text-brand-ink opacity-0 transition-all group-hover:opacity-100">
                <ArrowUpRight className="h-4 w-4" />
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-amber-bright">
                  {item.category}
                </span>
                <h3 className="font-display mt-1 text-base font-bold text-white sm:text-lg">
                  {item.title}
                </h3>
              </div>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && filtered[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setSelectedIndex(null)}
              className="absolute right-5 top-5 border border-white/25 p-2.5 text-white hover:bg-white hover:text-brand-ink"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex - 1 + filtered.length) % filtered.length);
              }}
              className="absolute left-4 border border-white/25 p-3 text-white hover:bg-white hover:text-brand-ink"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              className="relative max-h-[88vh] w-full max-w-5xl bg-brand-ink"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-[72vh] w-full">
                <Image
                  src={filtered[selectedIndex].image}
                  alt={filtered[selectedIndex].title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4 text-white">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-amber-bright">
                    {filtered[selectedIndex].category}
                  </span>
                  <h4 className="font-display text-lg font-bold">
                    {filtered[selectedIndex].title}
                  </h4>
                </div>
                <span className="text-xs text-white/50">
                  {selectedIndex + 1} / {filtered.length}
                </span>
              </div>
            </div>

            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex + 1) % filtered.length);
              }}
              className="absolute right-4 border border-white/25 p-3 text-white hover:bg-white hover:text-brand-ink"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
