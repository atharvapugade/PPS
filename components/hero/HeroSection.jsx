"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { schoolConfig } from "@/config/school";

export default function HeroSection() {
  const videoRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.readyState >= 2) {
      setVideoReady(true);
    }
    const playPromise = vid.play?.();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Autoplay fallback handled gracefully by poster image
      });
    }
  }, []);

  return (
    <section className="relative flex min-h-screen items-end overflow-hidden bg-brand-ink pb-16 pt-28 text-white sm:pb-24 lg:items-center lg:pb-0 lg:pt-20">
      {/* Poster Fallback Layer */}
      <div className="absolute inset-0">
        <Image
          src="/images/campus/school-building.jpg"
          alt="Prakash Public School Campus"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Full-Screen Autoplaying School Video Background */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          videoReady ? "opacity-100" : "opacity-0"
        }`}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          onLoadedData={() => setVideoReady(true)}
          poster="/images/campus/school-building.jpg"
          className="h-full w-full scale-[1.01] object-cover object-center"
        >
          <source src="/videos/hero-campus.mp4?v=2" type="video/mp4" />
        </video>
      </div>

      {/* Balanced Editorial Overlays — preserves vivid video on the right while keeping text crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-ink/85 via-brand-ink/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/80 via-transparent to-black/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-brand-crimson/20 via-transparent to-brand-amber/10"
      />

      {/* Refined Architectural Frame Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-10 hidden w-px bg-white/15 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-20 hidden h-px bg-white/15 lg:block"
      />

      {/* Editorial Left-Aligned Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8">
        <div className="max-w-3xl">
          {/* 1. School Branding Label */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-7 flex items-center gap-3.5"
          >
            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-brand-amber-bright bg-white shadow-sm">
              <Image
                src={schoolConfig.logo.src}
                alt={schoolConfig.logo.alt}
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <span className="h-px w-8 bg-brand-amber-bright" />
            <span className="text-xs font-bold uppercase tracking-[0.26em] text-brand-amber-bright">
              Prakash Public School | Ishwarpur
            </span>
          </motion.div>

          {/* 2. Main Headline — Line-by-Line Reveal */}
          <h1 className="font-display heading-hero font-extrabold text-white drop-shadow-sm">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Where Every Mind
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Finds Its{" "}
                <span className="text-brand-amber-bright">Brilliance.</span>
              </motion.span>
            </span>
          </h1>

          {/* 3. Supporting Headline & Description */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-display mt-6 text-lg font-semibold tracking-tight text-white/95 sm:text-xl"
          >
            Learning with Purpose. Growing with Confidence. Building Tomorrow.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.52 }}
            className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base"
          >
            An inspiring environment where knowledge, curiosity, values, and creativity come together to shape the future of every learner.
          </motion.p>

          {/* 4. CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.64 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/admissions#enquiry-form"
              className="group inline-flex items-center gap-2.5 bg-brand-crimson px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-glow transition-all hover:bg-brand-crimson-dark"
            >
              <span>Admissions Enquiry</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center gap-2.5 border border-white/45 bg-black/25 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md transition-all hover:border-white hover:bg-white hover:text-brand-ink"
            >
              <span>Explore Our School</span>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#brand-intro"
        aria-label="Scroll to explore"
        className="absolute bottom-6 right-14 z-10 hidden items-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] text-white/85 transition-colors hover:text-brand-amber-bright lg:flex"
      >
        <span>Scroll to Explore</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex h-8 w-8 items-center justify-center border border-white/35 bg-black/20 backdrop-blur-sm"
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </a>
    </section>
  );
}
