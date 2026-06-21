"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function IntroReveal({
  startTransition,
  onStartTransition,
  onComplete,
}: {
  startTransition: boolean;
  onStartTransition: () => void;
  onComplete: () => void;
}) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Multi-stage cinematic timing sequence
    const t0 = setTimeout(() => setStage(1), 500);   // Scene 2: Gold particles/glow appear (0.5s)
    const t1 = setTimeout(() => setStage(2), 1300);  // Scene 3: SVG Outline Tracing starts (1.3s)
    const t2 = setTimeout(() => setStage(3), 2500);  // Scene 4: Crest logo starts to assemble (2.5s)
    const t3 = setTimeout(() => setStage(4), 3400);  // Scene 5: Light sweep passes across (3.4s)
    const t4 = setTimeout(() => setStage(5), 3700);  // Scene 6: Typography "SS Info TVe" fades in (3.7s)
    const t5 = setTimeout(() => setStage(6), 4000);  // Scene 7: Subtitle fades in (4.0s)
    const t6 = setTimeout(() => {
      setStage(7); // Scene 8: Overlapping transition starts
      onStartTransition();
      window.dispatchEvent(new Event("intro-start-transition"));
    }, 4300); // Transition starts at 4.3 seconds
    const t7 = setTimeout(() => {
      setStage(8); // Completed and unmounted
      onComplete();
    }, 5500); // Sequence completes in 5.5 seconds

    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
      clearTimeout(t7);
    };
  }, [onStartTransition, onComplete]);

  // Generate 35 premium gold particles
  const particles = Array.from({ length: 35 });

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: startTransition ? 0 : 1 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className={`fixed inset-0 z-50 bg-obsidian flex flex-col items-center justify-center overflow-hidden ${startTransition ? "pointer-events-none" : "pointer-events-auto"
        }`}
    >
      {/* Background Deep ambient radial gold glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: stage >= 1 && !startTransition ? [0.1, 0.15, 0.1] : 0 }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.12)_0%,transparent_60%)] pointer-events-none"
      />

      {/* Floating gold particles (Scene 2) - fade out at stage 7 */}
      {stage >= 1 && !startTransition && (
        <div className="absolute inset-0 pointer-events-none">
          {particles.map((_, i) => {
            const size = Math.random() * 2 + 1;
            const delay = Math.random() * 2;
            const duration = Math.random() * 3 + 3;
            return (
              <motion.div
                key={i}
                initial={{
                  opacity: 0,
                  x: Math.random() * 80 - 40 + "%",
                  y: "60%",
                  scale: Math.random() * 0.4 + 0.6,
                }}
                animate={{
                  opacity: [0, 0.6, 0.6, 0],
                  y: ["40%", "-30%"],
                  x: ["0%", Math.random() * 30 - 15 + "%"],
                }}
                transition={{
                  duration: duration,
                  repeat: Infinity,
                  delay: delay,
                  ease: "easeOut",
                }}
                className="absolute rounded-full bg-gradient-to-t from-gold-light to-gold blur-[0.5px]"
                style={{
                  width: size,
                  height: size,
                  left: Math.random() * 60 + 20 + "%",
                  top: Math.random() * 60 + 20 + "%",
                }}
              />
            );
          })}
        </div>
      )}

      {/* Main Logo Composition */}
      <div className="relative flex flex-col items-center select-none">
        {/* Shield & Crest Container (Significantly larger) */}
        <div className="relative w-80 h-80 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] flex items-center justify-center">
          {/* Scene 3: SVG Outline Tracing with Neon Gold Glow */}
          {stage >= 2 && stage < 4 && (
            <svg
              viewBox="0 0 300 300"
              className="absolute inset-0 w-full h-full z-10 pointer-events-none"
            >
              <defs>
                <filter id="gold-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {/* Outer Glowing Path */}
              <motion.path
                d="M 150 20 L 260 60 C 260 160 205 230 150 280 C 95 230 40 160 40 60 Z"
                fill="none"
                stroke="#C9A84C"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#gold-glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 0.9, 0.9, 0] }}
                transition={{
                  pathLength: { duration: 1.8, ease: "easeInOut" },
                  opacity: { times: [0, 0.1, 0.8, 1], duration: 2.2 },
                }}
              />
              {/* Inner Core Bright Path */}
              <motion.path
                d="M 150 20 L 260 60 C 260 160 205 230 150 280 C 95 230 40 160 40 60 Z"
                fill="none"
                stroke="#FFF2CC"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 1, 1, 0] }}
                transition={{
                  pathLength: { duration: 1.8, ease: "easeInOut" },
                  opacity: { times: [0, 0.05, 0.8, 1], duration: 2.2 },
                }}
              />
            </svg>
          )}

          {/* Scene 4: Crest logo starts to assemble/fade-in (Unmounts at startTransition to trigger layoutId transition) */}
          {stage >= 3 && !startTransition && (
            <motion.div
              layoutId="main-logo-container"
              initial={{ opacity: 0, scale: 0.7, filter: "blur(12px) brightness(0.3)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px) brightness(1)" }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 z-0"
            >
              <Image
                src="/assets/logo.jpg"
                alt="SS Info TVE Crest"
                fill
                className="object-contain"
                priority
              />

              {/* Scene 5: Gold light sweep overlay */}
              {stage >= 4 && (
                <motion.div
                  initial={{ x: "-100%", opacity: 0 }}
                  animate={{ x: "200%", opacity: [0, 0.8, 0] }}
                  transition={{ duration: 1.4, ease: "easeInOut" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-light/60 to-transparent skew-x-12 z-20 pointer-events-none"
                />
              )}
            </motion.div>
          )}
        </div>

        {/* Scene 6 & 7: Typography Reveal */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: startTransition ? 0 : 1 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="text-center mt-4 z-30 h-24"
        >
          <AnimatePresence>
            {stage >= 5 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <motion.h2
                  initial={{ letterSpacing: "0.15em" }}
                  animate={{ letterSpacing: "0.25em" }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-extrabold text-gold-gradient"
                >
                  SS Info TVe
                </motion.h2>

                {stage >= 6 && (
                  <motion.p
                    initial={{ opacity: 0, letterSpacing: "0.2em" }}
                    animate={{ opacity: 1, letterSpacing: "0.35em" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-[10px] sm:text-xs uppercase text-mist mt-3 font-semibold tracking-[0.35em]"
                  >
                    Television & Digital Media Promotion
                  </motion.p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}
