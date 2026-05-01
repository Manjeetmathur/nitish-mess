import { 
  Users, 
  Utensils, 
  AlertCircle, 
  TrendingUp, 
  Calendar, 
  ArrowRight,
  TrendingDown,
  Activity,
  UserCheck,
  Package,
  MessageSquare,
  Zap,
  CheckCircle2,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { motion } from 'motion/react';
import { Card, Button } from '../components/ui';
import { formatCurrency, cn } from '../lib/utils';

const attendanceData = [
  { time: 'Breakfast', count: 420, expected: 500 },
  { time: 'Lunch', count: 480, expected: 500 },
  { time: 'Snacks', count: 310, expected: 450 },
  { time: 'Dinner', count: 450, expected: 500 },
];

const revenueData = [
  { day: 'Mon', amount: 12400 },
  { day: 'Tue', amount: 15200 },
  { day: 'Wed', amount: 11800 },
  { day: 'Thu', amount: 14600 },
  { day: 'Fri', amount: 16800 },
  { day: 'Sat', amount: 13200 },
  { day: 'Sun', amount: 9800 },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] font-bold bg-brand-100 text-brand-600 px-2 py-0.5 rounded uppercase tracking-wider">Admin Portal</span>
            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-50 rounded border border-emerald-100">
               <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
               <span className="text-[9px] font-bold text-emerald-600 uppercase">System Active</span>
            </div>
          </div>
          <h1 className="text-4xl font-display font-bold text-slate-900 tracking-tight">
            Dashboard <span className="text-brand-600">Overview</span>
          </h1>
        </motion.div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="h-10 px-4 rounded-lg text-xs font-bold">
            Diagnostics
          </Button>
          <Button size="sm" className="h-10 px-4 rounded-lg bg-slate-900 text-xs font-bold shadow-sm">
            Generate Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          label="Total Revenue" 
          value="₹4,28,400" 
          trend="+12.5%" 
          positive={true} 
          icon={TrendingUp}
          color="blue"
        />
        <MetricCard 
          label="Active Students" 
          value="1,248" 
          trend="+42" 
          positive={true} 
          icon={Users}
          color="emerald"
        />
        <MetricCard 
          label="Inventory Value" 
          value="₹84,200" 
          trend="-₹3.1k" 
          positive={false} 
          icon={Package}
          color="amber"
        />
        <MetricCard 
          label="Complaints" 
          value="08" 
          trend="-2" 
          positive={true} 
          icon={MessageSquare}
          color="rose"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Statistics */}
        <Card className="lg:col-span-2 p-6" title="Meal Attendance" subtitle="Verified swipes per session">
          <div className="h-[300px] mt-8">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis 
                  dataKey="time" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} 
                  dy={10}
                />
                <Tooltip 
                  cursor={{ fill: '#F8FAFC' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} 
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                <Bar dataKey="expected" fill="#DBEAFE" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-6 mt-6 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-brand-600" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Actual</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-brand-100" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Expected</span>
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          {/* System Health */}
          <Card className="p-6" title="System Health" subtitle="Operational metrics">
            <div className="space-y-6 mt-6">
              <HealthIndicator label="AI Planner" value={94} color="emerald" />
              <HealthIndicator label="Network" value={99.9} color="emerald" />
              <HealthIndicator label="Waste Management" value={8} color="rose" reverse />
              
              <div className="mt-8 p-5 bg-slate-50 border border-slate-100 rounded-xl relative overflow-hidden group">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-3.5 h-3.5 text-brand-500" />
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">AI Insight</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  Inventory alert: Reduce dairy orders by 12% for Tuesday morning sessions.
                </p>
              </div>
            </div>
          </Card>

          {/* Quick Actions */}
          <Card className="p-6" title="Quick Actions">
            <div className="space-y-3 mt-4">
              {[
                { label: 'Review Mess-Off (14)', icon: Clock, color: 'text-amber-600 bg-amber-50' },
                { label: 'Update Menu', icon: Utensils, color: 'text-brand-600 bg-brand-50' },
                { label: 'Low Stock Alerts (3)', icon: AlertCircle, color: 'text-rose-600 bg-rose-50' },
              ].map((action, i) => (
                <button 
                  key={i}
                  className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-brand-200 hover:bg-brand-50/50 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center", action.color)}>
                      <action.icon className="w-4.5 h-4.5" />
                    </div>
                    <span className="text-xs font-bold text-slate-700">{action.label}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-brand-600 transition-colors" />
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Financial Trajectory */}
        <Card className="lg:col-span-3 p-8" title="Revenue Overview" subtitle="Daily collections trend">
           <div className="h-[300px] mt-8">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }} 
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} 
                />
                <Area type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}

function MetricCard({ label, value, trend, positive, icon: Icon, color }: any) {
  const colorVariants: any = {
    blue: 'text-brand-600 bg-brand-50 border-brand-100',
    emerald: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    amber: 'text-amber-600 bg-amber-50 border-amber-100',
    rose: 'text-rose-600 bg-rose-50 border-rose-100',
  };

  return (
    <Card className="p-6 transition-all hover:border-brand-200">
      <div className="flex justify-between items-start">
        <div className={cn("p-2.5 rounded-xl border", colorVariants[color])}>
          <Icon className="w-5 h-5" />
        </div>
        <div className={cn(
          "px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase",
          positive ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
        )}>
          {trend}
        </div>
      </div>
      <div className="mt-8">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
        <h3 className="text-2xl font-display font-bold text-slate-900 mt-1">{value}</h3>
      </div>
    </Card>
  );
}

function HealthIndicator({ label, value, color, reverse }: any) {
  const isHealthy = reverse ? value < 15 : value > 80;
  const statusColor = isHealthy ? 'bg-emerald-500' : 'bg-amber-500';

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{label}</span>
        <span className="text-[10px] font-bold text-slate-400">
          {value}{label.includes('Latency') ? 'ms' : '%'}
        </span>
      </div>
      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${reverse ? (100 - value) : value}%` }}
          className={cn("h-full rounded-full transition-all duration-1000", statusColor)}
        />
      </div>
    </div>
  );
}

function ChevronRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
