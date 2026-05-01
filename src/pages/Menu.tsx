import { useState } from 'react';
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Flame, 
  Beef, 
  Carrot, 
  Droplets,
  Check,
  X,
  Plus,
  Zap,
  Sparkles,
  Loader2,
  Trash2,
  Save
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, Button, Input } from '../components/ui';
import { cn } from '../lib/utils';
import { MealType } from '../types';
import { useAuth } from '../hooks/useAuth';
import { getMealSuggestions, MealPlanSuggestion } from '../services/geminiService';

export default function MenuPage() {
  const { profile } = useAuth();
  const isAdmin = profile?.role === 'admin';
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAIPlanner, setShowAIPlanner] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<MealPlanSuggestion[]>([]);
  const [targets, setTargets] = useState({ calories: 2400, protein: 80, carbs: 300, fats: 70 });
  const [constraints, setConstraints] = useState('');
  
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  const [meals, setMeals] = useState([
    { 
      type: 'breakfast' as MealType, 
      items: ['Aloo Paratha', 'Curd', 'Butter', 'Pickle', 'Coffee'],
      calories: 450, protein: 12, carbs: 65, fats: 18,
      isBooked: true
    },
    { 
      type: 'lunch' as MealType, 
      items: ['Steam Rice', 'Dal Tadka', 'Paneer Butter Masala', 'Lachha Paratha', 'Salad', 'Curd'],
      calories: 850, protein: 28, carbs: 110, fats: 32,
      isBooked: true
    },
    { 
      type: 'dinner' as MealType, 
      items: ['Plain Roti', 'Mix Vegetable', 'Yellow Dal', 'Sewaiya Kheer'],
      calories: 600, protein: 18, carbs: 85, fats: 22,
      isBooked: false
    }
  ]);

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    try {
      const inventoryContext = "Basmati Rice (450kg), Refined Oil (45L), Potatoes (120kg), Milk (85L), Sugar (150kg)";
      const suggestions = await getMealSuggestions({
        nutritionalTargets: targets,
        constraints,
        inventory: inventoryContext
      });
      setAiSuggestions(suggestions);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const applyAISuggestion = () => {
    if (aiSuggestions.length > 0) {
      const newMeals = aiSuggestions.map(s => ({
        type: s.mealType,
        items: s.items,
        calories: s.calories,
        protein: s.protein,
        carbs: s.carbs,
        fats: s.fats,
        isBooked: false
      }));
      setMeals(newMeals);
      setAiSuggestions([]);
      setShowAIPlanner(false);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            Weekly Menu
            {isAdmin && <span className="bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded-full text-[10px] uppercase font-black tracking-widest border border-blue-200">Admin Mode</span>}
          </h1>
          <p className="text-slate-500 font-medium mt-1">Plan and book your meals in advance</p>
        </div>
        
        <div className="flex gap-3">
          {isAdmin && (
            <Button 
              onClick={() => setShowAIPlanner(!showAIPlanner)}
              className="font-bold uppercase tracking-widest text-[10px] h-10 px-6 bg-slate-900 shadow-xl shadow-slate-200 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              AI Planner
            </Button>
          )}
          <div className="flex items-center gap-2 bg-white p-1 rounded-2xl shadow-sm border border-slate-100">
             <Button variant="ghost" size="icon" className="h-10 w-10">
               <ChevronLeft className="w-5 h-5" />
             </Button>
            <div className="flex items-center gap-1 px-2">
              {weekDays.map(day => (
                <button 
                  key={day}
                  className={cn(
                    "w-12 h-16 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer",
                    day === 'Wed' ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "hover:bg-slate-50 text-slate-500"
                  )}
                >
                  <span className="text-[10px] font-bold uppercase tracking-tight opacity-80">{day}</span>
                  <span className="text-lg font-bold">12</span>
                </button>
              ))}
            </div>
             <Button variant="ghost" size="icon" className="h-10 w-10">
               <ChevronRight className="w-5 h-5" />
             </Button>
          </div>
        </div>
      </div>

      {/* AI Planner Modal/Section */}
      <AnimatePresence>
        {showAIPlanner && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="bg-blue-50/50 border-blue-100" title="AI Menu Intelligence" subtitle="Optimize menu based on nutrition, stock, and preferences">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Daily Calorie Target</label>
                      <Input 
                        type="number" 
                        value={targets.calories} 
                        onChange={(e) => setTargets({...targets, calories: parseInt(e.target.value)})}
                        className="bg-white border-blue-100 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Protein Target (g)</label>
                      <Input 
                        type="number" 
                        value={targets.protein} 
                        onChange={(e) => setTargets({...targets, protein: parseInt(e.target.value)})}
                        className="bg-white border-blue-100 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Constraints & Preferences</label>
                    <textarea 
                      placeholder="e.g. Must include Paneer on Wed, No spicy food for breakfast, prioritize low-stock items like Rice."
                      value={constraints}
                      onChange={(e) => setConstraints(e.target.value)}
                      className="w-full h-24 p-4 rounded-xl bg-white border border-blue-100 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-300"
                    />
                  </div>
                  <Button 
                    onClick={handleGenerateAI}
                    isLoading={isGenerating}
                    className="w-full h-12 bg-blue-600 hover:bg-blue-700 font-bold uppercase tracking-widest text-xs gap-3 shadow-lg shadow-blue-100"
                  >
                    {!isGenerating && <Zap className="w-4 h-4" />}
                    Generate Optimal Menu
                  </Button>
                </div>

                <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-inner">
                  {aiSuggestions.length > 0 ? (
                    <div className="space-y-6">
                      <div className="flex justify-between items-center">
                        <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">AI Suggestions</h4>
                        <Button variant="ghost" size="sm" onClick={() => setAiSuggestions([])} className="text-slate-400 hover:text-red-500">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                        {aiSuggestions.map((s, i) => (
                          <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 relative group overflow-hidden">
                            <div className="relative z-10">
                              <div className="flex justify-between items-start mb-2">
                                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{s.mealType}</span>
                                <span className="text-[10px] font-bold text-slate-400">{s.calories} kcal</span>
                              </div>
                              <p className="text-xs font-bold text-slate-800 leading-tight">{s.items.join(', ')}</p>
                              <p className="text-[10px] text-slate-500 italic mt-2 leading-relaxed bg-blue-50/50 p-2 rounded-lg border border-blue-100/30">
                                <span className="font-bold text-blue-700 not-italic mr-1">AI:</span> {s.aiReasoning}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <Button onClick={applyAISuggestion} className="w-full bg-emerald-500 hover:bg-emerald-600 font-black uppercase text-[10px] tracking-widest rounded-xl h-10 shadow-lg shadow-emerald-50">
                        <Save className="w-4 h-4 mr-2" /> Apply Menu to Wed, 12 May
                      </Button>
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-40">
                      <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
                        <Sparkles className="w-6 h-6 text-slate-400" />
                      </div>
                      <p className="text-sm font-bold text-slate-500">No suggestions yet</p>
                      <p className="text-[10px] text-slate-400 font-medium mt-1">Configure targets and hit generate to see AI magic</p>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Meals Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {meals.map((meal) => (
           <MealCard key={meal.type} meal={meal} />
         ))}
      </div>

      {/* Special Requests & Emergency */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card title="Emergency Food Request" subtitle="For unexpected late entries or illness">
           <p className="text-sm text-slate-600 mb-6">
             Request a simple meal (Khichdi/Porridge) outside of regular hours. Valid for emergencies only.
           </p>
           <Button variant="outline" className="w-full">
             Request Emergency Meal
           </Button>
        </Card>
        <Card title="Leave Application" subtitle="Plan your upcoming absences">
           <p className="text-sm text-slate-600 mb-6">
             Applying for leave at least 24 hours in advance helps reduce food waste and mess charges.
           </p>
           <div className="flex gap-4">
             <Button variant="secondary" className="flex-1">Apply for Mess Off</Button>
             <Button variant="ghost">View Schedule</Button>
           </div>
        </Card>
      </div>
    </div>
  );
}

function MealCard({ meal }: { meal: any; key?: any }) {
  const [isBooked, setIsBooked] = useState(meal.isBooked);
  
  const gradients: any = {
    breakfast: 'from-orange-500 to-amber-500',
    lunch: 'from-blue-500 to-indigo-600',
    dinner: 'from-slate-700 to-slate-900',
  };

  return (
    <Card className={cn(
      "p-0 border-0 shadow-xl shadow-slate-100 overflow-hidden group hover:shadow-2xl transition-all duration-500 relative",
      isBooked && "ring-2 ring-emerald-500 ring-offset-4"
    )}>
      <AnimatePresence>
        {isBooked && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute top-4 right-4 z-20"
          >
            <div className="bg-emerald-500 text-white px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-200 flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 stroke-[3px]" />
              Confirmed
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={cn("h-32 p-6 flex flex-col justify-end text-white bg-gradient-to-br transition-all duration-500", gradients[meal.type], isBooked && "opacity-90")}>
        <div className="flex items-center justify-between">
           <div>
             <span className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-1 block">TODAY'S SPECIAL</span>
             <h3 className="text-xl font-black capitalize tracking-tight">{meal.type}</h3>
           </div>
           <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
              <Calendar className="w-5 h-5" />
           </div>
        </div>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ON THE MENU</label>
          <div className="flex flex-wrap gap-2">
            {meal.items.map((item: string) => (
              <span key={item} className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-xs font-bold text-slate-600">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 pb-6 border-b border-slate-100">
          <Nutrient label="Calories" value={meal.calories} icon={Flame} color="text-orange-500" />
          <Nutrient label="Protein" value={meal.protein} unit="g" icon={Beef} color="text-red-500" />
          <Nutrient label="Carbs" value={meal.carbs} unit="g" icon={Carrot} color="text-emerald-500" />
          <Nutrient label="Fats" value={meal.fats} unit="g" icon={Droplets} color="text-blue-500" />
        </div>

        <div className="flex items-center gap-3">
          {isBooked ? (
            <div className="flex-1 flex gap-2">
              <div className="flex-1 h-12 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-xl flex items-center justify-center font-black tracking-widest text-[10px] uppercase">
                <Check className="w-4 h-4 mr-2" />
                Meal Reserved
              </div>
              <Button 
                variant="outline" 
                size="icon" 
                className="h-12 w-12 text-red-400 hover:bg-rose-50 hover:text-rose-600 border-rose-100 rounded-xl group/cancel"
                onClick={() => setIsBooked(false)}
                title="Cancel Booking"
              >
                <X className="w-5 h-5 group-hover/cancel:rotate-90 transition-transform" />
              </Button>
            </div>
          ) : (
            <Button 
              className="w-full h-12 bg-slate-900 text-white hover:bg-slate-800 font-black tracking-widest text-[10px] uppercase rounded-xl shadow-xl shadow-slate-200 transition-all hover:translate-y-[-2px] active:translate-y-0"
              onClick={() => setIsBooked(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Book This Meal
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}

function Nutrient({ label, value, unit = '', icon: Icon, color }: any) {
  return (
    <div className="flex flex-col items-center">
      <Icon className={cn("w-4 h-4 mb-1.5", color)} />
      <span className="text-sm font-black text-slate-900">{value}{unit}</span>
      <span className="text-[9px] font-black text-slate-400 uppercase">{label}</span>
    </div>
  );
}
