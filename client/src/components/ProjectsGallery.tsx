/**
 * Projects gallery: every client as a card, filtered by market and sector.
 * Clients are defined in data/clients.ts.
 */
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  clients,
  sectors,
  type ClientCase,
  type Market,
  type Sector,
} from "@/data/clients";
import CaseStudyDetail, { MetricGrid } from "./CaseStudyDetail";
import ClientLogo from "./ClientLogo";
import SummerFunProject from "./SummerFunProject";
import HOMZEventsProject from "./HOMZEventsProject";
import FashionCampaigns from "./FashionCampaigns";
import BeautyEcommerce from "./BeautyEcommerce";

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
            Latest results: {client.latest.period}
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
  const detailRef = useRef<HTMLDivElement>(null);

  const inMarket = (client: ClientCase) => !market || client.market === market;
  const visible = clients.filter(
    client => inMarket(client) && (!sector || client.sector === sector)
  );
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
            Clients &{" "}
            <span className="text-[oklch(0.85_0.12_85)]">Results</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base">
            Paid media work across Kuwait, Saudi Arabia and Egypt. Pick a market
            or a sector, then open a client to see the numbers.
          </p>
        </motion.div>

        <div
          className="flex flex-wrap justify-center gap-2 mb-4"
          role="group"
          aria-label="Filter by market"
        >
          <FilterButton active={!market} onClick={() => chooseMarket(null)}>
            All markets
          </FilterButton>
          {markets.map(item => (
            <FilterButton
              key={item}
              active={market === item}
              onClick={() => chooseMarket(item)}
            >
              {item}
            </FilterButton>
          ))}
        </div>
        <div
          className="flex flex-wrap justify-center gap-2 mb-10"
          role="group"
          aria-label="Filter by sector"
        >
          <FilterButton active={!sector} onClick={() => chooseSector(null)}>
            All sectors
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
                className={`rounded-xl p-4 md:p-5 text-left flex flex-col border transition-colors ${
                  active?.id === client.id
                    ? "bg-[oklch(0.72_0.16_200)]/15 border-[oklch(0.72_0.16_200)]/40"
                    : "glass-card hover:border-[oklch(0.72_0.16_200)]/40"
                }`}
              >
                <ClientLogo client={client} className="w-14 h-14 mb-3" />
                <span className="text-xs text-[oklch(0.72_0.16_200)]">
                  {client.market}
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

        <div ref={detailRef} className="scroll-mt-20 pt-10">
          {active && <ClientDetail key={active.id} client={active} />}
        </div>
      </div>
    </section>
  );
}
