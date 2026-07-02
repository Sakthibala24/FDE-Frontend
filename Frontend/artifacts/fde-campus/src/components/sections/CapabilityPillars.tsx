import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { BrainCircuit, Cloud, LayoutTemplate, Handshake } from 'lucide-react';

export function CapabilityPillars() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const pillars = [
    {
      title: "AI & GenAI Foundations",
      icon: <BrainCircuit className="w-8 h-8" />,
      points: ["LLM Integration", "RAG Systems", "Prompt Engineering", "Model Fine-Tuning"]
    },
    {
      title: "Cloud & Modern Engineering",
      icon: <Cloud className="w-8 h-8" />,
      points: ["AWS / GCP / Azure", "Kubernetes & Docker", "CI/CD Pipelines", "Microservices"]
    },
    {
      title: "Solution Design & Architecture",
      icon: <LayoutTemplate className="w-8 h-8" />,
      points: ["System Design", "Scalability Patterns", "Security & Compliance", "Data Pipelines"]
    },
    {
      title: "Consulting & Engagement",
      icon: <Handshake className="w-8 h-8" />,
      points: ["Stakeholder Management", "ROI Modeling", "Executive Storytelling", "Agile Delivery"]
    }
  ];

  return (
    <section ref={ref} className="py-32 bg-[#0F0F10]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-primary font-semibold tracking-wide uppercase mb-3">Core Competencies</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">The 4 Pillars of an FDE</h3>
          <p className="text-xl text-muted-foreground">A balanced curriculum designed to build technical depth alongside consulting excellence.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-10 rounded-3xl group hover:-translate-y-2 hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                {pillar.icon}
              </div>
              <h4 className="text-2xl font-display font-bold text-white mb-6">{pillar.title}</h4>
              <ul className="space-y-4">
                {pillar.points.map((point, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-muted-foreground group-hover:text-white/90 transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="font-medium text-lg">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
