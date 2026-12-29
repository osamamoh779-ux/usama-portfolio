/** Headline numbers under the hero. Everything is derived from data/clients.ts. */
import { motion } from "framer-motion";
import { clients, sectors } from "@/data/clients";
import { t } from "@/i18n";

const conversations = clients.reduce(
  (total, client) => total + (client.conversations ?? 0),
  0
);

const stats = [
  {
    value: conversations.toLocaleString("en-US"),
    label: "Messaging conversations",
    sublabel: "Meta Ads · Sep 1 – Dec 29, 2026",
  },
  {
    value: String(clients.length),
    label: "Clients & brands",
    sublabel: t("Across 7 sectors").replace("7", String(sectors.length)),
  },
  { value: "3", label: "Markets", sublabel: "Kuwait · Saudi · Egypt" },
  {
    value: "4",
    label: "Ad platforms",
    sublabel: "Meta · TikTok · Google · Snapchat",
  },
];

export default function StatsStrip() {
  return (
    <section className="py-12" aria-label={t("Key numbers")}>
      <div className="container grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={t(stat.label)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="glass-card teal-glow rounded-xl p-5 text-center"
          >
            <div
              className="text-3xl md:text-4xl font-bold text-[oklch(0.85_0.12_85)]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {stat.value}
            </div>
            <div className="text-sm text-white mt-1">{t(stat.label)}</div>
            <div className="text-xs text-muted-foreground">
              {t(stat.sublabel)}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
