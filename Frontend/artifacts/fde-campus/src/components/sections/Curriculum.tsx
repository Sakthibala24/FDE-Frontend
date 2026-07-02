import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronDown, CheckCircle2, Clock, Users, BookOpen, Code2, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

const modules = [
  {
    title: "Customer Discovery & Problem Framing",
    duration: "3 weeks",
    sessions: 6,
    desc: "Master the art of identifying high-value AI opportunities before writing a single line of code.",
    topics: [
      "Stakeholder mapping and interview techniques",
      "ROI estimation frameworks and business case modeling",
      "Identifying AI vs. non-AI solutions",
      "Problem tree analysis and success metrics definition",
      "Running effective discovery workshops",
      "Documenting and presenting opportunity assessments",
    ],
    outcome: "Deliver a validated problem statement with ROI model to a simulated executive panel.",
    badge: "Foundation",
  },
  {
    title: "Solution Architecture & Trade-offs",
    duration: "4 weeks",
    sessions: 8,
    desc: "Design resilient, cloud-native systems with a rigorous approach to architectural decisions.",
    topics: [
      "System design patterns: monolith vs. microservices vs. serverless",
      "Build vs. buy decision frameworks",
      "Cloud-native architecture on AWS, GCP, and Azure",
      "Data pipeline design and lakehouse patterns",
      "Security, compliance, and GDPR considerations",
      "Architecture Decision Records (ADRs) and documentation",
    ],
    outcome: "Design and defend a full-stack architecture for a real business case.",
    badge: "Technical",
  },
  {
    title: "Engineering Excellence",
    duration: "4 weeks",
    sessions: 8,
    desc: "Produce production-grade code that passes enterprise code review and scales to millions.",
    topics: [
      "Test-driven development (TDD) and behavior-driven development (BDD)",
      "CI/CD pipeline design with GitHub Actions and ArgoCD",
      "Code quality gates, linting, and static analysis",
      "Performance profiling and optimization techniques",
      "API design: REST, GraphQL, and gRPC",
      "Technical debt management and refactoring strategies",
    ],
    outcome: "Refactor a legacy codebase to meet enterprise engineering standards.",
    badge: "Technical",
  },
  {
    title: "Intelligent Solutions & GenAI",
    duration: "5 weeks",
    sessions: 10,
    desc: "Build and deploy production-ready AI systems using cutting-edge GenAI frameworks.",
    topics: [
      "LLM fundamentals: GPT-4, Claude, Gemini, and open-source models",
      "Advanced RAG pipeline design with LangChain and LlamaIndex",
      "Prompt engineering, chain-of-thought, and few-shot techniques",
      "Model fine-tuning with LoRA and PEFT",
      "Vector databases: Pinecone, Weaviate, and pgvector",
      "Evaluation frameworks: RAGAS, TruLens, and custom metrics",
    ],
    outcome: "Ship a production RAG application integrated with a live enterprise data source.",
    badge: "AI Core",
  },
  {
    title: "Production Scale & SRE",
    duration: "3 weeks",
    sessions: 6,
    desc: "Operate AI systems at scale with the reliability standards enterprises demand.",
    topics: [
      "Observability: OpenTelemetry, Prometheus, and Grafana dashboards",
      "Kubernetes orchestration and autoscaling for ML workloads",
      "Incident response runbooks and blameless post-mortems",
      "Model monitoring: drift detection and data quality alerts",
      "Cost optimization for LLM inference at scale",
      "SLOs, SLAs, and error budget management",
    ],
    outcome: "Instrument a live AI service with full observability and write its runbook.",
    badge: "Operations",
  },
  {
    title: "Customer Transformation",
    duration: "3 weeks",
    sessions: 6,
    desc: "Drive adoption, measure value, and communicate AI impact to every level of the organization.",
    topics: [
      "Change management frameworks: ADKAR and Kotter's 8-step model",
      "User adoption metrics and engagement tracking",
      "Executive storytelling with data: building a compelling narrative",
      "Continuous ROI measurement and value dashboards",
      "Building internal AI champions and CoEs",
      "Quarterly business reviews and executive presentation skills",
    ],
    outcome: "Present a 12-month value realization roadmap to simulated C-suite.",
    badge: "Business",
  },
  {
    title: "Residency (Embedded Engagement)",
    duration: "8 weeks",
    sessions: "Continuous",
    desc: "Solve a real, live client problem under the mentorship of a Principal FDE.",
    topics: [
      "Embedded with an actual GlobalLogic client team",
      "Ownership of a defined workstream with clear deliverables",
      "Weekly mentorship sessions with your assigned Principal FDE",
      "Peer code reviews and architecture walkthroughs",
      "Mid-residency progress review with program faculty",
      "Client feedback integration and iterative delivery",
    ],
    outcome: "Deliver a working production feature with documented business impact.",
    badge: "Live Project",
  },
  {
    title: "Executive Board Review",
    duration: "2 weeks",
    sessions: 4,
    desc: "Defend your solution architecture and business impact to senior leadership.",
    topics: [
      "Capstone deck structure: problem, solution, architecture, impact",
      "Handling tough questions from technical and business reviewers",
      "Live demo preparation and rehearsal",
      "Written case study submission for portfolio",
      "360° peer feedback and self-assessment",
      "Graduation and FDE certification ceremony",
    ],
    outcome: "Receive your FDE certification upon successful board defense.",
    badge: "Capstone",
  },
];

const badgeColors: Record<string, string> = {
  Foundation: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Technical:  'bg-purple-500/20 text-purple-400 border-purple-500/30',
  'AI Core':  'bg-primary/20 text-primary border-primary/30',
  Operations: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  Business:   'bg-amber-500/20 text-amber-400 border-amber-500/30',
  'Live Project': 'bg-rose-500/20 text-rose-400 border-rose-500/30',
  Capstone:   'bg-primary/30 text-primary border-primary/50',
};

export function Curriculum() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section ref={ref} className="py-32 bg-background border-t border-border/50">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          className="text-center mb-16"
        >
          <h2 className="text-primary font-semibold tracking-wide uppercase mb-3">Senior FDE Curriculum</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">8-Module Masterclass</h3>
          <p className="text-xl text-muted-foreground">A rigorous progression from business discovery to production deployment.</p>
        </motion.div>

        <div className="space-y-3">
          {modules.map((mod, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={cn(
                "glass-card rounded-2xl overflow-hidden transition-all duration-300",
                openIndex === i && "border-primary/40 shadow-[0_0_30px_rgba(229,106,26,0.1)]"
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 flex-shrink-0",
                    openIndex === i ? "bg-primary text-white shadow-[0_0_15px_rgba(229,106,26,0.5)]" : "bg-white/5 text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary"
                  )}>
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap mb-1">
                      <h4 className={cn("text-lg font-display font-bold transition-colors", openIndex === i ? "text-primary" : "text-white group-hover:text-primary")}>
                        {mod.title}
                      </h4>
                      <span className={cn("text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border", badgeColors[mod.badge] || badgeColors.Technical)}>
                        {mod.badge}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{mod.duration}</span>
                      <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{mod.sessions} sessions</span>
                    </div>
                  </div>
                </div>
                <ChevronDown className={cn("w-5 h-5 text-muted-foreground transition-transform duration-300 flex-shrink-0 ml-4", openIndex === i ? "rotate-180 text-primary" : "")} />
              </button>
              
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-0 ml-14">
                      <p className="text-muted-foreground text-base mb-6 leading-relaxed">{mod.desc}</p>

                      <div className="grid sm:grid-cols-2 gap-3 mb-6">
                        {mod.topics.map((topic, ti) => (
                          <motion.div
                            key={ti}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: ti * 0.06 }}
                            className="flex items-start gap-2.5 text-sm text-white/80"
                          >
                            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                            <span>{topic}</span>
                          </motion.div>
                        ))}
                      </div>

                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35 }}
                        className="flex items-start gap-3 p-4 rounded-xl bg-primary/10 border border-primary/20"
                      >
                        <Layers className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Module Outcome</div>
                          <p className="text-sm text-white/90">{mod.outcome}</p>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
