import { 
  CreditCard, 
  Smartphone, 
  History, 
  ArrowUpRight, 
  ArrowDownLeft,
  Search,
  Filter,
  Download,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { Card, Button, Input } from '../components/ui';
import { formatCurrency, cn } from '../lib/utils';
import { useAuth } from '../hooks/useAuth';

export default function PaymentsPage() {
  const { profile } = useAuth();

  const transactions = [
    { id: 'TXN-9012', type: 'Credit', month: 'April 2026', amount: 4500, status: 'Success', date: 'Apr 02, 2026', method: 'UPI' },
    { id: 'TXN-8743', type: 'Debit', month: 'Dining Fine', amount: 200, status: 'Success', date: 'Mar 28, 2026', method: 'Internal' },
    { id: 'TXN-8521', type: 'Credit', month: 'March 2026', amount: 4500, status: 'Success', date: 'Mar 01, 2026', method: 'Card' },
    { id: 'TXN-8410', type: 'Credit', month: 'February 2026', amount: 4500, status: 'Success', date: 'Feb 03, 2026', method: 'Cash' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Wallet & Payments</h1>
          <p className="text-slate-500">Manage your mess fees and transaction history</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="hidden md:flex">
             <Download className="w-4 h-4 mr-2" />
             Statement
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 shadow-blue-200">
             <CreditCard className="w-4 h-4 mr-2" />
             Pay Monthly Fee
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
           {/* Digital Card */}
           <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white border-0 p-8 min-h-[220px] flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>
              <div className="relative flex justify-between items-start">
                <div>
                   <p className="text-xs font-medium text-slate-400 uppercase tracking-widest mb-1">MESS WALLET ID</p>
                   <p className="text-sm font-mono tracking-wider">{profile?.uid?.substring(0, 8).toUpperCase() || 'MM-874-901'}</p>
                </div>
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md">
                   <Smartphone className="w-5 h-5" />
                </div>
              </div>
              <div className="relative">
                 <p className="text-xs font-medium text-slate-400 mb-1">CURRENT BALANCE</p>
                 <h2 className="text-4xl font-bold">{formatCurrency(profile?.balance || 1250)}</h2>
              </div>
              <div className="relative flex justify-between items-end">
                <span className="text-xs font-bold text-emerald-400">ACTIVE</span>
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/RuPay_logo.svg/1024px-RuPay_logo.svg.png" className="h-4 brightness-0 invert opacity-50" alt="RuPay" />
              </div>
           </Card>

           <Card title="Quick Pay" subtitle="Choose your preferred method">
              <div className="grid grid-cols-2 gap-4">
                <PaymentMethodButton icon={Smartphone} label="UPI App" active />
                <PaymentMethodButton icon={CreditCard} label="Cards" />
                <PaymentMethodButton icon={History} label="Net Banking" />
                <Button variant="ghost" className="h-20 flex-col gap-2 rounded-2xl border border-slate-100 italic text-slate-400 text-[10px]">
                  More Coming Soon
                </Button>
              </div>
           </Card>

           <Card className="bg-amber-50/50 border-amber-100">
             <div className="flex gap-3">
               <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
               <div>
                  <h4 className="text-sm font-bold text-amber-900">May 2026 Fee Pending</h4>
                  <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                    Mess fees of ₹4,500 for May 2026 is now available. Pay by 5th May to avoid late charges.
                  </p>
               </div>
             </div>
           </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="flex flex-col h-full">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <h3 className="text-lg font-bold text-slate-900">Transaction History</h3>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input placeholder="Search records..." className="h-10 pl-10 w-full md:w-[200px]" />
                  </div>
                  <Button variant="ghost" size="icon" className="h-10 w-10">
                    <Filter className="w-4 h-4 text-slate-400" />
                  </Button>
                </div>
             </div>

             <div className="overflow-x-auto">
               <table className="w-full text-left">
                 <thead>
                   <tr className="border-b border-slate-50">
                     <th className="py-3 px-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Transaction</th>
                     <th className="py-3 px-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date & Time</th>
                     <th className="py-3 px-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Amount</th>
                     <th className="py-3 px-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-50">
                   {transactions.map((txn) => (
                     <tr key={txn.id} className="group hover:bg-slate-50 transition-colors">
                       <td className="py-4 px-2">
                         <div className="flex items-center gap-3">
                           <div className={cn(
                             "w-10 h-10 rounded-xl flex items-center justify-center",
                             txn.type === 'Credit' ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                           )}>
                             {txn.type === 'Credit' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                           </div>
                           <div>
                             <p className="text-sm font-bold text-slate-800">{txn.month}</p>
                             <p className="text-[10px] text-slate-400 font-mono">{txn.id}</p>
                           </div>
                         </div>
                       </td>
                       <td className="py-4 px-2">
                         <p className="text-sm text-slate-600 font-medium">{txn.date}</p>
                         <p className="text-xs text-slate-400">Via {txn.method}</p>
                       </td>
                       <td className="py-4 px-2">
                         <p className={cn(
                           "text-sm font-bold",
                           txn.type === 'Credit' ? "text-emerald-600" : "text-slate-900"
                         )}>
                           {txn.type === 'Credit' ? '+' : '-'}{formatCurrency(txn.amount)}
                         </p>
                        </td>
                       <td className="py-4 px-2">
                         <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 w-fit">
                            <CheckCircle2 className="w-3 h-3" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">{txn.status}</span>
                         </div>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
             
             <div className="mt-auto pt-6 text-center">
               <Button variant="ghost" className="text-slate-400 text-xs hover:text-slate-900">
                 View Older Transactions
               </Button>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function PaymentMethodButton({ icon: Icon, label, active }: any) {
  return (
    <button className={cn(
      "h-24 flex flex-col items-center justify-center gap-2 rounded-2xl border-2 transition-all p-4",
      active 
        ? "border-blue-600 bg-blue-50 text-blue-700 shadow-lg shadow-blue-100" 
        : "border-slate-100 hover:border-slate-200 text-slate-500"
    )}>
      <Icon className="w-6 h-6" />
      <span className="text-xs font-bold">{label}</span>
    </button>
  );
}
