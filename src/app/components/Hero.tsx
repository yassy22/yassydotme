"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export default function StudioPage() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });
  const y = useTransform(scrollYProgress, [0, 0.62], ["0vh", "22vh"]);
  const fade = useTransform(scrollYProgress, [0.12, 0.56], [1, 0]);
  const reveal = useTransform(scrollYProgress, [0.46, 0.73], [0, 1]);
  const hint = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  return (
    <div ref={wrapperRef} data-nav="light" className="h-[185svh] bg-[#FCFAF6] text-[#101010]">
      <div className="sticky top-0 h-[100svh] overflow-hidden px-4 flex flex-col items-center justify-center">
        {/* Nom */}
        <motion.div
          className="w-full text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1
            className="uppercase leading-none font-black"
            style={{
              fontSize: "min(11.5vw, 18svh, 184px)",
              letterSpacing: "-0.02em",
              fontFamily: "'Arial Black', 'Arial', sans-serif",
              lineHeight: 0.88,
            }}
          >
            YASMINE
          </h1>
          <h1
            className="uppercase leading-none font-black"
            style={{
              fontSize: "min(11.5vw, 18svh, 184px)",
              letterSpacing: "-0.02em",
              fontFamily: "'Arial Black', 'Arial', sans-serif",
              lineHeight: 0.88,
            }}
          >
            YAHYE ADEN
          </h1>
        </motion.div>


        <div className="relative mt-[6svh] w-full h-[32svh]">
          <motion.div style={{ opacity: fade }} className="absolute inset-0 flex justify-between items-start md:px-4 font-black text-[3.2vw] leading-none tracking-tight">
            <span>A VISUAL</span>
            <motion.video
              aria-hidden="true"
              src="/video/V1.mp4"
              autoPlay={!reduce}
              muted loop playsInline
              className="absolute left-[28%] w-[44%] md:left-[35%] md:w-[30%] max-h-[30svh] object-contain grayscale"
              style={{ y: reduce ? 0 : y }}
            />
            <span>DESIGNER</span>
          </motion.div>
          <motion.div style={{ opacity: reveal }} className="relative mx-auto max-w-[36em] text-center">
            <p className="text-[clamp(17px,2.1vw,32px)] leading-tight tracking-tight">
              I’m a visual designer based in Belgium. I build brand identities
              that move from packaging to screens.
            </p>
            <p className="mt-4 text-xs uppercase tracking-widest">
              Previously at Momkai, Amsterdam
            </p>
          </motion.div>
        </div>
        <motion.div style={{ opacity: hint }} className="absolute bottom-5 text-[11px] uppercase tracking-widest">
          Scroll down
        </motion.div>
      </div>
    </div>
  );
}
