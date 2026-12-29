/**
 * Navbar - Gulf Elegance Design
 * Sticky navigation with glassmorphism effect
 */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Languages, Menu, X } from "lucide-react";
import { otherLanguage, t } from "@/i18n";

const navLinks = [
  { label: "Results", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.12_0.01_260)]/90 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <img
            src={`${import.meta.env.BASE_URL}assets/logo-um_dee3d394.png`}
            alt="UM"
            className="w-8 h-8"
          />
          <span
            className="text-white font-semibold hidden sm:block"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t("Usama Mohamed")}
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-[oklch(0.72_0.16_200)] transition-colors"
            >
              {t(link.label)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href={otherLanguage.href}
            lang={otherLanguage.lang}
            hrefLang={otherLanguage.lang}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border border-[oklch(0.78_0.13_85)]/60 text-[oklch(0.85_0.12_85)] hover:bg-white/5 transition-colors"
          >
            <Languages size={16} aria-hidden="true" />
            {otherLanguage.label}
          </a>
          {/* Mobile toggle */}
          <button
            className="md:hidden text-white"
            aria-label={t("Menu")}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden bg-[oklch(0.12_0.01_260)]/95 backdrop-blur-xl border-b border-white/5"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="container py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-foreground hover:text-[oklch(0.72_0.16_200)] transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {t(link.label)}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
