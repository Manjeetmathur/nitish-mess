import { ReactNode, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UtensilsCrossed, 
  Wallet, 
  BarChart3, 
  MessageSquare, 
  Package, 
  Users, 
  LogOut,
  Menu as MenuIcon,
  X,
  Bell,
  Moon,
  Sun,
  User as UserIcon,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../../hooks/useAuth';
import { auth } from '../../lib/firebase';
import { Button } from '../ui';
import { cn } from '../../lib/utils';

interface LayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: LayoutProps) {
  const location = useLocation();
  const { profile } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard, role: 'all' },
    { name: 'Menu', path: '/menu', icon: UtensilsCrossed, role: 'all' },
    { name: 'Payments', path: '/payments', icon: Wallet, role: 'all' },
    { name: 'Analytics', path: '/analytics', icon: BarChart3, role: 'admin' },
    { name: 'Complaints', path: '/complaints', icon: MessageSquare, role: 'all' },
    { name: 'Inventory', path: '/inventory', icon: Package, role: 'admin' },
    { name: 'Staff', path: '/staff', icon: Users, role: 'admin' },
  ];

  const filteredMenu = menuItems.filter(item => 
    item.role === 'all' || (profile?.role === 'admin' && item.role === 'admin')
  );

  const handleLogout = () => {
    auth.signOut();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] selection:bg-brand-100 selection:text-brand-900">
      {/* Mobile Toolbar */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-brand-600 p-1.5 rounded-lg text-white">
            <UtensilsCrossed className="w-4 h-4" />
          </div>
          <span className="font-display font-bold text-slate-900 tracking-tight">MessManager</span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(true)}>
          <MenuIcon className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex overflow-hidden h-screen">
        {/* Sidebar */}
        <AnimatePresence>
          {(isSidebarOpen || true) && (
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              className={cn(
                "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 lg:static lg:block transform transition-transform duration-300",
                !isSidebarOpen && "hidden lg:block"
              )}
            >
              <div className="h-full flex flex-col p-4">
                <div className="flex items-center gap-3 mb-8 px-2">
                  <div className="w-9 h-9 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm shadow-brand-200">
                    M
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display font-bold text-base tracking-tight text-slate-900">MessManager</span>
                    <span className="text-[9px] font-mono font-semibold text-slate-400 uppercase tracking-wider">v4.0.0</span>
                  </div>
                </div>

                <nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
                  {filteredMenu.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsSidebarOpen(false)}
                        className={cn(
                          "group flex items-center gap-3 p-3 rounded-xl transition-all relative",
                          isActive
                            ? "bg-brand-50 text-brand-600 font-semibold"
                            : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                        )}
                      >
                        <item.icon className={cn("w-4 h-4", isActive ? "text-brand-600" : "text-slate-400 group-hover:text-slate-600")} />
                        <span className="text-sm">{item.name}</span>
                        {isActive && (
                          <motion.div 
                            layoutId="sidebar-accent"
                            className="absolute left-0 w-1 h-6 bg-brand-600 rounded-full"
                          />
                        )}
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-auto pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3 p-2 mb-4 bg-slate-50 rounded-xl">
                    <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-500 font-bold text-xs">
                      {profile?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <p className="font-bold text-xs text-slate-900 truncate">{profile?.name || 'User'}</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">{profile?.role}</p>
                    </div>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 h-10 rounded-xl text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors text-xs font-bold"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                </div>
              </div>
              
              {/* Close Button on Mobile */}
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden absolute top-4 right-4 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 min-h-screen overflow-y-auto flex flex-col bg-[#F8FAFC]">
          <header className="hidden lg:flex items-center justify-between px-8 py-5 bg-white border-b border-slate-200 sticky top-0 z-40">
            <h2 className="text-xl font-display font-bold text-slate-900">
              {filteredMenu.find(m => m.path === location.pathname)?.name || 'Dashboard'}
            </h2>
            
            <div className="flex items-center gap-6">
              {profile?.role === 'student' && (
                <div className="flex flex-col items-end px-4 border-r border-slate-200">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Balance</span>
                  <span className="text-sm font-bold text-emerald-600">₹{profile?.balance || '0.00'}</span>
                </div>
              )}
              
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" className="relative group">
                  <Bell className="w-5 h-5 text-slate-400 group-hover:text-brand-600 transition-colors" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-brand-600 rounded-full border-2 border-white" />
                </Button>
                <Button size="sm" className="rounded-lg h-9 px-4">
                  <Plus className="w-4 h-4 mr-2" />
                  Action
                </Button>
              </div>
            </div>
          </header>

          <div className="p-6 lg:p-10 max-w-[1400px] mx-auto w-full">
            {children}
          </div>
        </main>
      </div>

      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
