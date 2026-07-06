import { motion } from "framer-motion";

import {
  Github,
  Linkedin,
  Mail,
  Send,
  ArrowUpRight,
  Download,
} from "lucide-react";
import { personalInfo, socialLinks, projects, seo } from "../data/personalData";

const iconMap = { Github, Linkedin, Send, Mail };
const featured = projects.filter((p) => p.featured);

export default function Home() {
  return (
    <>

      {/* ─── Hero ─── */}
      <section className="min-h-screen flex items-center pt-24 pb-16 relative">
        <div className="max-w-7xl mx-auto px-6 w-full py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 items-center">
            
            {/* Left Column: Hero Content */}
            <div>
              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/20 bg-amber-950/10 backdrop-blur-md mb-8"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
                </span>
                <span className="text-amber-400 text-xs font-mono tracking-wider uppercase">
                  Available for work
                </span>
              </motion.div>

              {/* Name */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05, duration: 0.6 }}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[1.02]"
              >
                Firdavs
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-200 to-amber-400">
                  Normurodov
                </span>
              </motion.h1>

              {/* Role & Location */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="text-slate-400 font-medium text-lg md:text-xl mt-6 tracking-wide flex flex-wrap items-center gap-x-3 gap-y-1"
              >
                <span>{personalInfo.role}</span>
                <span className="text-zinc-700 hidden sm:inline">•</span>
                <span className="text-slate-500 text-base font-normal">{personalInfo.location}</span>
              </motion.p>

              {/* Bio */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5 }}
                className="text-slate-400 text-lg mt-6 leading-relaxed max-w-2xl font-light"
              >
                {personalInfo.bio}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="flex flex-wrap gap-4 mt-10"
              >
                <button
                  onClick={() => {
                    const el = document.getElementById("work");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-8 py-4 bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-white/10 hover:border-orange-400/30 hover:shadow-orange-500/5 hover:scale-[1.02] text-white rounded-2xl font-semibold shadow-lg transition-all duration-300 backdrop-blur-md flex items-center gap-2 group cursor-pointer focus:outline-none"
                >
                  View Work
                  <ArrowUpRight size={16} className="text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById("contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-8 py-4 bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.05] hover:border-white/10 text-slate-300 hover:text-white rounded-2xl font-semibold transition-all duration-300 backdrop-blur-md cursor-pointer focus:outline-none"
                >
                  Get in Touch
                </button>
                <a
                  href={personalInfo.resume}
                  download
                  className="px-6 py-4 text-slate-500 hover:text-slate-300 font-medium transition-colors flex items-center gap-2 group"
                >
                  <Download size={15} className="group-hover:translate-y-0.5 transition-transform" />
                  Resume
                </a>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="flex gap-4 mt-12 pt-8 border-t border-white/[0.04]"
              >
                {socialLinks.map((s) => {
                  const Icon = iconMap[s.icon];
                  return (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="w-11 h-11 rounded-xl bg-white/[0.01] border border-white/[0.03] hover:border-white/10 flex items-center justify-center text-slate-500 hover:text-orange-400 transition-all duration-300 hover:scale-105"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </motion.div>
            </div>

            {/* Right Column: Futuristic Space Bento Cards */}
            <div className="space-y-4">
              {/* Radar Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="rounded-3xl border border-white/[0.03] bg-white/[0.015] backdrop-blur-xl p-6 relative overflow-hidden group hover:border-orange-500/10 hover:shadow-[0_8px_30px_rgba(249,115,22,0.02)] transition-all duration-500"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] text-orange-400 font-mono tracking-widest uppercase">System Radar</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                </div>
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-full border border-orange-500/20 relative flex items-center justify-center flex-shrink-0">
                    <div className="absolute w-8 h-8 rounded-full border border-dashed border-orange-500/30" />
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 border-t border-orange-400 rounded-full"
                    />
                  </div>
                  <div>
                    <p className="text-white text-sm font-bold">Orbit Location</p>
                    <p className="text-slate-400 text-xs font-mono mt-0.5">41.2995° N, 69.2401° E</p>
                    <p className="text-slate-500 text-[10px] font-mono">Tashkent, UZ</p>
                  </div>
                </div>
              </motion.div>

              {/* Telemetry Logs Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="rounded-3xl border border-white/[0.03] bg-white/[0.015] backdrop-blur-xl p-6 relative overflow-hidden group hover:border-orange-500/10 hover:shadow-[0_8px_30px_rgba(249,115,22,0.02)] transition-all duration-500 text-left"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] text-orange-400 font-mono tracking-widest uppercase">Telemetry Logs</span>
                  <span className="text-[9px] text-slate-600">v1.0.8</span>
                </div>
                <div className="text-[11px] space-y-1.5 text-slate-400 font-mono">
                  <p className="text-emerald-400/90">&gt; Solar Core initialized</p>
                  <p className="text-amber-400/90">&gt; Warp Speed scale set to 8.0</p>
                  <p className="text-sky-400/90">&gt; Orbiting 6 celestial spheres</p>
                  <p className="text-slate-500 animate-pulse">&gt; Calibrating asteroid flight path...</p>
                </div>
              </motion.div>

              {/* Core Constellation Tech */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="rounded-3xl border border-white/[0.03] bg-white/[0.015] backdrop-blur-xl p-6 relative overflow-hidden group hover:border-orange-500/10 hover:shadow-[0_8px_30px_rgba(249,115,22,0.02)] transition-all duration-500"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] text-orange-400 font-mono tracking-widest uppercase">Core Thrust</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["NestJS", "Next.js", "PostgreSQL", "MongoDB", "AI Agents"].map((tech) => (
                    <span key={tech} className="px-2.5 py-1.5 rounded-xl text-[10px] font-mono border border-white/[0.04] bg-white/[0.01] text-slate-300 hover:border-orange-500/30 hover:text-white transition-all duration-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── Selected Work ─── */}
      <section className="border-t border-white/[0.03] relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="flex items-center justify-between mb-16">
            <div>
              <p className="text-xs text-orange-400 font-mono uppercase tracking-widest font-semibold mb-2">
                Curated Projects
              </p>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Selected Work
              </h2>
            </div>
            <button
              onClick={() => {
                const el = document.getElementById("work");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-4 py-2 rounded-xl bg-white/[0.01] border border-white/[0.03] hover:border-white/10 text-slate-400 hover:text-white text-sm transition-all cursor-pointer focus:outline-none"
            >
              All projects →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featured.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-3xl border border-white/[0.03] bg-white/[0.015] backdrop-blur-xl p-8 flex flex-col justify-between hover:border-orange-500/25 hover:shadow-[0_8px_30px_rgba(249,115,22,0.03)] transition-all duration-500 hover:scale-[1.01] group relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs text-orange-400/60 font-mono tracking-widest uppercase">
                      Project {String(i + 1).padStart(2, "0")}
                    </span>
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${p.title}`}
                        className="w-8 h-8 rounded-lg bg-white/[0.02] border border-white/[0.04] group-hover:border-orange-400/30 group-hover:bg-orange-500/10 flex items-center justify-center text-slate-400 group-hover:text-orange-400 transition-all duration-300"
                      >
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                  
                  <h3 className="text-white text-xl font-bold group-hover:text-orange-400 transition-colors mb-3">
                    {p.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm leading-relaxed font-light">
                    {p.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-6 pt-6 border-t border-white/[0.03]">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.01] border border-white/[0.03] text-[10px] text-slate-400 font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
