"use client";

import Image from "next/image";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-obsidian">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10 flex-shrink-0">
                <Image
                  src="/assets/logo.jpg"
                  alt="SS Info TVe"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-base font-bold text-gold-gradient font-[family-name:var(--font-playfair)]">
                  SS Info TVe
                </p>
                <p className="text-[8px] uppercase tracking-[0.2em] text-mist font-semibold">
                  Television & Digital Media Promotion
                </p>
              </div>
            </div>
            <p className="text-xs text-mist leading-relaxed mt-3 max-w-[280px]">
              Tamil Nadu&apos;s trusted television & digital media promotion company. Helping organizations gain statewide visibility through premium television features.
            </p>

            {/* Credibility Line */}
            <p className="text-[9.5px] text-gold/75 font-semibold tracking-wide mt-3 max-w-[340px] uppercase">
              20+ Years Experience • 3000+ Episodes Produced
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3 mt-4.5">
              <a
                href="https://www.youtube.com/@ssinfotv"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-gold/25 flex items-center justify-center text-gold hover:text-signal-white hover:border-gold hover:bg-gold/10 hover:shadow-[0_0_15px_rgba(201,168,76,0.2)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/ssinfotve"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-gold/25 flex items-center justify-center text-gold hover:text-signal-white hover:border-gold hover:bg-gold/10 hover:shadow-[0_0_15px_rgba(201,168,76,0.2)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/share/1M3uy83Ku6/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-gold/25 flex items-center justify-center text-gold hover:text-signal-white hover:border-gold hover:bg-gold/10 hover:shadow-[0_0_15px_rgba(201,168,76,0.2)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/ln-gokul-b-59377431a/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-gold/25 flex items-center justify-center text-gold hover:text-signal-white hover:border-gold hover:bg-gold/10 hover:shadow-[0_0_15px_rgba(201,168,76,0.2)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-5">Quick Links</h4>
            <nav className="grid grid-cols-2 gap-x-6 gap-y-2.5 max-w-[240px]">
              {[
                { label: "Home", href: "/" },
                { label: "Industries", href: "/industries" },
                { label: "Networks", href: "/networks" },
                { label: "Process", href: "/process" },
                { label: "Featured", href: "/featured" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Careers", href: "/careers" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-xs text-mist hover:text-gold transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-5">Contact</h4>
            <div className="space-y-3">
              <a
                href="https://www.google.com/maps/place/SS+Info+TVe/@13.1069303,80.2039237,17z/data=!3m1!4b1!4m6!3m5!1s0x3a52646bc84bed99:0xd2be5af9b715b710!8m2!3d13.1069251!4d80.2064986!16s%2Fg%2F11hckbfdc1?entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs text-mist hover:text-gold hover:underline transition-colors duration-200"
              >
                Villivakkam, Chennai, Tamil Nadu
              </a>
              <a
                href="mailto:director@ssinfotve.in"
                className="block text-xs text-mist hover:text-gold hover:underline transition-colors duration-200"
              >
                director@ssinfotve.in
              </a>
              <Link
                href="/contact"
                className="inline-block mt-3 px-5 py-2 bg-gold/10 border border-gold/25 text-gold text-[10px] font-bold uppercase tracking-wider rounded-full hover:bg-gold/20 transition-colors duration-200"
              >
                Get Featured
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Bottom Area */}
        <div className="mt-12 pt-6 border-t border-glass-border/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-[10.5px] text-mist/60 tracking-wide">
            © 2026 SS Info TVe. All Rights Reserved.
          </p>
          <p className="text-[10.5px] text-gold/75 font-semibold tracking-wider uppercase">
            Tamil Nadu&apos;s Trusted Television & Digital Media Promotion Partner.
          </p>
        </div>
      </div>
    </footer>
  );
}
