/**
 * Hero Section - Gulf Elegance Design
 * Dark background with teal/gold accents, premium media buyer portfolio
 */
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-10">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={`${import.meta.env.BASE_URL}assets/hero-bg_3836471f.png`}
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[oklch(0.12_0.01_260)]" />
      </div>

      {/* Decorative lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[oklch(0.78_0.13_85)] to-transparent opacity-60" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[oklch(0.72_0.16_200)] to-transparent opacity-40" />

      {/* Content */}
      <div className="relative z-10 container text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Portrait with the UM logo as a badge */}
          <div className="relative w-40 h-40 md:w-52 md:h-52 mx-auto mb-8">
            <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-[oklch(0.72_0.16_200)]/35 to-[oklch(0.78_0.13_85)]/25 blur-2xl" />
            <div className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-br from-[oklch(0.72_0.16_200)] to-[oklch(0.78_0.13_85)]">
              <img
                src={`${import.meta.env.BASE_URL}assets/usama-portrait.webp`}
                alt="Usama Mohamed"
                width={444}
                height={444}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-12 h-12 md:w-14 md:h-14 rounded-full bg-[oklch(0.12_0.01_260)] border border-[oklch(0.78_0.13_85)]/50 flex items-center justify-center">
              <img
                src={`${import.meta.env.BASE_URL}assets/logo-um_dee3d394.png`}
                alt="UM Logo"
                className="w-8 h-8 md:w-9 md:h-9"
              />
            </div>
          </div>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-semibold mb-4 text-white"
          style={{ fontFamily: "'Playfair Display', serif" }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
        >
          Portfolio
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-[oklch(0.78_0.13_85)] mb-2"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
        >
          Usama Mohamed
        </motion.p>

        <motion.p
          className="text-base md:text-lg text-muted-foreground max-w-lg mx-auto mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Media Buyer | Digital Marketing Specialist
          <br />
          <span className="text-[oklch(0.72_0.16_200)]">
            Kuwait, Saudi, GCC & Egypt
          </span>
          <span
            lang="ar"
            dir="rtl"
            className="block mt-2 text-[oklch(0.85_0.12_85)] font-semibold"
          >
            ميديا باير · إعلانات ممولة وسبونسر
          </span>
        </motion.p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#projects"
            className="px-6 py-3 rounded-xl font-semibold bg-[oklch(0.72_0.16_200)] text-black hover:opacity-90 transition-opacity"
          >
            See results
          </a>
          <a
            href="https://wa.me/201013535608"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl font-semibold border border-[oklch(0.78_0.13_85)]/60 text-[oklch(0.85_0.12_85)] hover:bg-white/5 transition-colors"
          >
            WhatsApp
          </a>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="mt-10 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <div className="w-px h-12 bg-gradient-to-b from-[oklch(0.78_0.13_85)] to-transparent" />
          <span className="text-xs text-muted-foreground tracking-widest uppercase">
            Scroll
          </span>
        </motion.div>
      </div>
    </section>
  );
}
