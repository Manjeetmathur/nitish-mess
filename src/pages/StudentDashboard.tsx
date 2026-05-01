import { useState } from 'react';
import { 
  Users, 
  Utensils, 
  AlertCircle, 
  TrendingUp, 
  Calendar, 
  ArrowRight,
  ChevronRight,
  Zap,
  CheckCircle2,
  Clock,
  Wallet,
  X 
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
  Bar
} from 'recharts';
import { motion } from 'motion/react';
import { useAuth } from '../hooks/useAuth';
import { Card, Button } from '../components/ui';
import { formatCurrency, cn } from '../lib/utils';

const chartData = [
  { name: 'Mon', usage: 400 },
  { name: 'Tue', usage: 300 },
  { name: 'Wed', usage: 550 },
  { name: 'Thu', usage: 480 },
  { name: 'Fri', usage: 620 },
  { name: 'Sat', usage: 400 },
  { name: 'Sun', usage: 350 },
];

const wasteData = [
  { name: 'Mon', amount: 12 },
  { name: 'Tue', amount: 15 },
  { name: 'Wed', amount: 8 },
  { name: 'Thu', amount: 20 },
  { name: 'Fri', amount: 11 },
  { name: 'Sat', amount: 9 },
  { name: 'Sun', amount: 14 },
];

export default function StudentDashboard() {
  const { profile } = useAuth();

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-brand-500 text-white px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-widest border-b-2 border-brand-700">Digital Identity Verified</div>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter font-display leading-[0.9]">
            Welcome back, <span className="text-gradient underline decoration-brand-100 underline-offset-8">{profile?.name?.split(' ')[0] || 'Student'}</span>
          </h1>
          <p className="text-slate-400 font-medium mt-4 max-w-lg leading-relaxed">Your personalized mess portal is ready. Check your biometric entry status and meal credits below.</p>
        </motion.div>
        
        <div className="flex items-center gap-4">
          <Button variant="outline" className="h-14 px-8 rounded-super text-[11px]">
            Technical Support
          </Button>
          <Button className="h-14 px-8 rounded-super bg-slate-950 text-[11px] shadow-2xl shadow-slate-200">
            Recharge Credits
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-3 gap-8">
        
        {/* Today's Gastronomic Experience */}
        <Card className="lg:col-span-2 flex flex-col h-full bg-slate-50/50" title="Culinaries: Today" subtitle="Live kitchen synchronization active">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <MealCard type="Breakfast" name="Idli & Sambhar" cal="420" status="past" time="08:00 - 10:00" />
            <MealCard type="Lunch" name="Veg Pulao & Dal" cal="680" status="active" time="12:30 - 14:30" />
            <MealCard type="Dinner" name="Roti & Mix Veg" cal="540" status="future" time="19:30 - 21:30" />
          </div>
        </Card>

        {/* Biometric Check-in Card (Ultra Feature) */}
        <Card className="lg:col-span-1 flex flex-col items-center justify-center text-center group bg-gradient-to-br from-white to-brand-50/30" title="Entry Protocol">
          <div className="relative">
             {/* Decorative circles */}
             <div className="absolute inset-0 bg-brand-100 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
             
             <div className="w-36 h-36 bg-white rounded-3xl border-2 border-slate-100 shadow-2xl flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
               <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-brand-500 m-4" />
               <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-brand-500 m-4" />
               <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-brand-500 m-4" />
               <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-brand-500 m-4" />
               
               <div className="w-20 h-20 opacity-10 flex flex-wrap gap-1 p-2">
                 {Array.from({length: 16}).map((_, i) => <div key={i} className="w-3 h-3 bg-slate-900 rounded-sm" />)}
               </div>
               
               <motion.div 
                 animate={{ top: ['0%', '100%', '0%'] }}
                 transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                 className="absolute inset-x-0 h-0.5 bg-brand-500 shadow-[0_0_15px_#3b82f6] z-10"
               />
             </div>
          </div>
          <div className="mt-8">
            <p className="text-[11px] font-mono font-black text-slate-900 uppercase tracking-[0.2em]">Generate Token</p>
            <p className="text-[9px] text-slate-400 font-bold uppercase mt-2 bg-slate-100 py-1 px-3 rounded-full">Secure Auth Protocol v4</p>
          </div>
        </Card>

        {/* Financial Overview Card */}
        <Card className="lg:col-span-1 glass-dark border-0 flex flex-col justify-between p-8 group">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-600/10 to-transparent pointer-events-none" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-black text-brand-400 uppercase tracking-widest">Global Balance</span>
              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white backdrop-blur">
                <Wallet className="w-4 h-4" />
              </div>
            </div>
            <h2 className="text-4xl font-display font-black text-white mt-6 tracking-tighter">
              {formatCurrency(profile?.balance || 0)}
            </h2>
          </div>
          <div className="relative mt-10">
             <div className="flex justify-between items-center text-[9px] font-mono font-black text-slate-400 uppercase tracking-[0.2em] mb-3">
               <span>Usage Level</span>
               <span className="text-brand-400">Moderate</span>
             </div>
             <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/10">
               <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "65%" }}
                className="h-full bg-brand-500 rounded-full shadow-[0_0_10px_#3b82f6]" 
               />
             </div>
             <button className="w-full mt-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-[9px] font-black uppercase text-white tracking-widest transition-all">
                Access Audit Logs
             </button>
          </div>
        </Card>

        {/* Nutritional AI Audit */}
        <Card className="lg:col-span-1 lg:row-span-2 flex flex-col pt-8" title="Nutrient Analytics" subtitle="AI Personalization Engine">
          <div className="flex-1 flex flex-col items-center justify-between py-4">
            <div className="relative flex items-center justify-center group">
              <div className="absolute inset-0 bg-emerald-100 rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-opacity" />
              <svg className="w-48 h-48 transform -rotate-90">
                <circle cx="50%" cy="50%" r="80" stroke="rgba(241, 245, 249, 0.5)" strokeWidth="6" fill="transparent" />
                <motion.circle 
                  cx="50%" cy="50%" r="80" stroke="#10b981" strokeWidth="12" 
                  strokeDasharray="502" initial={{ strokeDashoffset: 502 }} animate={{ strokeDashoffset: 120 }}
                  fill="transparent" strokeLinecap="round" 
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <motion.circle 
                  cx="50%" cy="50%" r="80" stroke="#3b82f6" strokeWidth="12" 
                  strokeDasharray="502" initial={{ strokeDashoffset: 502 }} animate={{ strokeDashoffset: 380 }}
                  fill="transparent" strokeLinecap="round"
                  transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute text-center">
                <p className="text-5xl font-display font-black text-slate-900 tracking-tighter leading-none">2.4k</p>
                <p className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest mt-2">Daily Peak Cal</p>
              </div>
            </div>
            
            <div className="w-full space-y-3 px-2 mt-8">
              <AdvancedLegendItem color="bg-brand-500" label="Proteins" value="25%" trend="+2%" />
              <AdvancedLegendItem color="bg-emerald-500" label="Carbs" value="55%" trend="Stable" />
              <AdvancedLegendItem color="bg-amber-400" label="Fats" value="20%" trend="-4%" />
            </div>
          </div>
        </Card>

        {/* Historic Index */}
        <Card className="lg:col-span-2 lg:row-span-2 flex flex-col" title="Session Registry" subtitle="Verified entry history & biometric logs">
          <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 mt-4 space-y-4">
            <SessionLogItem day="Today" meal="Breakfast" status="VERIFIED" time="08:14:42" />
            <SessionLogItem day="Yesterday" meal="Dinner" status="ABSENT" time="--" />
            <SessionLogItem day="Yesterday" meal="Lunch" status="VERIFIED" time="13:22:15" />
            <SessionLogItem day="Yesterday" meal="Breakfast" status="VERIFIED" time="08:05:03" />
            <SessionLogItem day="28 Apr" meal="Dinner" status="VERIFIED" time="20:45:11" />
            <SessionLogItem day="28 Apr" meal="Lunch" status="VERIFIED" time="13:10:55" />
          </div>
          <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
            <div className="flex gap-1">
              {Array.from({length: 7}).map((_, i) => <div key={i} className={cn("w-6 h-1 rounded-full", i < 5 ? "bg-emerald-500" : "bg-slate-100")} />)}
            </div>
            <p className="text-[10px] font-black text-brand-600 uppercase tracking-widest cursor-pointer hover:underline underline-offset-4">Full Audit Report</p>
          </div>
        </Card>

        {/* Global Hub Updates */}
        <Card className="lg:col-span-1 lg:row-span-1" title="Campus Wire" subtitle="Priority broadcasts">
          <div className="space-y-4">
            <div className="group cursor-pointer">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                <span className="text-[10px] font-black text-slate-900 uppercase">Holiday Schedule</span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium leading-relaxed group-hover:text-slate-600 transition-colors">Mess operations paused for Alumni Meet on Saturday evening.</p>
            </div>
            <div className="group cursor-pointer">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span className="text-[10px] font-black text-slate-900 uppercase">Inventory Alert</span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium leading-relaxed group-hover:text-slate-600 transition-colors">Paneer special shifted to Wednesday due to supply chain optimization.</p>
            </div>
          </div>
        </Card>

        {/* Real-time Interaction */}
        <Card className="lg:col-span-1 lg:row-span-1" title="Pulse Feedback" subtitle="Instant kitchen feedback">
          <div className="flex flex-col h-full justify-between pt-2">
            <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-100">
               <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-xl">😋</div>
               <div className="flex flex-col">
                 <span className="text-[10px] font-black text-slate-900 uppercase">Today's Lunch</span>
                 <div className="flex gap-0.5 mt-0.5">
                   {Array.from({length: 5}).map((_, i) => <div key={i} className={cn("w-4 h-1 rounded-full", i < 4 ? "bg-brand-500" : "bg-slate-200")} />)}
                 </div>
               </div>
            </div>
            <Button variant="outline" size="sm" className="w-full h-11 text-brand-600 border-brand-100 hover:bg-brand-50 font-black text-[9px] uppercase tracking-widest rounded-xl">
               Rate Last Meal Session
            </Button>
          </div>
        </Card>

      </div>
    </div>
  );
}

function MealCard({ type, name, cal, status, time, isBooked: initialBooked = false }: any) {
  const [isBooked, setIsBooked] = useState(initialBooked);
  const isPast = status === 'past';
  const isActive = status === 'active';
  
  return (
    <div className={cn(
      "p-5 rounded-3xl border-2 transition-all relative overflow-hidden group h-full flex flex-col justify-between min-h-[180px]",
      isActive 
        ? "border-brand-500 bg-white shadow-2xl shadow-brand-100 scale-102 z-10" 
        : isPast 
          ? "border-slate-100 bg-slate-100/50 opacity-60 grayscale" 
          : "border-slate-100 bg-white hover:border-slate-200",
      isBooked && !isPast && "ring-2 ring-emerald-500 ring-offset-2"
    )}>
      {isBooked && !isPast && (
        <div className="absolute top-3 right-3 z-20">
          <div className="bg-emerald-500 text-white p-1 rounded-full shadow-lg">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
        </div>
      )}
      
      {isActive && !isBooked && (
        <div className="absolute top-0 right-0 p-3">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
        </div>
      )}
      
      <div>
        <div className="flex items-center justify-between">
          <p className={cn(
            "text-[10px] font-mono font-black uppercase tracking-widest",
            isActive ? "text-brand-600" : "text-slate-400"
          )}>
            {type}
          </p>
          {isBooked && (
            <span className="text-[8px] font-black text-emerald-600 uppercase tracking-tighter bg-emerald-50 px-1.5 py-0.5 rounded">Reserved</span>
          )}
        </div>
        <p className="text-lg font-display font-black text-slate-900 mt-2 tracking-tight group-hover:text-brand-600 transition-colors uppercase italic">{name}</p>
        <p className="text-[10px] font-mono text-slate-400 font-bold mt-1 uppercase tracking-tighter italic">{time}</p>
      </div>
      
      <div className="mt-4 flex items-center justify-between gap-2">
        <div className="flex flex-col">
          <span className="text-[9px] font-black text-slate-300 uppercase leading-none">Est. Intake</span>
          <span className={cn("text-sm font-black font-mono", isActive ? "text-brand-600" : "text-slate-400")}>{cal} kcal</span>
        </div>
        
        <div className="flex gap-2">
          {isBooked && !isPast && (
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-9 w-9 text-rose-400 hover:bg-rose-50 hover:text-rose-600 rounded-xl"
              onClick={() => setIsBooked(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          )}
          
          {(isActive || (!isPast && !isBooked)) && (
            <Button 
              size="sm" 
              onClick={() => setIsBooked(!isBooked)}
              className={cn(
                "h-10 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg",
                isBooked ? "bg-emerald-50 text-emerald-600 border border-emerald-100 hover:bg-emerald-100" : "bg-slate-950 text-white shadow-slate-200"
              )}
            >
              {isBooked ? 'Booked' : 'Book'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function SessionLogItem({ day, meal, status, time }: any) {
  const isVerified = status === 'VERIFIED';
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 hover:border-brand-100 hover:shadow-lg hover:shadow-brand-50 transition-all group">
      <div className="flex items-center gap-4">
        <div className={cn(
          "w-12 h-12 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110",
          isVerified ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
        )}>
          {isVerified ? <CheckCircle2 className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">{day}</p>
            <div className="w-1 h-1 rounded-full bg-slate-200" />
            <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">{meal}</p>
          </div>
          <p className="text-sm font-display font-black text-slate-900 tracking-tight mt-0.5">{isVerified ? 'Biometric Entry Success' : 'Session Terminated/Missed'}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={cn("text-[11px] font-black font-mono", isVerified ? "text-emerald-500" : "text-rose-400")}>{status}</p>
        <p className="text-[10px] text-slate-300 font-bold mt-1 uppercase font-mono tracking-tighter">{time}</p>
      </div>
    </div>
  );
}

function AdvancedLegendItem({ color, label, value, trend }: any) {
  return (
    <div className="flex items-center justify-between p-3 bg-slate-50/50 rounded-2xl border border-slate-100/50">
      <div className="flex items-center gap-3">
        <div className={cn("w-2.5 h-2.5 rounded-full", color)} />
        <span className="text-[11px] font-black text-slate-600 uppercase tracking-tight">{label}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm font-display font-black text-slate-900">{value}</span>
        <span className={cn(
          "text-[9px] font-mono font-bold px-1.5 py-0.5 rounded",
          trend === 'Stable' ? "bg-slate-200 text-slate-600" : trend.startsWith('+') ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
        )}>{trend}</span>
      </div>
    </div>
  );
}

function TimelineItem({ day, meal, status, time }: any) {
  return (
    <div className="flex items-center justify-between group">
      <div className="flex items-center gap-3">
        <div className={cn(
          "w-8 h-8 rounded-xl flex items-center justify-center text-[10px] font-black uppercase",
          status === 'Checked-in' ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
        )}>
          {meal[0]}
        </div>
        <div>
          <p className="text-[11px] font-black text-slate-900 tracking-tight">{meal}</p>
          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{day}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={cn("text-[10px] font-black uppercase tracking-tighter", status === 'Checked-in' ? "text-emerald-600" : "text-rose-500")}>{status}</p>
        <p className="text-[9px] text-slate-300 font-medium">{time}</p>
      </div>
    </div>
  );
}

function LegendItem({ color, label, value }: { color: string, label: string, value: string }) {
  return (
    <div className="flex items-center justify-between gap-12">
      <div className="flex items-center gap-3">
        <div className={cn("w-3 h-3 rounded-full shrink-0", color)}></div>
        <span className="text-xs font-bold text-slate-600 shrink-0">{label}</span>
      </div>
      <span className="text-[11px] font-black text-slate-900 bg-slate-50 px-2 py-0.5 rounded shadow-sm">{value}</span>
    </div>
  );
}
