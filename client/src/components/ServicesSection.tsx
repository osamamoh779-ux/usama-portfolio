/** Services: short cards, in the words clients search for. */
import { motion } from "framer-motion";
import {
  BarChart3,
  Clapperboard,
  Instagram,
  MessageCircle,
  Search,
  Target,
} from "lucide-react";
import { whatsappUrl } from "@/data/contact";
import { localize, t } from "@/i18n";

const services = localize([
  {
    icon: Instagram,
    title: "Instagram & Facebook Ads",
    description:
      "Meta campaigns for messages, bookings and sales, from setup to reporting.",
  },
  {
    icon: Search,
    title: "Google Ads",
    description:
      "Show up on Google Search and YouTube when people look for your service.",
  },
  {
    icon: Clapperboard,
    title: "TikTok & Snapchat Ads",
    description:
      "Video campaigns for reach and sales, made for Gulf audiences.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Campaigns",
    description: "Ads that open a direct chat with an interested customer.",
  },
  {
    icon: Target,
    title: "Targeting & Retargeting",
    description:
      "Reach the people closest to buying, then bring back those who didn't finish.",
  },
  {
    icon: BarChart3,
    title: "Optimization & Scaling",
    description: "Track cost per result, stop what's weak and scale what wins.",
  },
]);

export default function ServicesSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 gold-line" />

      <div className="container">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p
            className="text-[oklch(0.72_0.16_200)] text-lg mb-2 italic"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t("Services")}
          </p>
          <div>
            <h2
              className="text-3xl md:text-4xl text-white mb-4 leading-snug"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {t("Media Buyer in Kuwait & the Gulf")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t(
                "I run paid ads for clinics, stores and companies in Kuwait, Saudi Arabia and Egypt with one clear goal: customers and messages at a sensible cost."
              )}
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="glass-card rounded-xl p-5 flex items-start gap-4 hover:border-[oklch(0.72_0.16_200)]/40 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
            >
              <div className="shrink-0 w-11 h-11 rounded-xl bg-[oklch(0.72_0.16_200)]/15 flex items-center justify-center border border-[oklch(0.78_0.13_85)]/20">
                <service.icon className="w-5 h-5 text-[oklch(0.72_0.16_200)]" />
              </div>
              <div>
                <h3
                  className="text-white font-semibold text-lg leading-snug"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-[oklch(0.72_0.16_200)] to-[oklch(0.78_0.13_85)] text-[oklch(0.14_0.05_250)] font-semibold hover:opacity-90 transition-opacity"
          >
            {t("Start your campaign on WhatsApp")}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
