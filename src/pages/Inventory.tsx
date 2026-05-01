import { 
  Package, 
  Search, 
  Plus, 
  ArrowUpRight, 
  RefreshCcw, 
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Minus,
  Box
} from 'lucide-react';
import { Card, Button, Input } from '../components/ui';
import { cn } from '../lib/utils';

export default function InventoryPage() {
  const stockItems = [
    { name: 'Basmati Rice', qty: 450, unit: 'kg', threshold: 100, status: 'stable', usageTrend: 'increasing' },
    { name: 'Refined Oil', qty: 45, unit: 'L', threshold: 50, status: 'low', usageTrend: 'increasing' },
    { name: 'Potatoes (Fresh)', qty: 120, unit: 'kg', threshold: 40, status: 'stable', usageTrend: 'decreasing' },
    { name: 'Full Cream Milk', qty: 85, unit: 'L', threshold: 100, status: 'critical', usageTrend: 'stable' },
    { name: 'Sugar', qty: 150, unit: 'kg', threshold: 20, status: 'stable', usageTrend: 'decreasing' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Inventory Management</h1>
          <p className="text-slate-500">Monitor stock levels and restock schedules</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
             <RefreshCcw className="w-4 h-4 mr-2" />
             Stock Audit
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 shadow-blue-100">
             <Plus className="w-4 h-4 mr-2" />
             New PO
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <MetricCard label="System Status" value="Healthy" icon={TrendingUp} color="emerald" />
         <MetricCard label="Low Stock Items" value="3" icon={AlertTriangle} color="amber" />
         <MetricCard label="Items Restocked" value="12" icon={RefreshCcw} color="blue" />
         <MetricCard label="Total Categories" value="28" icon={Box} color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
           <Card className="h-full">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="font-bold text-slate-900">Current Stock Levels</h3>
                 <div className="relative">
                   <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                   <Input placeholder="Search inventory..." className="h-10 pl-10 w-full md:w-[250px]" />
                 </div>
              </div>

              <div className="space-y-6">
                {stockItems.map((item) => (
                  <div key={item.name} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center",
                            item.status === 'critical' ? "bg-red-50 text-red-600" : 
                            item.status === 'low' ? "bg-amber-50 text-amber-600" : 
                            "bg-slate-50 text-slate-400"
                          )}>
                             <Package className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-bold text-slate-900">{item.name}</p>
                              <UsageTrendIndicator trend={item.usageTrend} />
                            </div>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{item.status} STOCK</p>
                          </div>
                       </div>
                       <div className="text-right">
                          <p className="text-sm font-bold text-slate-900">{item.qty} {item.unit}</p>
                          <p className="text-[10px] text-slate-400 font-bold">Min: {item.threshold} {item.unit}</p>
                       </div>
                    </div>
                    <div className="w-full h-1.5 bg-slate-50 rounded-full overflow-hidden">
                       <div 
                         className={cn(
                           "h-full rounded-full transition-all duration-500",
                           item.status === 'critical' ? "bg-red-500" : 
                           item.status === 'low' ? "bg-amber-500" : 
                           "bg-emerald-500"
                         )}
                         style={{ width: `${Math.min(100, (item.qty/600) * 100)}%` }}
                       />
                    </div>
                  </div>
                ))}
              </div>
           </Card>
        </div>

        <div className="space-y-8">
           <Card title="Restock Schedule" subtitle="Upcoming vendor deliveries">
              <div className="space-y-4 shadow-sm bg-slate-50/50 rounded-2xl p-2 border border-slate-100">
                 <DeliveryItem day="Today" item="Dairy Products" vendor="Amul" />
                 <DeliveryItem day="Tomorrow" item="Fresh Vegetables" vendor="Local Market" />
                 <DeliveryItem day="Sat" item="Grain Supplies" vendor="ITC Bulk" />
              </div>
           </Card>

           <Card className="bg-indigo-600 text-white border-0 overflow-hidden relative">
              <div className="relative z-10">
                <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md w-fit mb-4">
                   <RefreshCcw className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">Predictive Ordering</h3>
                <p className="text-indigo-100 text-xs mb-6 leading-relaxed">
                  Smart AI assistant has analyzed your menu for next week and recommends ordering 40kg extra of Basmati Rice.
                </p>
                <Button className="w-full bg-white text-indigo-700 hover:bg-indigo-50">View Details</Button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/30 rounded-full -mr-16 -mt-16 blur-3xl"></div>
           </Card>
        </div>
      </div>
    </div>
  );
}

function UsageTrendIndicator({ trend }: { trend: string }) {
  if (trend === 'increasing') {
    return (
      <div className="flex items-center gap-1 bg-red-50 text-red-600 px-1.5 py-0.5 rounded text-[10px] font-black uppercase ring-1 ring-inset ring-red-100">
        <TrendingUp className="w-2.5 h-2.5" />
        High Use
      </div>
    );
  }
  if (trend === 'decreasing') {
    return (
      <div className="flex items-center gap-1 bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded text-[10px] font-black uppercase ring-1 ring-inset ring-emerald-100">
        <TrendingDown className="w-2.5 h-2.5" />
        Low Use
      </div>
    );
  }
  return (
    <div className="flex items-center gap-1 bg-slate-50 text-slate-500 px-1.5 py-0.5 rounded text-[10px] font-black uppercase ring-1 ring-inset ring-slate-100">
      <Minus className="w-2.5 h-2.5" />
      Stable
    </div>
  );
}

function MetricCard({ label, value, icon: Icon, color }: any) {
  const colors: any = {
    emerald: 'bg-emerald-50 text-emerald-600',
    blue: 'bg-blue-50 text-blue-600',
    amber: 'bg-amber-50 text-amber-600',
    purple: 'bg-purple-50 text-purple-600',
  };

  return (
    <Card className="p-4">
       <div className="flex gap-4 items-center">
         <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", colors[color])}>
           <Icon className="w-5 h-5" />
         </div>
         <div>
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
           <h3 className="text-xl font-bold text-slate-900">{value}</h3>
         </div>
       </div>
    </Card>
  );
}

function DeliveryItem({ day, item, vendor }: any) {
  return (
    <div className="flex items-center gap-3 p-3 bg-white hover:bg-slate-50 transition-colors rounded-xl border border-transparent hover:border-slate-200 group cursor-pointer">
       <div className="w-10 flex flex-col items-center border-r border-slate-100 pr-3">
          <span className="text-[10px] font-bold text-slate-400 uppercase">{day === 'Today' ? 'LV' : 'DUE'}</span>
          <span className="text-xs font-bold text-slate-900">{day}</span>
       </div>
       <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-slate-800 truncate">{item}</p>
          <p className="text-[10px] text-slate-500">{vendor}</p>
       </div>
       <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500" />
    </div>
  );
}
