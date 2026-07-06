import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Github, Linkedin, CheckCircle, AlertCircle } from "lucide-react";
import { personalInfo, socialLinks } from "../data/personalData";

const iconMap = { Github, Linkedin, Send, Mail };
const cell = "rounded-3xl border border-white/[0.03] bg-white/[0.015] backdrop-blur-xl hover:border-orange-500/15 shadow-[0_8px_30px_rgb(0,0,0,0.5)] transition-all duration-500 hover:shadow-[0_8px_30px_rgba(249,115,22,0.04)]";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.trim()) e.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email";
    if (!form.message.trim()) e.message = "Required";
    else if (form.message.length < 10) e.message = "At least 10 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setStatus(null);
    try {
      const text = `New contact:\nName: ${form.name}\nEmail: ${form.email}\nMessage: ${form.message}`;
      const res = await fetch(
        `https://api.telegram.org/bot${import.meta.env.VITE_TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            chat_id: import.meta.env.VITE_TELEGRAM_CHAT_ID,
            text,
          }),
        }
      );
      if (res.ok) {
        setStatus("success");
        window.dispatchEvent(new CustomEvent("contact-success"));
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setStatus(null), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
    setSubmitting(false);
  };

  return (
    <>


      <div className="max-w-7xl mx-auto px-6 pt-28 pb-20 space-y-4 relative z-10">

        {/* Header bento */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`${cell} p-8 md:p-12`}
        >
          <p className="text-xs text-orange-400 font-mono uppercase tracking-widest font-semibold mb-3">
            Inquiries
          </p>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Get in Touch
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed mt-4 max-w-xl font-light">
            Have a project in mind or want to collaborate? Fill out the form, and I'll typically respond within 24 hours.
          </p>
        </motion.div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-2 gap-4">

          {/* Info Details */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.5 }}
            className={`${cell} p-8 flex flex-col justify-between`}
          >
            <div className="space-y-6">
              {/* Email */}
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/[0.01] border border-white/[0.04] flex items-center justify-center group-hover:border-orange-400/30 group-hover:bg-orange-500/10 transition-all duration-300 flex-shrink-0">
                  <Mail size={16} className="text-slate-400 group-hover:text-orange-400 transition-colors" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mb-0.5">Email</p>
                  <p className="text-slate-300 text-sm group-hover:text-white transition-colors break-all font-light">
                    {personalInfo.email}
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.01] border border-white/[0.04] flex items-center justify-center flex-shrink-0">
                  <MapPin size={16} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mb-0.5">Location</p>
                  <p className="text-slate-300 text-sm font-light">{personalInfo.location}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-12 pt-8 border-t border-white/[0.03]">
              <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mb-4">
                Social accounts
              </p>
              <div className="flex gap-2.5">
                {socialLinks.map((s) => {
                  const Icon = iconMap[s.icon];
                  return (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className="w-10 h-10 rounded-xl bg-white/[0.01] border border-white/[0.03] flex items-center justify-center text-slate-500 hover:text-white hover:border-white/10 transition-all duration-300 hover:scale-105"
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Form wrapper */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.5 }}
            className={`${cell} p-8`}
          >
            {/* Status alerts */}
            {status === "success" && (
              <div className="flex items-center gap-2.5 p-4 mb-6 rounded-xl border border-amber-500/20 text-amber-400 text-sm bg-amber-950/10 backdrop-blur-md">
                <CheckCircle size={15} />
                Message delivered successfully!
              </div>
            )}
            {status === "error" && (
              <div className="flex items-center gap-2.5 p-4 mb-6 rounded-xl border border-red-500/20 text-red-400 text-sm bg-red-950/10 backdrop-blur-md">
                <AlertCircle size={15} />
                Delivery failed. Please try again.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-[10px] text-slate-500 font-mono uppercase tracking-wider mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.01] border text-white text-sm placeholder-slate-600 focus:outline-none focus:border-orange-500/40 focus:bg-white/[0.02] focus:shadow-[0_0_12px_rgba(249,115,22,0.05)] transition-all ${
                    errors.name ? "border-red-500/40" : "border-white/[0.04]"
                  }`}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1 font-mono">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-[10px] text-slate-500 font-mono uppercase tracking-wider mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.01] border text-white text-sm placeholder-slate-600 focus:outline-none focus:border-orange-500/40 focus:bg-white/[0.02] focus:shadow-[0_0_12px_rgba(249,115,22,0.05)] transition-all ${
                    errors.email ? "border-red-500/40" : "border-white/[0.04]"
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1 font-mono">{errors.email}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-[10px] text-slate-500 font-mono uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Describe your project details..."
                  maxLength={500}
                  className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.01] border text-white text-sm placeholder-slate-600 focus:outline-none focus:border-orange-500/40 focus:bg-white/[0.02] focus:shadow-[0_0_12px_rgba(249,115,22,0.05)] transition-all resize-none ${
                    errors.message ? "border-red-500/40" : "border-white/[0.04]"
                  }`}
                />
                <div className="flex justify-between mt-1">
                  <span>
                    {errors.message && (
                      <p className="text-red-500 text-xs font-mono">{errors.message}</p>
                    )}
                  </span>
                  <p className="text-slate-600 text-[10px] font-mono">{form.message.length}/500</p>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className={`w-full py-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                  submitting
                    ? "bg-white/5 border border-white/5 text-slate-500 cursor-not-allowed"
                    : "bg-gradient-to-r from-orange-500 to-amber-400 text-black hover:scale-[1.01] hover:shadow-[0_4px_20px_rgba(249,115,22,0.2)] font-bold cursor-pointer"
                }`}
              >
                {submitting ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-slate-600 border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Contact;
