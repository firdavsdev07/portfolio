import { motion } from "framer-motion";
import { personalInfo, experience, education, skills, languages, seo } from "../data/personalData";

const cell = "rounded-3xl border border-white/[0.03] bg-white/[0.015] backdrop-blur-xl hover:border-orange-500/15 shadow-[0_8px_30px_rgb(0,0,0,0.5)] transition-all duration-500 hover:shadow-[0_8px_30px_rgba(249,115,22,0.04)]";

const fade = (i = 0) => ({
  initial: { opacity: 0, y: 15 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay: i * 0.08 },
  viewport: { once: true },
});

const About = () => {
  return (
    <>
      <div className="max-w-7xl mx-auto px-6 pt-28 pb-20 space-y-4 relative z-10">

        {/* ── Top Bento: Bio Intro ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`${cell} p-8 md:p-12`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 items-center">
            {/* Left Column: Bio Details */}
            <div>
              <p className="text-xs text-orange-400 font-mono uppercase tracking-widest font-semibold mb-6">
                Who I Am
              </p>
              <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                {personalInfo.name}
              </h1>
              <p className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400 font-medium text-lg mt-2">
                {personalInfo.role}
              </p>
              <p className="text-slate-400 text-base md:text-lg leading-relaxed mt-6 font-light">
                {personalInfo.bio}
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <button
                  onClick={() => {
                    const el = document.getElementById("contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-6 py-3.5 bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-white/10 hover:border-orange-400/30 text-white text-sm font-semibold rounded-xl hover:scale-[1.02] transition-all duration-300 backdrop-blur-md cursor-pointer focus:outline-none"
                >
                  Get in Touch
                </button>
                {personalInfo.resume && (
                  <a
                    href={personalInfo.resume}
                    download
                    className="px-6 py-3.5 bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.05] hover:border-white/10 text-slate-300 hover:text-white text-sm font-semibold rounded-xl transition-all duration-300 backdrop-blur-md flex items-center gap-1.5"
                  >
                    Resume ↓
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Animated Neural Network Vector */}
            <div className="hidden lg:flex items-center justify-center border border-white/[0.03] bg-white/[0.005] rounded-3xl p-8 relative overflow-hidden h-64 group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.03),transparent_60%)]" />
              <svg width="220" height="220" viewBox="0 0 200 200" className="relative z-10 select-none pointer-events-none">
                {/* Central AI node */}
                <circle cx="100" cy="100" r="8" fill="#f97316" />
                <circle cx="100" cy="100" r="18" fill="none" stroke="rgba(249, 115, 22, 0.2)" strokeWidth="1" />
                <circle cx="100" cy="100" r="38" fill="none" stroke="rgba(249, 115, 22, 0.1)" strokeWidth="1" strokeDasharray="3,3" />

                {/* Branch nodes */}
                <g>
                  <line x1="100" y1="100" x2="60" y2="60" stroke="rgba(249,115,22,0.15)" strokeWidth="1" />
                  <line x1="100" y1="100" x2="140" y2="60" stroke="rgba(249,115,22,0.15)" strokeWidth="1" />
                  <line x1="100" y1="100" x2="50" y2="120" stroke="rgba(249,115,22,0.15)" strokeWidth="1" />
                  <line x1="100" y1="100" x2="150" y2="120" stroke="rgba(249,115,22,0.15)" strokeWidth="1" />
                  
                  <circle cx="60" cy="60" r="4.5" fill="#f59e0b" />
                  <circle cx="140" cy="60" r="4.5" fill="#ef4444" />
                  <circle cx="50" cy="120" r="4" fill="#a855f7" />
                  <circle cx="150" cy="120" r="4" fill="#f97316" />
                </g>

                {/* Orbiting particles */}
                <circle cx="100" cy="100" r="62" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  style={{ originX: "100px", originY: "100px" }}
                >
                  <circle cx="162" cy="100" r="3" fill="#f59e0b" />
                </motion.g>
                <motion.g
                  animate={{ rotate: -360 }}
                  transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                  style={{ originX: "100px", originY: "100px" }}
                >
                  <circle cx="38" cy="100" r="2.5" fill="#ef4444" />
                </motion.g>
              </svg>
            </div>
          </div>
        </motion.div>

        {/* ── Experience with Premium Timeline ── */}
        <motion.div {...fade(0)} className={`${cell} p-8 md:p-10`}>
          <p className="text-xs text-orange-400 font-mono uppercase tracking-widest font-semibold mb-10">
            Work Experience
          </p>
          <div className="relative pl-6 md:pl-8 border-l border-white/[0.04] space-y-12">
            {experience.map((e, i) => (
              <div key={i} className="relative group">
                {/* Glowing timeline node */}
                <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full border border-orange-400 bg-[#09090b] shadow-[0_0_8px_rgba(249,115,22,0.5)] group-hover:scale-125 transition-transform duration-300" />
                
                <div className="grid md:grid-cols-[180px_1fr] gap-4 md:gap-8 items-start">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-md bg-orange-500/10 border border-orange-400/20 text-orange-400 text-xs font-mono mb-2">
                      {e.period}
                    </span>
                    <p className="text-slate-500 text-sm font-medium">{e.company}</p>
                  </div>
                  <div>
                    <p className="text-white text-lg font-bold group-hover:text-orange-400 transition-colors">
                      {e.role}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {e.points.map((pt, j) => (
                        <li key={j} className="text-slate-400 text-sm leading-relaxed flex gap-3 font-light">
                          <span className="text-orange-400 font-semibold mt-0.5">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Education & Languages Bento Box ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Education */}
          <motion.div {...fade(1)} className={`${cell} p-8`}>
            <p className="text-xs text-orange-400 font-mono uppercase tracking-widest font-semibold mb-8">
              Education
            </p>
            <div className="space-y-8">
              {education.map((e, i) => (
                <div key={i} className="flex gap-4 items-start group">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(245,158,11,0.5)] flex-shrink-0" />
                  <div>
                    <p className="text-white text-base font-bold group-hover:text-amber-400 transition-colors">
                      {e.degree}
                    </p>
                    <p className="text-slate-400 text-sm mt-1 font-light">{e.school}</p>
                    <span className="inline-block mt-2 text-slate-500 text-xs font-mono">
                      {e.period}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Languages */}
          <motion.div {...fade(2)} className={`${cell} p-8`}>
            <p className="text-xs text-orange-400 font-mono uppercase tracking-widest font-semibold mb-8">
              Languages
            </p>
            <div className="space-y-6">
              {languages.map((l) => {
                let percentage = "40%";
                if (l.level === "Native") percentage = "100%";
                else if (l.level === "C1") percentage = "85%";
                else if (l.level === "B2") percentage = "70%";
                else if (l.level === "B1") percentage = "55%";

                return (
                  <div key={l.lang} className="space-y-2 group">
                    <div className="flex items-center justify-between">
                      <p className="text-white font-medium text-sm group-hover:text-orange-400 transition-colors">
                        {l.lang}
                      </p>
                      <span className="text-slate-500 text-xs font-mono">
                        {l.level}
                      </span>
                    </div>
                    {/* Premium sleek progress bar */}
                    <div className="w-full h-1.5 rounded-full bg-white/[0.03] overflow-hidden border border-white/[0.02]">
                      <div
                        className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all duration-1000"
                        style={{ width: percentage }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* ── Skills Bento ── */}
        <motion.div {...fade(3)} className={`${cell} p-8 md:p-10`}>
          <p className="text-xs text-orange-400 font-mono uppercase tracking-widest font-semibold mb-8">
            Expertise
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skills.map((group) => (
              <div
                key={group.category}
                className="p-6 rounded-3xl border border-white/[0.02] bg-white/[0.005] hover:border-orange-500/10 hover:bg-white/[0.01] hover:shadow-[0_8px_30px_rgba(249,115,22,0.01)] transition-all duration-500 flex flex-col"
              >
                <div className="flex items-center justify-between border-b border-white/[0.04] pb-3 mb-4">
                  <p className="text-white text-sm font-bold tracking-wide">
                    {group.category}
                  </p>
                  <span className="text-[9px] text-slate-600 font-mono">dir</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1.5 rounded-xl text-[10px] font-mono border border-white/[0.03] bg-white/[0.005] text-slate-400 hover:border-orange-500/25 hover:text-orange-400 hover:bg-orange-500/[0.02] hover:scale-105 transition-all duration-300 cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </>
  );
};

export default About;
