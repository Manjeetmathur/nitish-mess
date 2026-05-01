import { useState } from 'react';
import { 
  MessageSquare, 
  Search, 
  Plus, 
  Star, 
  ChevronRight, 
  User, 
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Card, Button, Input } from '../components/ui';
import { cn } from '../lib/utils';

export default function ComplaintsPage() {
  const [activeTab, setActiveTab] = useState<'my' | 'public'>('my');

  const complaints = [
    { id: 'CMP-102', subject: 'Water cooler not working in Wing B', status: 'Pending', date: '2 hours ago', rating: null },
    { id: 'CMP-098', subject: 'Dinner quality feedback - April 10', status: 'Resolved', date: 'Yesterday', rating: 4 },
    { id: 'CMP-085', subject: 'Found hair in lunch curry', status: 'Resolved', date: '3 days ago', rating: 1 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Feedback & Help</h1>
          <p className="text-slate-500">Voice your concerns or rate your dining experience</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700">
           <Plus className="w-4 h-4 mr-2" />
           Raise New Complaint
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex bg-white p-1 rounded-2xl border border-slate-100 w-fit">
            <button 
              onClick={() => setActiveTab('my')}
              className={cn("px-6 py-2 rounded-xl text-sm font-bold transition-all", activeTab === 'my' ? "bg-slate-900 text-white shadow-lg" : "text-slate-500 hover:text-slate-900")}
            >
              My Complaints
            </button>
            <button 
               onClick={() => setActiveTab('public')}
               className={cn("px-6 py-2 rounded-xl text-sm font-bold transition-all", activeTab === 'public' ? "bg-slate-900 text-white shadow-lg" : "text-slate-500 hover:text-slate-900")}
            >
              Public Feed
            </button>
          </div>

          <div className="space-y-4">
             {complaints.map((cmp) => (
               <div key={cmp.id}>
                 <Card className="group cursor-pointer hover:border-slate-300 transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
                        cmp.status === 'Resolved' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                      )}>
                        {cmp.status === 'Resolved' ? <CheckCircle2 className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-xs font-mono text-slate-400">{cmp.id}</span>
                          <span className={cn(
                            "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider",
                            cmp.status === 'Resolved' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                          )}>
                            {cmp.status}
                          </span>
                        </div>
                        <h3 className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">{cmp.subject}</h3>
                        <p className="text-xs text-slate-400 mt-1">{cmp.date} • Reference ID: MM-SEC-92</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 transition-colors" />
                  </div>
                  {cmp.rating && (
                    <div className="mt-4 pt-4 border-t border-slate-50 flex items-center gap-2">
                       <span className="text-xs font-medium text-slate-500">Your Rating:</span>
                       <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map(s => (
                            <Star key={s} className={cn("w-3 h-3", s <= cmp.rating! ? "fill-amber-400 text-amber-400" : "text-slate-200")} />
                          ))}
                       </div>
                    </div>
                  )}
                 </Card>
               </div>
             ))}
          </div>
        </div>

        <div className="space-y-8">
           <Card className="bg-gradient-to-br from-emerald-600 to-emerald-800 text-white border-0 shadow-lg shadow-emerald-100">
              <div className="flex items-center gap-3 mb-4">
                 <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
                   <Star className="w-5 h-5 text-white fill-white" />
                 </div>
                 <h3 className="font-bold">Daily Food Rating</h3>
              </div>
              <p className="text-emerald-50 text-sm mb-6 leading-relaxed">
                How was your breakfast today? Your honest rating helps us improve the quality.
              </p>
              <div className="flex justify-between mb-6">
                 {[1, 2, 3, 4, 5].map(s => (
                   <button key={s} className="w-10 h-10 rounded-full border border-white/30 hover:bg-white/20 transition-all flex items-center justify-center group">
                      <Star className="w-5 h-5 text-white group-hover:fill-white" />
                   </button>
                 ))}
              </div>
              <Button className="w-full bg-white text-emerald-700 hover:bg-emerald-50">Submit Rating</Button>
           </Card>

           <Card title="Support Center" subtitle="Direct contact with mess office">
              <div className="space-y-4">
                 <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                       <User className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                       <p className="text-xs font-bold text-slate-900">Mr. Rajesh Kumar</p>
                       <p className="text-[10px] text-slate-500">Mess Manager</p>
                    </div>
                 </div>
                 <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <p className="text-xs font-medium text-slate-600 mb-2">Office Hours</p>
                    <div className="flex items-center justify-between">
                       <span className="text-xs font-bold text-slate-900">Mon - Sat</span>
                       <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">10AM - 5PM</span>
                    </div>
                 </div>
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
}
