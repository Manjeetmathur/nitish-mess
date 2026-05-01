import { 
  Users as UsersIcon, 
  Search, 
  Plus, 
  MapPin, 
  Phone, 
  Mail,
  ChevronRight,
  ShieldCheck,
  Clock,
  Calendar
} from 'lucide-react';
import { Card, Button, Input } from '../components/ui';
import { cn } from '../lib/utils';

export default function StaffPage() {
  const staff = [
    { name: 'Raj Kumar', role: 'Chief Manager', shift: 'Morning', status: 'On Duty', img: 'RK' },
    { name: 'Santosh Dev', role: 'Head Cook', shift: 'Full Time', status: 'On Duty', img: 'SD' },
    { name: 'Ajay Varma', role: 'Store Keeper', shift: 'Evening', status: 'Off Duty', img: 'AV' },
    { name: 'Meena Devi', role: 'Helper', shift: 'Morning', status: 'Break', img: 'MD' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Staff & Operations</h1>
          <p className="text-slate-500">Manage mess employees and duty schedules</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
             <Calendar className="w-4 h-4 mr-2" />
             Roster
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700">
             <Plus className="w-4 h-4 mr-2" />
             Add Staff
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="flex items-center gap-4">
           <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
             <UsersIcon className="w-5 h-5" />
           </div>
           <div>
             <p className="text-[10px] font-bold text-slate-400 uppercase">Total Staff</p>
             <h3 className="text-xl font-bold text-slate-900">24</h3>
           </div>
        </Card>
        <Card className="flex items-center gap-4">
           <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
             <ShieldCheck className="w-5 h-5" />
           </div>
           <div>
             <p className="text-[10px] font-bold text-slate-400 uppercase">On Duty</p>
             <h3 className="text-xl font-bold text-slate-900">12</h3>
           </div>
        </Card>
        <Card className="flex items-center gap-4">
           <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
             <Clock className="w-5 h-5" />
           </div>
           <div>
             <p className="text-[10px] font-bold text-slate-400 uppercase">Avg Shift</p>
             <h3 className="text-xl font-bold text-slate-900">8.5h</h3>
           </div>
        </Card>
        <Card className="flex items-center gap-4">
           <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
             <Mail className="w-5 h-5" />
           </div>
           <div>
             <p className="text-[10px] font-bold text-slate-400 uppercase">Alerts</p>
             <h3 className="text-xl font-bold text-slate-900">2</h3>
           </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
           <Card className="h-full">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="font-bold text-slate-900">Employee Directory</h3>
                 <div className="relative">
                   <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                   <Input placeholder="Search staff..." className="h-10 pl-10 w-full md:w-[250px]" />
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {staff.map((s) => (
                   <div key={s.name} className="p-4 rounded-2xl border border-slate-100 hover:border-slate-300 transition-all group flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        {s.img}
                      </div>
                      <div className="flex-1 min-w-0">
                         <h4 className="font-bold text-slate-900 truncate">{s.name}</h4>
                         <p className="text-xs text-slate-500">{s.role}</p>
                      </div>
                      <div className="text-right shrink-0">
                         <span className={cn(
                           "text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider",
                           s.status === 'On Duty' ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
                         )}>
                           {s.status}
                         </span>
                         <p className="text-[10px] text-slate-400 mt-1">{s.shift}</p>
                      </div>
                   </div>
                 ))}
              </div>
              <Button variant="ghost" className="w-full mt-6 text-slate-400 text-xs">Load More Employees</Button>
           </Card>
        </div>

        <div className="space-y-8">
           <Card title="Operational Quick Tools">
              <div className="space-y-3">
                 <ToolButton icon={Clock} label="Mark Attendance" />
                 <ToolButton icon={Mail} label="Broadcast to All Staff" />
                 <ToolButton icon={MapPin} label="Manage Delivery Points" />
                 <ToolButton icon={Plus} label="Assign Special Duty" />
              </div>
           </Card>

           <Card className="bg-slate-900 text-white border-0">
              <h3 className="font-bold mb-4">Daily Report Summary</h3>
              <div className="space-y-4">
                 <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Total Hours Logged</span>
                    <span className="font-bold">142h</span>
                 </div>
                 <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Overtime Requests</span>
                    <span className="font-bold text-amber-400">3 Pending</span>
                 </div>
                 <div className="w-full h-1.5 bg-white/10 rounded-full mt-4">
                    <div className="w-3/4 h-full bg-blue-500 rounded-full" />
                 </div>
                 <Button className="w-full mt-4 bg-white/10 hover:bg-white/20 border-white/20 text-white">Full Staff Report</Button>
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
}

function ToolButton({ icon: Icon, label }: any) {
  return (
    <button className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50 transition-all group">
       <div className="flex items-center gap-3">
          <Icon className="w-4 h-4 text-slate-400 group-hover:text-emerald-600" />
          <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900">{label}</span>
       </div>
       <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500" />
    </button>
  );
}
