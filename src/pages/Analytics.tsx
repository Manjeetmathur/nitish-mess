import { motion } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  ArrowDownRight,
  Target,
  BarChart,
  PieChart as PieChartIcon,
  Filter,
  Download
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { Card, Button } from '../components/ui';
import { formatCurrency, cn } from '../lib/utils';

const profitData = [
  { month: 'Jan', revenue: 45000, expense: 38000 },
  { month: 'Feb', revenue: 48000, expense: 40000 },
  { month: 'Mar', revenue: 52000, expense: 42000 },
  { month: 'Apr', revenue: 49000, expense: 41000 },
  { month: 'May', revenue: 55000, expense: 43000 },
  { month: 'Jun', revenue: 60000, expense: 45000 },
];

const categoryData = [
  { name: 'Vegetables', value: 35, color: '#10b981' },
  { name: 'Dairy', value: 25, color: '#3b82f6' },
  { name: 'Grains', value: 20, color: '#f59e0b' },
  { name: 'Misc', value: 20, color: '#6366f1' },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-20 pb-24">
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-12 px-2">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-emerald-600 text-white px-5 py-2 rounded-full text-[10px] font-mono font-black uppercase tracking-[0.4em] shadow-xl shadow-emerald-100 border-b-4 border-emerald-800">Analytical Sovereignty</div>
            <div className="flex items-center gap-2 px-4 py-1.5 bg-brand-50 rounded-full border border-brand-100 shadow-sm shadow-brand-50">
               <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
               <span className="text-[10px] font-mono font-black text-brand-600 uppercase tracking-widest">Data Stream Live</span>
            </div>
          </div>
          <h1 className="text-7xl md:text-[6rem] font-black text-slate-900 tracking-tighter font-display leading-[0.8] uppercase italic text-balance">
            Neural <br/> <span className="text-gradient">Analytics</span>
          </h1>
          <p className="text-slate-400 font-medium mt-10 max-w-xl leading-relaxed text-xl italic opacity-80">
            Deconstructing institutional resource consumption patterns to verify peak operational efficacy.
          </p>
        </motion.div>
        
        <div className="flex flex-wrap items-center gap-6 group pb-4">
          <Button variant="outline" className="h-20 px-10 rounded-super text-[11px] uppercase tracking-[0.2em] font-black border-2 hover:bg-slate-50">
             <Filter className="w-5 h-5 mr-3" />
             Timeframe: Q3 Cycle
          </Button>
          <Button variant="premium" className="h-20 px-12 rounded-super text-[11px] uppercase tracking-[0.2em] font-black shadow-[0_20px_50px_rgba(0,0,0,0.15)] group relative overflow-hidden">
             <Download className="w-5 h-5 mr-3" />
             <span className="relative z-10">Export Intelligence</span>
             <div className="absolute inset-0 bg-emerald-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <InsightCard label="Yearly Trajectory" value="+22.4%" icon={TrendingUp} positive />
        <InsightCard label="Waste Optimization" value="-14.8%" icon={TrendingDown} positive />
        <InsightCard label="Reserve Index" value="₹1.2L" icon={Target} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <Card className="!p-12 lg:col-span-1" title="Revenue vs Expense" subtitle="Monthly financial breakdown (INR)">
          <div className="h-[400px] mt-12 px-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={profitData}>
                <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 900, fontFamily: 'Outfit', fill: '#94a3b8' }} dy={20} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '32px', border: 'none', boxShadow: '0 40px 80px -15px rgba(0,0,0,0.15)', padding: '32px' }} 
                />
                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} strokeWidth={6} />
                <Area type="monotone" dataKey="expense" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.05} strokeWidth={4} strokeDasharray="10 10" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-12 mt-12 py-8 bg-slate-50/50 rounded-[2.5rem] border border-slate-100/50">
             <div className="flex items-center gap-4">
                <div className="w-4 h-4 rounded-full bg-blue-500 shadow-lg shadow-blue-100" />
                <span className="text-[11px] font-mono font-black text-slate-500 uppercase tracking-widest">Inbound Rev.</span>
             </div>
             <div className="flex items-center gap-4">
                <div className="w-4 h-4 rounded-full bg-red-400 shadow-lg shadow-red-100" />
                <span className="text-[11px] font-mono font-black text-slate-500 uppercase tracking-widest">Outbound Exp.</span>
             </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 gap-12">
           <Card className="!p-12" title="Procurement Vector" subtitle="Distribution of monthly logistic budget">
              <div className="flex flex-col md:flex-row items-center gap-12 h-full min-h-[350px]">
                <div className="w-64 h-64 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={110}
                        paddingAngle={8}
                        dataKey="value"
                        strokeWidth={0}
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                     <span className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest">Total</span>
                     <span className="text-3xl font-display font-black text-slate-900 tracking-tighter italic">100%</span>
                  </div>
                </div>
                <div className="flex-1 space-y-6 w-full">
                   {categoryData.map(c => (
                     <div key={c.name} className="flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl group hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-slate-100">
                        <div className="flex items-center gap-4">
                           <div className="w-3 h-3 rounded-full shadow-lg" style={{ backgroundColor: c.color }} />
                           <span className="text-xs font-mono font-black text-slate-500 uppercase tracking-widest">{c.name}</span>
                        </div>
                        <span className="text-lg font-display font-black text-slate-900 tracking-tighter">{c.value}%</span>
                     </div>
                   ))}
                </div>
              </div>
           </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <Card className="lg:col-span-2" title="Waste Management Report" subtitle="Daily food waste volume recorded in KG">
            <div className="h-[250px] mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={profitData}>
                  <XAxis dataKey="month" hide />
                  <Tooltip />
                  <Line type="stepAfter" dataKey="expense" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
         </Card>
         <Card title="Monthly Goal" subtitle="Savings optimization">
            <div className="h-full flex flex-col justify-center">
               <div className="flex items-center justify-center mb-6">
                  <div className="w-32 h-32 rounded-full border-[12px] border-emerald-50 relative flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-[12px] border-emerald-500 border-t-transparent -rotate-45" />
                    <span className="text-2xl font-bold text-slate-900">82%</span>
                  </div>
               </div>
               <p className="text-center text-sm font-medium text-slate-600">
                 Saved <span className="text-emerald-600 font-bold">₹12,400</span> so far this month through waste optimization.
               </p>
            </div>
         </Card>
      </div>
    </div>
  );
}

function InsightCard({ label, value, icon: Icon, positive }: any) {
  return (
    <Card className="flex items-center gap-8 !p-10 card-shine rounded-[2.5rem] group hover:translate-y-[-8px] transition-all duration-500">
      <div className={cn(
        "w-16 h-16 rounded-[1.5rem] flex items-center justify-center shadow-xl group-hover:rotate-12 transition-all duration-700",
        positive ? "bg-emerald-50 text-emerald-600 shadow-emerald-50/50" : "bg-brand-50 text-brand-600 shadow-brand-50/50"
      )}>
        <Icon className="w-7 h-7" />
      </div>
      <div>
        <p className="text-[11px] font-mono font-black text-slate-400 uppercase tracking-[0.3em] mb-2">{label}</p>
        <div className="flex items-end gap-3">
          <h3 className="text-4xl font-display font-black text-slate-900 tracking-tighter italic">{value}</h3>
          {positive && (
            <span className="text-emerald-600 mb-1 flex items-center bg-emerald-50 p-1 rounded-lg">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
