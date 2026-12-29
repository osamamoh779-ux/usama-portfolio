import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ClientCase, Metric } from "@/data/clients";

const asset = (name: string) =>
  `${import.meta.env.BASE_URL}assets/kuwait-egypt/${name}`;

export function MetricGrid({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      {metrics.map(metric => (
        <div
          key={metric.label}
          className="glass-card rounded-xl p-5 text-center teal-glow"
        >
          <div
            className="text-2xl font-bold text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {metric.value}
          </div>
          <div className="text-xs text-[oklch(0.72_0.16_200)] mt-1">
            {metric.label}
          </div>
          <div className="text-xs text-muted-foreground">{metric.sublabel}</div>
        </div>
      ))}
    </div>
  );
}

export default function CaseStudyDetail({ client }: { client: ClientCase }) {
  const activeCase = client;
  const [selectedEvidence, setSelectedEvidence] = useState<number | null>(null);
  const [evidenceZoom, setEvidenceZoom] = useState(false);

  useEffect(() => {
    if (selectedEvidence === null) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedEvidence(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedEvidence]);

  return (
    <>
      <motion.div
        key={activeCase.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="glass-card rounded-2xl p-6 md:p-8 mb-10">
          <div className="grid md:grid-cols-[1fr_2fr] gap-6 mb-8">
            <div>
              {activeCase.logo && (
                <img
                  src={asset(activeCase.logo)}
                  alt={`${activeCase.name} logo`}
                  className="w-24 h-24 object-contain rounded-xl bg-white p-2 mb-4"
                />
              )}
              <p className="text-xs tracking-widest text-[oklch(0.72_0.16_200)] uppercase mb-2">
                {activeCase.market} Market
              </p>
              <h3
                className="text-3xl text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {activeCase.name}
              </h3>
              <p className="text-muted-foreground mt-2">
                {activeCase.category}
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground block text-xs uppercase tracking-wider mb-1">
                  Platforms
                </span>
                <span className="text-foreground">{activeCase.platforms}</span>
              </div>
              <div>
                <span className="text-muted-foreground block text-xs uppercase tracking-wider mb-1">
                  Scope
                </span>
                <span className="text-foreground">{activeCase.scope}</span>
              </div>
            </div>
          </div>
          {activeCase.latest && (
            <>
              <p className="text-xs text-[oklch(0.85_0.12_85)] mb-4">
                Latest results: {activeCase.latest.period}
              </p>
              <MetricGrid metrics={activeCase.latest.metrics} />
            </>
          )}
          {activeCase.period && (
            <p className="text-xs text-muted-foreground mb-4">
              Reporting period: {activeCase.period}
            </p>
          )}
          {activeCase.summary && (
            <p className="text-sm text-foreground leading-relaxed mb-6 max-w-4xl">
              {activeCase.summary}
            </p>
          )}
          <MetricGrid metrics={activeCase.metrics} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: activeCase.evidenceCount }, (_, index) => {
              const evidenceNumber = index + 1;
              const fileName = `${activeCase.prefix}-${evidenceNumber}.${activeCase.extension ?? "png"}`;
              return (
                <motion.button
                  key={fileName}
                  type="button"
                  aria-label={`Open ${activeCase.name} ${activeCase.evidenceLabels?.[index] ?? `evidence ${evidenceNumber}`}`}
                  className="glass-card rounded-xl overflow-hidden group text-left"
                  onClick={() => {
                    setEvidenceZoom(false);
                    setSelectedEvidence(evidenceNumber);
                  }}
                  whileHover={{ y: -3 }}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={asset(fileName)}
                      loading="lazy"
                      alt={`${activeCase.name}: ${activeCase.evidenceLabels?.[index] ?? `campaign evidence ${evidenceNumber}`}`}
                      className="block max-w-full w-auto h-auto mx-auto"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="absolute bottom-3 left-3 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {activeCase.evidenceLabels?.[index] ??
                        `View evidence ${evidenceNumber}`}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedEvidence && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCase.name} campaign evidence`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvidence(null)}
          >
            <motion.div
              className="relative w-full max-w-[96vw] rounded-xl bg-black/80"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={event => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3 pr-16 text-white">
                <span className="text-sm">{activeCase.name}</span>
                <div className="flex items-center gap-3 text-sm">
                  <button
                    type="button"
                    onClick={() => setEvidenceZoom(!evidenceZoom)}
                    aria-label={
                      evidenceZoom
                        ? "Fit full screenshot"
                        : "View screenshot at original size"
                    }
                    className="rounded-lg border border-white/30 px-3 py-2"
                  >
                    {evidenceZoom ? "Fit full image" : "Original size"}
                  </button>
                  <a
                    href={asset(
                      `${activeCase.prefix}-${selectedEvidence}.${activeCase.extension ?? "png"}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    Open image
                  </a>
                </div>
              </div>
              <div className="max-h-[78vh] overflow-auto p-2">
                <img
                  src={asset(
                    `${activeCase.prefix}-${selectedEvidence}.${activeCase.extension ?? "png"}`
                  )}
                  alt={`${activeCase.name} campaign evidence ${selectedEvidence}`}
                  className={
                    evidenceZoom
                      ? "block max-w-none w-auto h-auto"
                      : "block mx-auto w-auto h-auto max-w-full max-h-[74vh] object-contain"
                  }
                />
              </div>
              <button
                type="button"
                aria-label="Close evidence"
                onClick={() => setSelectedEvidence(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/70 text-white text-xl hover:bg-black"
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
