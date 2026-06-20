"use client";

import { useState, useEffect, useRef, FormEvent } from "react";
import PageHero from "@/components/shared/PageHero";
import { industries } from "@/lib/data";
import { Phone, MessageCircle, Mail, MapPin, CheckCircle2, Loader2, ArrowRight, ArrowUpRight, Navigation } from "lucide-react";
import Link from "next/link";

interface ContactCardProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href: string;
  isExternal?: boolean;
}

function ContactCard({ icon: Icon, label, value, href, isExternal = true }: ContactCardProps) {
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="group relative flex items-center justify-between p-5 bg-charcoal/30 border border-glass-border rounded-2xl cursor-pointer hover:border-gold/30 hover:shadow-[0_0_25px_rgba(201,168,76,0.06)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
    >
      <div className="sweep-effect" />
      <div className="flex gap-4 items-center relative z-10">
        <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold flex-shrink-0 group-hover:bg-gold/25 group-hover:border-gold/45 transition-colors">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-[10px] text-gold font-bold uppercase tracking-wider">{label}</h4>
          <p className="text-sm text-signal-white mt-1 group-hover:text-gold transition-colors">{value}</p>
        </div>
      </div>
      <div className="relative z-10 text-gold/30 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
        <ArrowUpRight className="w-4 h-4" />
      </div>
    </a>
  );
}

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [industry, setIndustry] = useState("");

  const formRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("focus") === "inquiry-form" || window.location.hash === "#inquiry-form") {
        setTimeout(() => {
          formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
          nameInputRef.current?.focus();
        }, 400);
      }
    }
  }, []);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Contact", href: "/contact" },
  ];

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value.trim(),
      organization: (form.elements.namedItem("organization") as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem("email") as HTMLInputElement).value.trim(),
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value.trim(),
      industry,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim(),
    };

    if (!industry) {
      setErrorMsg("Please select an industry.");
      setStatus("error");
      return;
    }

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        setErrorMsg(json.error || "Submission failed.");
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  }

  const mapUrl = "https://www.google.com/maps/place/SS+Info+TVe/@13.1069251,80.2064986,17z/data=!3m1!4b1!4m6!3m5!1s0x3a52646bc84bed99:0xd2be5af9b715b710!8m2!3d13.1069251!4d80.2064986!16s%2Fg%2F11hckbfdc1?entry=ttu";
  const waMessage = encodeURIComponent(
    "Hello SS Info TVe, I am interested in exploring television feature opportunities for my organization. I would appreciate more information about the process, coverage, and available options."
  );

  return (
    <div className="bg-obsidian min-h-screen text-signal-white">
      <PageHero
        label="Get Featured"
        title="Your Story Deserves"
        highlight="A Bigger Audience"
        subtitle="Submit your inquiry below or connect with our media team directly to schedule your television broadcast consultation."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-20 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left: Contact Form */}
            <div id="inquiry-form" ref={formRef} className="lg:col-span-7 bg-charcoal/30 border border-glass-border p-8 sm:p-10 rounded-3xl relative">
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold mb-6">
                Inquiry <span className="text-gold-gradient">Form</span>
              </h3>

              {status === "success" ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-6 animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-signal-white">Inquiry Received</h4>
                  <p className="text-sm text-mist max-w-sm mt-2">
                    Our media coordination team will contact you within 24 hours to schedule your television consultation.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gold mb-2">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        ref={nameInputRef}
                        className="w-full px-5 py-4 bg-obsidian border border-glass-border rounded-xl text-sm text-signal-white placeholder-mist/30 focus:border-gold/50 focus:outline-none transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gold mb-2">Organization</label>
                      <input
                        type="text"
                        name="organization"
                        required
                        className="w-full px-5 py-4 bg-obsidian border border-glass-border rounded-xl text-sm text-signal-white placeholder-mist/30 focus:border-gold/50 focus:outline-none transition-colors"
                        placeholder="Company Name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gold mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        required
                        className="w-full px-5 py-4 bg-obsidian border border-glass-border rounded-xl text-sm text-signal-white placeholder-mist/30 focus:border-gold/50 focus:outline-none transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gold mb-2">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        className="w-full px-5 py-4 bg-obsidian border border-glass-border rounded-xl text-sm text-signal-white placeholder-mist/30 focus:border-gold/50 focus:outline-none transition-colors"
                        placeholder="98765 43210"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gold mb-2">Target Industry</label>
                    <select
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      required
                      className="w-full px-5 py-4 bg-obsidian border border-glass-border rounded-xl text-xs text-mist focus:border-gold/50 focus:outline-none transition-colors appearance-none cursor-pointer"
                    >
                      <option value="">Select Category</option>
                      {industries.map((ind) => (
                        <option key={ind.slug} value={ind.name}>
                          {ind.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gold mb-2">Your Goals / Message</label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      className="w-full px-5 py-4 bg-obsidian border border-glass-border rounded-xl text-sm text-signal-white placeholder-mist/30 focus:border-gold/50 focus:outline-none transition-colors resize-none"
                      placeholder="Describe what you would like to showcase on television..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-gold-gradient text-obsidian text-sm font-bold uppercase tracking-widest rounded-xl hover:shadow-lg hover:shadow-gold/25 transition-all disabled:opacity-50"
                  >
                    {status === "loading" ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        Submit Inquiry <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  {status === "error" && (
                    <p className="text-red-500 text-xs font-semibold text-center mt-4">
                      {errorMsg}
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Right: Direct Gateways & Map */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              
              {/* Premium contact info cards */}
              <div className="space-y-4">
                <ContactCard
                  icon={MapPin}
                  label="Office Location"
                  value="Villivakkam, Chennai, Tamil Nadu"
                  href={mapUrl}
                />

                <ContactCard
                  icon={Mail}
                  label="Email Address"
                  value="ssinfotve@gmail.com"
                  href="mailto:ssinfotve@gmail.com"
                  isExternal={false}
                />

                <ContactCard
                  icon={MessageCircle}
                  label="WhatsApp Gate"
                  value="+91 98415 63783"
                  href={`https://wa.me/919841563783?text=${waMessage}`}
                />

                <ContactCard
                  icon={Phone}
                  label="Phone Consultation"
                  value="+91 98415 63783"
                  href="tel:+919841563783"
                  isExternal={false}
                />
              </div>

              {/* Option B: Premium Location Card */}
              <div className="relative aspect-video lg:aspect-[4/3] rounded-3xl overflow-hidden border border-glass-border bg-charcoal/30 flex flex-col justify-between p-6 sm:p-8 shadow-2xl group">
                {/* Background Grid Pattern SVG */}
                <div className="absolute inset-0 z-0 opacity-10 group-hover:scale-105 group-hover:opacity-15 transition-all duration-700 pointer-events-none">
                  <svg width="100%" height="100%" className="text-gold">
                    <defs>
                      <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#mapGrid)" />
                    {/* Abstract road lines */}
                    <path d="M 50 0 C 120 100, 200 180, 400 200" fill="none" stroke="currentColor" strokeWidth="3" />
                    <path d="M 0 100 Q 150 120, 300 300" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="200" cy="180" r="8" fill="currentColor" className="animate-ping" />
                    <circle cx="200" cy="180" r="4" fill="currentColor" />
                  </svg>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent z-10" />

                {/* Card Title / Header */}
                <div className="relative z-20">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/20 px-2.5 py-1 rounded-full">
                    Headquarters
                  </span>
                </div>

                {/* Location details & CTA */}
                <div className="relative z-20 space-y-4">
                  <div>
                    <h4 className="text-lg font-bold text-signal-white font-[family-name:var(--font-playfair)]">
                      SS Info TVe
                    </h4>
                    <p className="text-xs text-mist mt-1 leading-relaxed max-w-sm">
                      Villivakkam, Chennai, Tamil Nadu - 600049, India
                    </p>
                  </div>

                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold-gradient text-obsidian text-xs font-bold uppercase tracking-wider rounded-xl hover:shadow-lg hover:shadow-gold/20 hover:scale-[1.02] transition-all"
                  >
                    <Navigation className="w-3.5 h-3.5 fill-obsidian" /> Open in Google Maps
                  </a>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Careers Section Gateway (since careers is only in footer and contact page now) */}
      <section className="py-16 bg-charcoal border-t border-glass-border">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-signal-white">Interested in joining SS Info TVe?</h3>
            <p className="text-mist text-xs mt-1">Explore job openings in production, scriptwriting, and business development.</p>
          </div>
          <Link
            href="/careers"
            className="flex items-center gap-2 px-6 py-2.5 bg-gold/10 border border-gold/25 text-gold text-xs font-bold uppercase tracking-wider rounded-full hover:bg-gold/20 transition-all duration-300"
          >
            View Career Opportunities
          </Link>
        </div>
      </section>
    </div>
  );
}
