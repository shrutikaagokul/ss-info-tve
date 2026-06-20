"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";

import { usePathname } from "next/navigation";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Industries", href: "/industries" },
  { label: "Networks", href: "/networks" },
  { label: "Process", href: "/process" },
  { label: "Featured", href: "/featured" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [showLogo, setShowLogo] = useState(!isHome);

  useEffect(() => {
    if (!isHome) {
      setShowLogo(true);
      return;
    }

    const transitionStarted = sessionStorage.getItem("intro_started") === "true";
    if (transitionStarted) {
      setShowLogo(true);
      return;
    }

    const handleTransition = () => {
      setShowLogo(true);
      sessionStorage.setItem("intro_started", "true");
    };

    window.addEventListener("intro-start-transition", handleTransition);
    return () => window.removeEventListener("intro-start-transition", handleTransition);
  }, [isHome]);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* Scroll Progress Bar */}
      <ScrollProgress />

      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className={`fixed top-4 left-4 right-4 lg:left-8 lg:right-8 xl:left-12 xl:right-12 z-50 transition-all duration-500 rounded-2xl border shadow-2xl ${scrolled
            ? "bg-charcoal/95 backdrop-blur-2xl border-gold/25 shadow-black/60"
            : "bg-obsidian/85 backdrop-blur-xl border-glass-border shadow-black/30"
          }`}
        style={{ height: scrolled ? 80 : 96 }}
      >
        <div className="w-full px-6 lg:px-10 h-full flex items-center justify-between">
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-3 group">
            {showLogo && (
              <motion.div
                layoutId="main-logo-container"
                initial={{ opacity: 0, scale: 0.8, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                whileHover={{
                  scale: 1.06,
                  rotate: 2,
                  filter: "brightness(1.12) drop-shadow(0 0 10px rgba(201,168,76,0.4))",
                }}
                whileTap={{ scale: 0.95 }}
                className="relative w-12 h-12 flex-shrink-0"
                transition={{
                  duration: 0.9,
                  ease: [0.25, 1, 0.5, 1],
                  filter: { duration: 0.3 },
                  scale: { duration: 0.3 },
                  rotate: { duration: 0.3 }
                }}
              >
                <Image
                  src="/assets/logo.jpg"
                  alt="SS Info TVE Shield Crest"
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>
            )}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: showLogo ? 1 : 0, x: showLogo ? 0 : -10 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col"
            >
              <span className="text-lg sm:text-xl font-extrabold tracking-wider text-gold-gradient font-[family-name:var(--font-playfair)]">
                SS Info TVe
              </span>
              <span className="text-[8px] uppercase tracking-[0.25em] text-mist font-semibold">
                Television Media Promotion
              </span>
            </motion.div>
          </Link>

          {/* Desktop Nav Links (Expanded Center Container) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: showLogo ? 1 : 0, x: showLogo ? 0 : 20 }}
            transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
            className="hidden lg:flex items-center gap-2.5 bg-obsidian/45 px-5 py-2.5 rounded-full border border-glass-border/70 shadow-[0_0_20px_rgba(0,0,0,0.4)]"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-[10.5px] font-bold tracking-wider uppercase transition-colors group ${
                    isActive ? "text-gold" : "text-mist hover:text-signal-white"
                  }`}
                >
                  {link.label}
                  <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-[1.5px] bg-gold transition-all duration-300 ${
                    isActive ? "w-8" : "w-0 group-hover:w-8"
                  }`} />
                </Link>
              );
            })}
          </motion.div>

          {/* Desktop CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: showLogo ? 1 : 0, x: showLogo ? 0 : 20 }}
            transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
            className="hidden lg:flex"
          >
            <Link
              href="/contact?focus=inquiry-form"
              className="flex items-center gap-2 px-6 py-2.5 bg-gold-gradient text-obsidian text-xs font-bold uppercase tracking-wider rounded-full hover:shadow-lg hover:shadow-gold/25 transition-all duration-300 hover:scale-105"
            >
              Get Featured
            </Link>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: showLogo ? 1 : 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="lg:hidden"
          >
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-10 h-10 flex items-center justify-center text-signal-white z-50"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </motion.div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-obsidian/98 backdrop-blur-2xl flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-6">
              {navLinks.map((link, i) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`text-2xl font-light transition-colors tracking-wide uppercase font-[family-name:var(--font-playfair)] ${
                      isActive ? "text-gold font-semibold" : "text-signal-white hover:text-gold"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/contact?focus=inquiry-form"
                onClick={() => setMobileOpen(false)}
                className="mt-6 px-10 py-3.5 bg-gold-gradient text-obsidian font-bold rounded-full text-md uppercase tracking-wider shadow-lg shadow-gold/20"
              >
                Get Featured
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent">
      <motion.div
        className="h-full bg-gold-gradient"
        style={{ width: `${progress}%` }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
}
