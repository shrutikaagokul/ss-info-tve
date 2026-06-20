"use client";

import { useState } from "react";
import PageHero from "@/components/shared/PageHero";
import { careers } from "@/lib/data";
import { Briefcase, MapPin, Clock, ArrowRight, CheckCircle2, Loader2, Sparkles, FileText, Check } from "lucide-react";

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Careers", href: "/careers" },
  ];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    if (selectedJob) {
      formData.set("position", selectedJob);
    }

    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        body: formData,
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        setErrorMsg(json.error || "Submission failed. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch (err) {
      console.error(err);
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  }

  return (
    <div className="bg-obsidian min-h-screen text-signal-white">
      <PageHero
        label="Careers"
        title="Work With Tamil Nadu's Leading"
        highlight="Television Media Promotion Company"
        subtitle="Join a team that helps organizations gain statewide visibility through television features, interviews, media campaigns, and broadcast storytelling."
        breadcrumbs={breadcrumbs}
      />

      {/* 2. Open Positions Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Now Hiring</span>
            <h3 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold mt-2">
              Open <span className="text-gold-gradient">Positions</span>
            </h3>
            <p className="text-xs sm:text-sm text-mist/80 mt-3 font-light">
              Explore opportunities in Business Development, Production, Post Production, and Growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {careers.map((job) => (
              <div
                key={job.slug}
                className="bg-charcoal/30 border border-glass-border p-6 sm:p-8 rounded-2xl relative group hover:border-gold/25 transition-all duration-300 shadow-lg shadow-black/10 flex flex-col justify-between"
              >
                <div className="sweep-effect" />
                
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <h4 className="text-lg font-bold text-signal-white group-hover:text-gold transition-colors">
                      {job.title}
                    </h4>
                    <span className="px-3 py-1 rounded bg-gold/10 border border-gold/20 text-gold text-[9px] font-bold uppercase tracking-wider">
                      {job.department}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs text-mist/80 mb-5">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-gold/75" /> {job.type}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold/75" /> {job.location}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-mist leading-relaxed mb-6 font-light">
                    {job.description}
                  </p>

                  <div className="border-t border-glass-border/60 pt-5">
                    <h5 className="text-[10px] font-bold uppercase tracking-wider text-gold mb-3">Key Requirements</h5>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-mist/90">
                      {job.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check className="w-3.5 h-3.5 text-gold mt-0.5 flex-shrink-0" />
                          <span className="font-light">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-glass-border/35 flex justify-between items-center">
                  <button
                    onClick={() => {
                      setSelectedJob(job.title);
                      const element = document.getElementById("apply-form");
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth", block: "center" });
                      }
                    }}
                    className="flex items-center gap-1.5 text-xs font-bold text-gold hover:text-signal-white transition-colors cursor-pointer"
                  >
                    Apply for this role <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Application Form Section */}
      <section id="apply-form" className="py-24 bg-charcoal/40 border-t border-b border-glass-border/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.015)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-[680px] mx-auto px-6 relative z-10">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Submit Application</span>
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold mt-2">
              Start Your <span className="text-gold-gradient">Journey</span>
            </h3>
          </div>

          <div className="bg-charcoal/50 backdrop-blur-md border border-glass-border p-8 rounded-3xl shadow-xl shadow-black/25">
            {status === "success" ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8 animate-bounce" />
                </div>
                <h4 className="text-lg font-bold text-signal-white">Application Sent</h4>
                <p className="text-xs text-mist mt-3 leading-relaxed font-light">
                  Thank you for applying to SS Info TVe. Our recruitment team will review your profile and get in touch with you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gold mb-1.5">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    className="w-full px-4 py-3 bg-obsidian border border-glass-border rounded-xl text-sm text-signal-white placeholder-mist/30 focus:border-gold/50 focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-gold mb-1.5">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 bg-obsidian border border-glass-border rounded-xl text-sm text-signal-white placeholder-mist/30 focus:border-gold/50 focus:outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-gold mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      className="w-full px-4 py-3 bg-obsidian border border-glass-border rounded-xl text-sm text-signal-white placeholder-mist/30 focus:border-gold/50 focus:outline-none transition-colors"
                      placeholder="98415 63783"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gold mb-1.5">Target Position</label>
                  <div className="relative">
                    <select
                      name="position"
                      value={selectedJob}
                      onChange={(e) => setSelectedJob(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-obsidian border border-glass-border rounded-xl text-xs text-mist focus:border-gold/50 focus:outline-none transition-colors appearance-none cursor-pointer"
                    >
                      <option value="">Select Role</option>
                      {careers.map((job) => (
                        <option key={job.slug} value={job.title}>
                          {job.title}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-mist/60 text-xs">
                      ▼
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-gold mb-1.5">Upload Resume (PDF)</label>
                  <input
                    type="file"
                    name="resume"
                    accept=".pdf"
                    required
                    className="w-full px-4 py-3 bg-obsidian border border-glass-border rounded-xl text-xs text-mist focus:border-gold/50 focus:outline-none transition-colors file:mr-4 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-[9px] file:font-bold file:uppercase file:bg-gold/15 file:text-gold file:cursor-pointer hover:file:bg-gold/25 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-gold-gradient text-obsidian text-xs font-bold uppercase tracking-widest rounded-xl hover:shadow-lg hover:shadow-gold/25 transition-all cursor-pointer mt-2"
                >
                  {status === "loading" ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    "Apply Now"
                  )}
                </button>

                {status === "error" && (
                  <p className="text-red-500 text-xs font-semibold text-center mt-3">
                    {errorMsg}
                  </p>
                )}

                {/* 4. Shortlisted candidates note */}
                <p className="text-[10px] text-mist/50 text-center leading-relaxed mt-4 font-light">
                  Shortlisted candidates will be contacted by our recruitment team for the interview process.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 5. Why Join SS Info TVe? Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.02)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Join the Crew</span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold mt-3">
              Why Join <span className="text-gold-gradient">SS Info TVe?</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                title: "Real TV Productions",
                desc: "Work on real television productions aired across leading television channels."
              },
              {
                title: "Media Industry Experience",
                desc: "Gain hands-on media industry experience using professional broadcast equipment."
              },
              {
                title: "Collaborative Crew",
                desc: "Collaborate directly with creative production, editing, and network broadcast teams."
              },
              {
                title: "Premium Exposure",
                desc: "Gain exposure to leading corporate brands, builders, educational institutions, and hospitals."
              },
              {
                title: "Statewide Impact",
                desc: "Have the opportunity to contribute directly to statewide television features that reach millions."
              }
            ].map((benefit, idx) => (
              <div 
                key={idx} 
                className="group relative bg-charcoal/30 border border-glass-border/70 p-6 rounded-2xl hover:border-gold/30 hover:shadow-[0_0_20px_rgba(201,168,76,0.04)] transition-all duration-300 flex flex-col justify-between"
              >
                <div className="sweep-effect" />
                <div>
                  <span className="text-gold/20 font-mono text-3xl font-bold group-hover:text-gold/80 transition-colors duration-300">
                    0{idx + 1}
                  </span>
                  <h4 className="text-xs font-bold text-signal-white mt-4 mb-2 group-hover:text-gold transition-colors duration-300 uppercase tracking-wide">
                    {benefit.title}
                  </h4>
                </div>
                <p className="text-[11.5px] text-mist leading-relaxed font-light mt-2">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
