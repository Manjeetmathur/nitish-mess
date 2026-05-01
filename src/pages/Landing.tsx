import { motion } from 'motion/react';
import { 
  UtensilsCrossed, 
  Zap, 
  BarChart3, 
  Clock, 
  ShieldCheck, 
  ArrowRight,
  TrendingUp,
  LayoutDashboard,
  Activity,
  Play
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { Button, Card } from '../components/ui';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-brand-100 selection:text-brand-900 overflow-x-hidden mesh-bg noise-overlay">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b-0">
        <div className="max-w-7xl mx-auto px-10 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-4 group">
            <div className="bg-brand-600 p-2.5 rounded-2xl text-white shadow-xl shadow-brand-200 group-hover:scale-110 transition-all duration-500 ring-4 ring-brand-50">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-xl tracking-tighter text-slate-900 leading-none">MessManager</span>
              <span className="text-[9px] font-mono font-black text-brand-600 uppercase tracking-[0.2em] mt-1 opacity-70">Ultra Edition</span>
            </div>
          </Link>
          <div className="flex items-center gap-10">
            <div className="hidden md:flex items-center gap-10">
              <a href="#features" className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-slate-400 hover:text-brand-600 transition-colors">Infrastructure</a>
              <a href="#about" className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-slate-400 hover:text-brand-600 transition-colors">Intelligence</a>
              <a href="#" className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-slate-400 hover:text-brand-600 transition-colors">Support</a>
            </div>
            <Link to="/auth">
              <Button size="sm" className="h-10 px-8 rounded-xl bg-slate-950">
                Log In
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-6 overflow-hidden">
        {/* Animated Background Nodes */}
        <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, 30, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-[5%] right-[0%] w-[600px] h-[600px] bg-brand-100 rounded-full blur-[120px] opacity-40" 
          />
          <motion.div 
            animate={{ 
              scale: [1.2, 1, 1.2],
              x: [0, -40, 0],
              y: [0, -20, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[20%] left-[0%] w-[400px] h-[400px] bg-blue-100 rounded-full blur-[100px] opacity-30" 
          />
          
          {/* Floating Grid Nodes */}
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.4] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 bg-white border-2 border-brand-100 px-6 py-2 rounded-full mb-12 shadow-xl shadow-brand-100/20"
          >
            <div className="w-2 h-2 rounded-full bg-brand-600 animate-ping" />
            <span className="text-[10px] font-mono font-black text-brand-700 uppercase tracking-[0.3em]">AI-Autonomous Dining Infrastructure</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-7xl md:text-[140px] font-black text-slate-900 tracking-tighter mb-12 leading-[0.78] font-display uppercase italic text-balance"
          >
            Dining<br/>
            <span className="text-gradient">Redefined.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto font-medium leading-relaxed mb-16 tracking-tight px-4"
          >
            The vanguard of institutional logistics. We’ve synthesized <span className="text-slate-900 font-bold">biometric precision</span> with <span className="text-slate-900 font-bold">predictive AI</span> to eliminate operational friction.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8"
          >
            <Link to="/auth?mode=register">
              <Button size="lg" variant="premium" className="group h-24 px-16 text-sm">
                <span className="relative z-10 flex items-center gap-4">
                   Initialize Node Session <ArrowRight className="w-6 h-6 group-hover:translate-x-3 transition-transform duration-500" />
                </span>
              </Button>
            </Link>
            <a href="#puzzle-game">
              <Button variant="outline" className="h-24 px-12 rounded-super border-2 text-[11px] font-black uppercase tracking-[0.2em] hover:bg-slate-50 transition-all flex items-center gap-4">
                 <Play className="w-5 h-5 text-brand-600 fill-brand-600" />
                 Diagnostic Entry
              </Button>
            </a>
            <div className="flex items-center gap-6 text-left bg-white/50 backdrop-blur px-8 py-4 rounded-3xl border border-white/50">
              <div className="flex -space-x-4">
                {[1,2,3,4,5].map(i => (
                  <motion.div 
                    key={i} 
                    whileHover={{ scale: 1.2, zIndex: 50 }}
                    className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden shadow-2xl ring-2 ring-slate-50 cursor-pointer"
                  >
                    <img src={`https://i.pravatar.cc/100?img=${i+30}`} alt="User" referrerPolicy="no-referrer" />
                  </motion.div>
                ))}
              </div>
              <div className="flex flex-col">
                <p className="text-[12px] font-black text-slate-900 uppercase tracking-widest font-display">Elite Network Active</p>
                <div className="flex items-center gap-2 mt-1">
                   <span className="text-[10px] font-mono font-bold text-emerald-600">LIVE SYNC</span>
                   <div className="flex gap-1">
                      {Array.from({length: 4}).map((_, i) => <div key={i} className="w-1 h-3 bg-emerald-500/30 rounded-full animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />)}
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Placeholder for Puzzle Game Section */}
      <section id="puzzle-game" className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto text-center">
          <div className="h-96 flex flex-col items-center justify-center bg-slate-50/50 rounded-[4rem] border-4 border-dashed border-slate-200">
            <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-300 mb-6">
              <Zap className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-display font-black text-slate-400 uppercase italic tracking-tighter">Diagnostic Module Offline</h3>
            <p className="text-slate-400 font-mono text-[10px] uppercase tracking-[0.4em] mt-4">System Integration Pending</p>
          </div>
        </div>
      </section>

      {/* Bento Grid Section */}
      <section id="features" className="py-40 px-6 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-white to-transparent" />
        
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-24">
            <div className="lg:col-span-8">
              <h2 className="text-[12px] font-mono font-black text-brand-600 uppercase tracking-[0.4em] mb-6">Operational Infrastructure</h2>
              <p className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-none font-display uppercase italic">
                The New Standard of<br/><span className="text-brand-600">Institutional Dining</span>
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-slate-400 font-medium text-lg leading-relaxed max-w-sm ml-auto">Eliminating budget leaks through automated biometric check-ins and AI-mapped inventory logistics.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:col-span-3 lg:col-span-8 group"
            >
              <Card className="h-[400px] relative overflow-hidden card-shine border-slate-200/60" title="Predictive Demand Engine" subtitle="Neural portion control">
                <div className="absolute right-[-5%] bottom-[-5%] w-[450px] h-[320px] opacity-10 group-hover:opacity-25 transition-opacity duration-700">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={Array.from({length: 30}).map((_, i) => ({val: 40 + Math.random() * 60}))}>
                        <defs>
                          <linearGradient id="chartGradient" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#3b82f6" />
                            <stop offset="100%" stopColor="#60a5fa" />
                          </linearGradient>
                        </defs>
                        <Area type="monotone" dataKey="val" stroke="url(#chartGradient)" strokeWidth={4} fill="#3b82f6" fillOpacity={0.1} />
                      </AreaChart>
                    </ResponsiveContainer>
                </div>
                <div className="relative z-10 mt-10">
                  <p className="text-3xl font-display font-black text-slate-900 max-w-lg leading-[1.1] uppercase italic">
                      Synthesizing student behavior with academic scheduling to 
                      <span className="text-brand-600 block mt-2">optimize procurement in real-time.</span>
                  </p>
                  <div className="mt-14 flex flex-wrap gap-6">
                      <div className="px-8 py-5 bg-brand-50 rounded-[2rem] border border-brand-100 shadow-xl shadow-brand-100/10">
                        <p className="text-[10px] font-mono font-black text-brand-600 uppercase tracking-[0.2em]">Waste Extraction</p>
                        <p className="text-4xl font-display font-black text-brand-900 mt-2">-34.2%</p>
                      </div>
                      <div className="px-8 py-5 bg-emerald-50 rounded-[2rem] border border-emerald-100 shadow-xl shadow-emerald-100/10">
                        <p className="text-[10px] font-mono font-black text-emerald-600 uppercase tracking-[0.2em]">Inventory Precision</p>
                        <p className="text-4xl font-display font-black text-emerald-900 mt-2">99.8%</p>
                      </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="md:col-span-3 lg:col-span-4 group"
            >
              <Card className="h-full bg-slate-950 text-white border-0 flex flex-col justify-between overflow-hidden relative rounded-[3rem]" title="Biometric Security" subtitle="Node verification">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/20 blur-[100px] -mr-32 -mt-32 group-hover:bg-brand-600/40 transition-all duration-1000" />
                
                <div className="w-full aspect-[4/3] bg-white/5 rounded-[2.5rem] border border-white/10 flex items-center justify-center relative overflow-hidden group-hover:border-brand-500 transition-all cursor-crosshair">
                  <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                  <div className="w-32 h-32 bg-brand-600 rounded-full animate-pulse opacity-20 shadow-[0_0_100px_#3b82f6] blur-xl absolute" />
                  <motion.div 
                    animate={{ 
                      rotateY: [0, 180, 360],
                      scale: [1, 1.05, 1]
                    }} 
                    transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                    className="w-20 h-20 border-4 border-brand-500/50 rounded-3xl flex items-center justify-center relative z-10"
                  >
                    <Activity className="w-10 h-10 text-brand-500" />
                    <div className="absolute inset-x-[-10px] h-[2px] bg-brand-500 shadow-[0_0_15px_#3b82f6] animate-[scan_2s_infinite]" />
                  </motion.div>
                </div>

                <div className="mt-12 bg-white/5 p-6 rounded-[2rem] border border-white/10">
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Auth Speed</p>
                    <span className="text-brand-500 font-mono font-black text-xs">ULTRA-LOW</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-5xl font-display font-black text-white tracking-tighter">0.08s</span>
                    <div className="bg-white/10 h-1.5 flex-1 rounded-full overflow-hidden">
                      <motion.div 
                        animate={{ width: ["0%", "98%", "95%"] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="bg-brand-500 h-full" 
                      />
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
              <FeatureBox 
                icon={ShieldCheck} 
                title="Verified Nodes" 
                subtitle="High-Sec Integrity"
                text="Full end-to-end encryption across all QR terminals and student mobile identity logs. Zero-trust protocol architecture." 
              />
              <FeatureBox 
                icon={Activity} 
                title="Health Intelligence" 
                subtitle="Metabolic Engine" 
                text="Detailed macro-nutrient breakdowns for every meal served, integrated with campus health records and dietary tracking." 
              />
              <FeatureBox 
                icon={LayoutDashboard} 
                title="Admin Command" 
                subtitle="Global Orchestration"
                text="Real-time HQ oversight for mess contractors to manage staff, stock, and financial trajectory with surgical precision." 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Impact Stats */}
      <section className="py-32 px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-24">
            {[
              { label: 'Annual Savings', value: '42%', sub: 'Avg. Budget Recovery' },
              { label: 'Student Satisfaction', value: '96%', sub: 'Feedback Rating' },
              { label: 'Operational Uptime', value: '99.9%', sub: 'Global Reliability' },
              { label: 'Carbon Offset', value: '14t', sub: 'Waste reduction p/a' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col"
              >
                <p className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-[0.3em] mb-4">{stat.label}</p>
                <p className="text-6xl md:text-7xl font-display font-black text-slate-900 tracking-tighter leading-none">{stat.value}</p>
                <p className="text-xs font-bold text-brand-600 mt-4 uppercase tracking-widest">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-40 px-6 bg-white overflow-hidden">
        <div className="max-w-5xl mx-auto bg-slate-950 rounded-[4rem] p-16 md:p-24 text-center relative shadow-[0_50px_100px_rgba(0,0,0,0.1)]">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none" />
           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-600/20 to-transparent pointer-events-none" />
           
           <div className="relative z-10">
             <h3 className="text-4xl md:text-7xl font-display font-black text-white tracking-tighter leading-none mb-10 uppercase italic">
               The future is <span className="text-brand-500 underline decoration-white/20 underline-offset-12">already served.</span>
             </h3>
             <p className="text-slate-400 text-xl font-medium mb-12 max-w-2xl mx-auto leading-relaxed">
               Deploy the MessManager Ultra system in your campus today and transform institutional dining into a high-performance experience.
             </p>
             <Link to="/auth?mode=register">
               <Button size="lg" variant="premium" className="h-24 px-20 uppercase font-black tracking-[0.3em] overflow-hidden group">
                 <span className="relative z-10">Deploy Institutional Node</span>
                 <div className="absolute inset-0 bg-brand-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
               </Button>
             </Link>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-32 px-10 border-t border-slate-100 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-24">
            <div className="md:col-span-5">
              <Link to="/" className="flex items-center gap-5 group mb-10">
                <div className="bg-slate-950 p-3 rounded-2xl text-white shadow-2xl shadow-slate-200">
                  <UtensilsCrossed className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-black text-2xl tracking-tighter text-slate-900 leading-none">MessManager</span>
                  <span className="text-[10px] font-mono font-black text-brand-600 uppercase tracking-[0.3em] mt-1.5 grayscale opacity-60">Ultra Edition v4.0</span>
                </div>
              </Link>
              <p className="text-slate-400 font-medium text-lg leading-relaxed max-w-sm mb-10">
                Engineering the next generation of institutional dining ecosystems. Built for scale, precision, and metabolic wellbeing.
              </p>
              <div className="flex gap-4">
                 {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:border-brand-500 hover:text-brand-600 transition-all cursor-pointer" />)}
              </div>
            </div>
            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-12">
              <div className="flex flex-col gap-8">
                <h5 className="text-[11px] font-display font-black uppercase tracking-[0.3em] text-slate-900 border-b-2 border-brand-100 pb-4">Architecture</h5>
                <nav className="flex flex-col gap-4 text-sm font-bold text-slate-400 uppercase tracking-widest">
                  <a href="#" className="hover:text-brand-600 transition-colors">Core Engine</a>
                  <a href="#" className="hover:text-brand-600 transition-colors">AI Logistics</a>
                  <a href="#" className="hover:text-brand-600 transition-colors">Biometric Auth</a>
                </nav>
              </div>
              <div className="flex flex-col gap-6">
                <h5 className="text-[11px] font-display font-black uppercase tracking-[0.3em] text-slate-900">Governance</h5>
                <nav className="flex flex-col gap-4 text-sm font-bold text-slate-400 uppercase tracking-widest">
                  <a href="#" className="hover:text-brand-600 transition-colors">Compliance</a>
                  <a href="#" className="hover:text-brand-600 transition-colors">Security</a>
                  <a href="#" className="hover:text-brand-600 transition-colors">Audit Logs</a>
                </nav>
              </div>
              <div className="flex flex-col gap-6">
                <h5 className="text-[11px] font-display font-black uppercase tracking-[0.3em] text-slate-900">Support</h5>
                <nav className="flex flex-col gap-4 text-sm font-bold text-slate-400 uppercase tracking-widest">
                  <a href="#" className="hover:text-brand-600 transition-colors">Help Terminal</a>
                  <a href="#" className="hover:text-brand-600 transition-colors">Pulse Feedback</a>
                  <a href="#" className="hover:text-brand-600 transition-colors">Contact</a>
                </nav>
              </div>
            </div>
          </div>
          <div className="mt-32 pt-10 border-t border-slate-50 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-[10px] font-mono font-black text-slate-300 tracking-[0.4em] uppercase">
              © 2026 MESS MANAGER PRO • QUANTUM-SAFE ENCRYPTION • GLOBAL OPS ACTIVE
            </p>
            <div className="flex gap-10 text-[10px] font-mono font-black text-slate-300 uppercase tracking-widest">
              <span>Status: Optimal</span>
              <span>Uptime: 99.999%</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Internal CSS for custom animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          0%, 100% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; }
        }
      `}} />
    </div>
  );
}

interface FeatureBoxProps {
  icon: any;
  title: string;
  subtitle?: string;
  text: string;
}

function FeatureBox({ icon: Icon, title, subtitle, text }: FeatureBoxProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white p-10 rounded-[3rem] border border-slate-100 group hover:border-brand-500 hover:shadow-2xl hover:shadow-brand-50 transition-all duration-500"
    >
      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-brand-600 mb-8 ring-8 ring-slate-50/50 group-hover:bg-brand-600 group-hover:text-white transition-all duration-500">
        <Icon className="w-8 h-8" />
      </div>
      <div>
        <h4 className="text-[11px] font-mono font-black text-brand-600 uppercase tracking-[0.3em] mb-2">{subtitle || 'Module Feature'}</h4>
        <h3 className="text-2xl font-display font-black text-slate-900 tracking-tight mb-4 uppercase">{title}</h3>
        <p className="text-slate-400 font-medium leading-relaxed">{text}</p>
      </div>
    </motion.div>
  );
}
