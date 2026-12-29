/**
 * Projects gallery: every client as a card, filtered by market and sector.
 * Clients are defined in data/clients.ts.
 */
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  clients,
  featured,
  sectors,
  type ClientCase,
  type Market,
  type Sector,
} from "@/data/clients";
import CaseStudyDetail, { MetricGrid } from "./CaseStudyDetail";
import ClientLogo from "./ClientLogo";
import { whatsappUrl } from "@/data/contact";
import SummerFunProject from "./SummerFunProject";
import HOMZEventsProject from "./HOMZEventsProject";
import FashionCampaigns from "./FashionCampaigns";
import BeautyEcommerce from "./BeautyEcommerce";
import { t } from "@/i18n";

const markets: Market[] = ["Kuwait", "Saudi", "Egypt"];
const customViews = {
  summer: SummerFunProject,
  homz: HOMZEventsProject,
  fashion: FashionCampaigns,
  beauty: BeautyEcommerce,
};

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
        active
          ? "bg-[oklch(0.72_0.16_200)]/15 border-[oklch(0.72_0.16_200)]/40 text-[oklch(0.72_0.16_200)]"
          : "glass-card text-foreground hover:border-[oklch(0.72_0.16_200)]/30"
      }`}
    >
      {children}
    </button>
  );
}

function ClientDetail({ client }: { client: ClientCase }) {
  if (!client.view) return <CaseStudyDetail client={client} />;
  const View = customViews[client.view];
  return (
    <>
      {client.latest && (
        <div className="glass-card rounded-2xl p-6 md:p-8">
          <p className="text-xs text-[oklch(0.85_0.12_85)] mb-4">
            {t("Latest results:")} {client.latest.period}
          </p>
          <MetricGrid metrics={client.latest.metrics} />
        </div>
      )}
      <View />
    </>
  );
}

export default function ProjectsGallery() {
  const [market, setMarket] = useState<Market | null>(null);
  const [sector, setSector] = useState<Sector | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const detailRef = useRef<HTMLDivElement>(null);

  const inMarket = (client: ClientCase) => !market || client.market === market;
  const matching = clients.filter(
    client => inMarket(client) && (!sector || client.sector === sector)
  );
  // Without a filter, start with the strongest clients only.
  const canToggle = !market && !sector;
  const visible =
    canToggle && !showAll ? matching.slice(0, featured.length) : matching;
  const visibleSectors = sectors.filter(item =>
    clients.some(client => inMarket(client) && client.sector === item.id)
  );
  const active = visible.find(client => client.id === activeId);

  const chooseMarket = (next: Market | null) => {
    setMarket(next);
    setSector(null);
    setActiveId(null);
  };
  const chooseSector = (next: Sector | null) => {
    setSector(next);
    setActiveId(null);
  };
  const open = (id: string) => {
    setActiveId(id);
    requestAnimationFrame(() =>
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
  };

  return (
    <section className="py-20 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 gold-line" />
      <div className="container">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2
            className="text-4xl md:text-5xl text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t("Clients &")}{" "}
            <span className="text-[oklch(0.85_0.12_85)]">{t("Results")}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base">
            {t(
              "A selection of my strongest results. Open a client to see the numbers, or pick your market and sector."
            )}
          </p>
        </motion.div>

        <div
          className="flex flex-wrap justify-center gap-2 mb-4"
          role="group"
          aria-label={t("Filter by market")}
        >
          <FilterButton active={!market} onClick={() => chooseMarket(null)}>
            {t("All markets")}
          </FilterButton>
          {markets.map(item => (
            <FilterButton
              key={item}
              active={market === item}
              onClick={() => chooseMarket(item)}
            >
              {t(item)}
            </FilterButton>
          ))}
        </div>
        <div
          className="flex flex-wrap justify-center gap-2 mb-10"
          role="group"
          aria-label={t("Filter by sector")}
        >
          <FilterButton active={!sector} onClick={() => chooseSector(null)}>
            {t("All sectors")}
          </FilterButton>
          {visibleSectors.map(item => (
            <FilterButton
              key={item.id}
              active={sector === item.id}
              onClick={() => chooseSector(item.id)}
            >
              {item.label}
            </FilterButton>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {visible.map((client, index) => {
            const headline = client.latest?.metrics[0] ?? client.metrics[0];
            return (
              <motion.button
                key={client.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
                type="button"
                aria-expanded={active?.id === client.id}
                onClick={() => open(client.id)}
                className={`rounded-xl p-4 md:p-5 text-start flex flex-col border transition-colors ${
                  active?.id === client.id
                    ? "bg-[oklch(0.72_0.16_200)]/15 border-[oklch(0.72_0.16_200)]/40"
                    : "glass-card hover:border-[oklch(0.72_0.16_200)]/40"
                }`}
              >
                <ClientLogo client={client} className="w-14 h-14 mb-3" />
                <span className="text-xs text-[oklch(0.72_0.16_200)]">
                  {t(client.market)}
                </span>
                <span className="text-white font-semibold mt-1">
                  {client.name}
                </span>
                <span className="text-xs text-muted-foreground mb-4">
                  {client.category}
                </span>
                <span
                  className="mt-auto text-2xl font-bold text-[oklch(0.85_0.12_85)]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {headline.value}
                </span>
                <span className="text-xs text-muted-foreground">
                  {headline.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {canToggle && (
          <div className="text-center mt-8">
            <button
              type="button"
              aria-expanded={showAll}
              onClick={() => {
                setShowAll(!showAll);
                setActiveId(null);
              }}
              className="px-6 py-3 rounded-xl font-semibold border border-[oklch(0.72_0.16_200)]/50 text-[oklch(0.72_0.16_200)] hover:bg-white/5 transition-colors"
            >
              {showAll
                ? t("Show top clients only")
                : t("Show all 30 clients").replace(
                    "30",
                    String(clients.length)
                  )}
            </button>
          </div>
        )}

        <div ref={detailRef} className="scroll-mt-20">
          {active && (
            <div className="pt-10">
              <ClientDetail key={active.id} client={active} />
            </div>
          )}
        </div>

        <motion.div
          className="glass-card teal-glow rounded-2xl mt-10 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-start"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="text-white text-xl font-semibold">
              {t("Want results like these for your business?")}
            </p>
            <p className="text-muted-foreground mt-1">
              {t(
                "Send me your business and goal. I'll tell you where to start."
              )}
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-[oklch(0.72_0.16_200)] to-[oklch(0.78_0.13_85)] text-[oklch(0.14_0.05_250)] hover:opacity-90 transition-opacity"
          >
            {t("Message me on WhatsApp")}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
