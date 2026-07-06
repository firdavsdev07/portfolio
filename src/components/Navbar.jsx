import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250; // offset for triggers

      for (const link of links) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once initially
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Determine if home page or other section to adjust offset
      const offset = id === "home" ? 0 : 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/[0.03] bg-black/40 backdrop-blur-xl shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => scrollToSection("home")}
            className="text-white font-extrabold tracking-wider text-xl bg-clip-text bg-gradient-to-r from-white via-slate-200 to-orange-400 hover:opacity-90 transition-opacity cursor-pointer focus:outline-none"
          >
            Firdavs.
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1.5">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollToSection(l.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 border cursor-pointer focus:outline-none ${
                  activeSection === l.id
                    ? "bg-white/[0.03] border-white/[0.05] text-orange-400 shadow-[0_4px_12px_rgba(249,115,22,0.03)]"
                    : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/[0.015]"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-10 h-10 rounded-xl bg-white/[0.01] border border-white/[0.03] flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300"
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-white/[0.03] overflow-hidden bg-black/80 backdrop-blur-xl rounded-b-2xl"
            >
              <div className="py-4 px-2 space-y-1">
                {links.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => scrollToSection(l.id)}
                    className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer focus:outline-none ${
                      activeSection === l.id
                        ? "bg-white/[0.03] border border-white/[0.05] text-orange-400"
                        : "border-transparent text-slate-400 hover:text-white"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
