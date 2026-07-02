import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { year: 'Year 0', pre: 15, post: 15 },
  { year: 'Year 1', pre: 16.5, post: 25 },
  { year: 'Year 2', pre: 18, post: 35 },
  { year: 'Year 3', pre: 20, post: 50 },
  { year: 'Year 4', pre: 22, post: 70 },
  { year: 'Year 5', pre: 24.5, post: 95 },
];

export function SalaryGrowth() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-32 bg-background border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-semibold tracking-wide uppercase mb-3">Invest in Your Growth</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Exponential Career Trajectory</h3>
            <p className="text-xl text-muted-foreground mb-8">
              FDEs command a premium in the market because they tie their technical output directly to business revenue. The ROI of this program is often realized within the first 6 months.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="glass-card p-6 rounded-2xl border-l-4 border-l-primary">
                <div className="text-3xl font-display font-bold text-white mb-1">85%</div>
                <div className="text-sm text-muted-foreground">Average Salary Hike</div>
              </div>
              <div className="glass-card p-6 rounded-2xl border-l-4 border-l-white">
                <div className="text-3xl font-display font-bold text-white mb-1">18mo</div>
                <div className="text-sm text-muted-foreground">To First Promotion</div>
              </div>
            </div>
            
            <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-semibold transition-colors">
              View Detailed Placement Report
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card p-4 md:p-8 rounded-3xl"
          >
            <h4 className="text-white font-bold mb-6 text-center">Projected Compensation Growth (LPA)</h4>
            <div className="h-[300px] md:h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPost" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E56A1A" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#E56A1A" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPre" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#A8ADB7" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#A8ADB7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2D3138" vertical={false} />
                  <XAxis dataKey="year" stroke="#A8ADB7" tick={{ fill: '#A8ADB7', fontSize: 12 }} />
                  <YAxis stroke="#A8ADB7" tick={{ fill: '#A8ADB7', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#202229', borderColor: '#2D3138', color: '#fff', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="pre" name="Standard Engineer Path" stroke="#A8ADB7" fillOpacity={1} fill="url(#colorPre)" />
                  <Area type="monotone" dataKey="post" name="FDE Path" stroke="#E56A1A" strokeWidth={3} fillOpacity={1} fill="url(#colorPost)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-sm text-white">FDE Path</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-muted-foreground" />
                <span className="text-sm text-white">Standard Path</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
