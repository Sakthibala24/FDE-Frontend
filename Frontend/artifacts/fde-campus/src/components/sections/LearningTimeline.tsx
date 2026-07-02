import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const PHASES = [
  { label: 'Orientation & Discovery',   cols: [1, 3], row: 1, months: 'Month 1–2' },
  { label: 'Technical Core Labs',       cols: [2, 5], row: 2, months: 'Month 2–5' },
  { label: 'Business & Consulting',     cols: [3, 6], row: 3, months: 'Month 3–6' },
  { label: 'Simulated Projects',        cols: [5, 8], row: 4, months: 'Month 5–8' },
  { label: 'Client Residency',          cols: [7, 9], row: 5, months: 'Month 7–9' },
  { label: 'Capstone & Certification',  cols: [9, 10], row: 6, months: 'Month 9' },
];

const TOTAL_COLS = 9;

export function LearningTimeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-32 bg-[#0F0F10]">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <h2 className="text-primary font-semibold tracking-wide uppercase mb-3">Program Structure</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Program Timeline</h3>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A carefully sequenced 9-month journey from discovery to certified deployment.
          </p>
        </motion.div>

        {/* Month labels */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-16 mb-4 hidden md:grid"
          style={{ gridTemplateColumns: `repeat(${TOTAL_COLS}, 1fr)` }}
        >
          {Array.from({ length: TOTAL_COLS }).map((_, i) => (
            <div key={i} className="text-center text-xs text-muted-foreground font-semibold uppercase tracking-widest">
              M{i + 1}
            </div>
          ))}
        </motion.div>

        {/* Gantt grid */}
        <div className="relative hidden md:block rounded-2xl overflow-hidden border border-border/30 bg-black/30 backdrop-blur-sm">
          {/* Dashed vertical column lines */}
          <div
            className="absolute inset-0 grid pointer-events-none"
            style={{ gridTemplateColumns: `repeat(${TOTAL_COLS}, 1fr)` }}
          >
            {Array.from({ length: TOTAL_COLS }).map((_, i) => (
              <div
                key={i}
                className="border-r border-dashed border-white/10"
                style={{ height: '100%' }}
              />
            ))}
          </div>

          {/* Phase rows */}
          <div className="relative py-4 flex flex-col gap-2 px-0">
            {PHASES.map((phase, i) => {
              const colStart = phase.cols[0];
              const colEnd   = phase.cols[1];
              const colSpan  = colEnd - colStart;

              const leftPct  = ((colStart - 1) / TOTAL_COLS) * 100;
              const widthPct = (colSpan / TOTAL_COLS) * 100;

              return (
                <div key={i} className="relative h-14 flex items-center">
                  <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={inView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                    transition={{ duration: 0.55, delay: 0.3 + i * 0.12, ease: 'easeOut' }}
                    style={{
                      position: 'absolute',
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      originX: 0,
                    }}
                    className="group"
                  >
                    <div className="relative h-11 rounded-lg bg-primary flex items-center px-4 shadow-[0_0_20px_rgba(229,106,26,0.35)] hover:shadow-[0_0_30px_rgba(229,106,26,0.55)] hover:brightness-110 transition-all duration-300 cursor-default overflow-hidden">
                      {/* Shimmer overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                      <span className="text-white font-bold text-sm tracking-wide whitespace-nowrap relative z-10 drop-shadow">
                        {phase.label}
                      </span>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile: vertical list */}
        <div className="md:hidden flex flex-col gap-4 mt-8">
          {PHASES.map((phase, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.45, delay: 0.15 + i * 0.1 }}
              className="flex items-center gap-4 group"
            >
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-[0_0_12px_rgba(229,106,26,0.4)] group-hover:scale-110 transition-transform">
                {i + 1}
              </div>
              <div>
                <div className="text-white font-bold">{phase.label}</div>
                <div className="text-primary text-sm font-medium">{phase.months}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.4, delay: 1.1 }}
          className="mt-8 hidden md:flex items-center justify-center gap-8 flex-wrap"
        >
          {PHASES.map((phase, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-primary opacity-80" />
              <span className="text-xs text-muted-foreground font-medium">
                <span className="text-white/70 font-semibold">{i + 1}.</span> {phase.label}{' '}
                <span className="text-primary">({phase.months})</span>
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
