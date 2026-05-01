import React, { useState } from 'react';
import { 
  signInWithPopup,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UtensilsCrossed, 
  ArrowRight, 
  Mail, 
  Lock, 
  ShieldCheck, 
  KeyRound, 
  Building2, 
  Home, 
  CheckCircle2, 
  ChevronLeft,
  ChevronRight,
  User,
  Leaf,
  Flame,
  Info
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Button, Card, Input } from '../components/ui';
import { cn } from '../lib/utils';

export default function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);

  const [isLogin, setIsLogin] = useState(queryParams.get('mode') !== 'register');
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'student' | 'admin'>('student');
  const [hostelId, setHostelId] = useState('');
  const [roomNo, setRoomNo] = useState('');
  const [dietaryPreference, setDietaryPreference] = useState<'veg' | 'non-veg'>('veg');
  const [loading, setLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [error, setError] = useState('');

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleEmailAuth = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    // Validation before final step
    if (!isLogin && step < 3 && role === 'student') {
      nextStep();
      return;
    }

    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        await updateProfile(user, { displayName: name });
        
        const path = `users/${user.uid}`;
        try {
          await setDoc(doc(db, 'users', user.uid), {
            uid: user.uid,
            email: user.email,
            name,
            role,
            hostelId: role === 'student' ? hostelId : null,
            roomNo: role === 'student' ? roomNo : null,
            dietaryPreference: role === 'student' ? dietaryPreference : null,
            balance: role === 'student' ? 1000 : 0,
            createdAt: new Date().toISOString(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, path);
        }
      }
      navigate('/');
    } catch (err: any) {
      console.error('Email Auth Error:', err.code, err.message);
      if (err.code === 'auth/operation-not-allowed') {
        setError('Email/Password sign-in is not enabled in the Firebase console. Please go to Authentication > Sign-in method and enable Email/Password.');
      } else if (err.code === 'auth/invalid-credential' || err.code === 'auth/invalid-login-credentials') {
        setError(isLogin 
          ? 'Invalid email or password. If you originally signed up with Google, please use the Google login button above.' 
          : 'Registration failed: Invalid credentials. Please ensure your email is formatted correctly.');
      } else if (err.code === 'auth/user-not-found') {
        setError('Account not found. Please register by switching to "Sign Up" above.');
      } else if (err.code === 'auth/email-already-in-use') {
        setError('This email is already registered. Please switch to "Login" or use a different email.');
      } else if (err.code === 'auth/wrong-password') {
        setError('Incorrect password. Please try again or use "Forgot Password".');
      } else if (err.code === 'auth/weak-password') {
        setError('Password is too weak. Please use at least 6 characters.');
      } else if (err.code === 'auth/network-request-failed') {
        setError('Network error. Please check your internet connection and try again.');
      } else {
        setError(err.message || 'Authentication failed. Please try again.');
      }
      // If error happens in registration, go back to step 1
      if (!isLogin) setStep(1);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!email) {
      setError('Please enter your email to receive a reset link.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await sendPasswordResetEmail(auth, email);
      setResetSent(true);
      setError('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      const docRef = doc(db, 'users', user.uid);
      try {
        const docSnap = await getDoc(docRef);
        
        if (!docSnap.exists()) {
          const isAdminEmail = user.email === 'nitishpoddar657@gmail.com' || user.email === 'nitishpoddar7890@gmail.com';
          await setDoc(docRef, {
            uid: user.uid,
            email: user.email,
            name: user.displayName || 'New User',
            role: isAdminEmail ? 'admin' : 'student',
            balance: isAdminEmail ? 0 : 1000,
            createdAt: new Date().toISOString(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
      }
      navigate('/');
    } catch (err: any) {
      console.error('Google Auth Error:', err.code, err.message);
      if (err.code === 'auth/operation-not-allowed') {
        setError('Google sign-in is not enabled in the Firebase console. Please enable it in Authentication > Sign-in method.');
      } else if (err.code === 'auth/popup-blocked') {
        setError('Login popup was blocked by your browser. Please allow popups for this site.');
      } else if (err.code === 'auth/popup-closed-by-user') {
        setError('Login popup was closed before completion. Please try again.');
      } else if (err.code === 'auth/network-request-failed') {
        console.error('Network failure detected during Google sign-in. Domains involved: accounts.google.com, googleapis.com.');
        setError('Network error: Connection to authentication server failed. Check your internet connection or ad-blocker.');
      } else if (err.code === 'auth/invalid-credential') {
        setError('The Google account provided invalid credentials. This can happen if the login was cancelled or the session expired.');
      } else {
        setError(err.message || 'An error occurred during Google sign-in.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen mesh-bg noise-overlay flex items-center justify-center p-6 selection:bg-brand-100 selection:text-brand-900 overflow-hidden relative">
      <div className="hidden lg:block fixed inset-0 z-0 opacity-40">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-brand-100 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-blue-100 rounded-full blur-[150px]"></div>
      </div>

      <div className="w-full max-w-xl relative z-10">
        <div className="flex flex-col items-center mb-6 text-center px-4">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-brand-600 p-5 rounded-[2rem] shadow-2xl shadow-brand-200 mb-6 ring-[12px] ring-brand-50"
          >
            <UtensilsCrossed className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter font-display uppercase italic">MessManager <span className="text-gradient">Ultra</span></h1>
          <p className="text-slate-400 mt-4 font-medium max-w-sm leading-relaxed text-sm">The high-precision intelligence engine for institutional dining. Access your student identity node.</p>
        </div>

        <Card className="shadow-[0_50px_100px_rgba(0,0,0,0.06)] rounded-super border-slate-100/50 p-0 overflow-hidden">
          <div className="p-8 pb-0">
            {/* Primary Action: Google Login */}
            <div className="space-y-4 mb-8">
              <p className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest text-center">Fast Connect System (Recommended)</p>
              <Button 
                type="button"
                onClick={handleGoogleLogin} 
                className="w-full h-16 uppercase tracking-[0.2em] font-mono font-black gap-4 text-white bg-slate-900 hover:bg-slate-800 border-none shadow-2xl shadow-slate-200 rounded-2xl group transition-all" 
                isLoading={loading}
              >
                <img src="https://www.google.com/favicon.ico" className="w-5 h-5 brightness-200 group-hover:brightness-100 transition-all" alt="Google icon" />
                Institutional G-Suite Connect
              </Button>
              <p className="text-[9px] text-slate-400 text-center font-medium">Connect instantly using your university Google account.</p>
            </div>

            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
              <div className="relative flex justify-center text-[10px] uppercase font-black tracking-widest"><span className="bg-white px-4 text-slate-300">Legacy Identity Protocol</span></div>
            </div>

            <div className="flex bg-slate-50 p-1 rounded-2xl mb-8 border border-slate-100 shadow-inner">
              <button
                type="button"
                onClick={() => { setIsLogin(true); setStep(1); }}
                className={cn(
                  "flex-1 py-4 text-[10px] font-mono font-black uppercase tracking-[0.2em] rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-2",
                  isLogin ? "bg-white text-brand-600 shadow-xl border border-slate-100" : "text-slate-400 hover:text-slate-600"
                )}
              >
                Identification
              </button>
              <button
                type="button"
                onClick={() => setIsLogin(false)}
                className={cn(
                  "flex-1 py-4 text-[10px] font-mono font-black uppercase tracking-[0.2em] rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-2",
                  !isLogin ? "bg-white text-brand-600 shadow-xl border border-slate-100" : "text-slate-400 hover:text-slate-600"
                )}
              >
                Registry
              </button>
            </div>
            
            {/* Progress Bar for Registration */}
            {!isLogin && (
              <div className="flex items-center gap-2 mb-8 px-2">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex-1 flex flex-col gap-2">
                    <div className={cn(
                      "h-2 rounded-full transition-all duration-500",
                      step >= s ? "bg-brand-600" : "bg-slate-100"
                    )} />
                    <span className={cn(
                      "text-[9px] font-mono font-black uppercase tracking-widest",
                      step === s ? "text-brand-600" : "text-slate-300"
                    )}>
                      {s === 1 ? 'Node Setup' : s === 2 ? 'Infrastructure' : 'Lifestyle Plan'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-8 pt-0">
            <form onSubmit={handleEmailAuth} className="space-y-6">
              <AnimatePresence mode="wait">
                {isLogin ? (
                  <motion.div
                    key="login"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-6"
                  >
                    <div className="space-y-3">
                      <label className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest ml-1">Identity Terminal (Email)</label>
                      <div className="relative">
                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                          className="pl-14 h-16 bg-slate-50 border-transparent focus:border-brand-500 focus:ring-4 focus:ring-brand-50 transition-all text-sm rounded-2xl"
                          type="email"
                          placeholder="node_id@institution.edu"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-end mb-1 px-1">
                        <label className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest">Access Key (Password)</label>
                        <button 
                          type="button" 
                          onClick={handleResetPassword}
                          className="text-[10px] font-mono font-black text-brand-600 uppercase tracking-widest hover:text-brand-700 transition-colors"
                        >
                          Reset Key
                        </button>
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                          className="pl-14 h-16 bg-slate-50 border-transparent focus:border-brand-500 focus:ring-4 focus:ring-brand-50 transition-all text-sm rounded-2xl"
                          type="password"
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`step-${step}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-5"
                  >
                    {step === 1 && (
                      <div className="space-y-6">
                        <div className="space-y-3">
                          <label className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest ml-1">Account Role Integration</label>
                          <div className="grid grid-cols-2 gap-4">
                            <button
                              type="button"
                              onClick={() => setRole('student')}
                              className={cn(
                                "p-6 rounded-[2rem] border-2 transition-all group relative overflow-hidden text-left",
                                role === 'student' ? "border-brand-600 bg-brand-50/50" : "border-slate-100 bg-white hover:border-slate-200"
                              )}
                            >
                              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all", role === 'student' ? "bg-brand-600 text-white shadow-lg shadow-brand-200" : "bg-slate-100 text-slate-400")}>
                                <User className="w-6 h-6" />
                              </div>
                              <p className={cn("text-xs font-mono font-black uppercase tracking-widest", role === 'student' ? "text-brand-700" : "text-slate-500")}>Student</p>
                              <p className="text-[10px] text-slate-400 mt-2 font-medium leading-tight">Access biological fueling node</p>
                            </button>
                            <button
                              type="button"
                              onClick={() => setRole('admin')}
                              className={cn(
                                "p-6 rounded-[2rem] border-2 transition-all group relative overflow-hidden text-left",
                                role === 'admin' ? "border-brand-600 bg-brand-50/50" : "border-slate-100 bg-white hover:border-slate-200"
                              )}
                            >
                              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all", role === 'admin' ? "bg-brand-600 text-white shadow-lg shadow-brand-200" : "bg-slate-100 text-slate-400")}>
                                <ShieldCheck className="w-6 h-6" />
                              </div>
                              <p className={cn("text-xs font-mono font-black uppercase tracking-widest", role === 'admin' ? "text-brand-700" : "text-slate-500")}>Command</p>
                              <p className="text-[10px] text-slate-400 mt-2 font-medium leading-tight">Manage logistic trajectory</p>
                            </button>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest ml-1">Personal Descriptor</label>
                          <div className="relative">
                            <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                              className="pl-14 h-16 bg-slate-50 border-transparent focus:border-brand-500 focus:ring-4 focus:ring-brand-50 transition-all text-sm rounded-2xl"
                              placeholder="Entity Name (e.g. Rahul J.)"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <label className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest ml-1">Email Node</label>
                            <Input
                              className="h-16 bg-slate-50 border-transparent focus:border-brand-500 rounded-2xl focus:ring-4 focus:ring-brand-50 text-sm"
                              type="email"
                              placeholder="node@hostel.edu"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              required
                            />
                          </div>
                          <div className="space-y-3">
                            <label className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest ml-1">Access Key</label>
                            <Input
                              className="h-16 bg-slate-50 border-transparent focus:border-brand-500 rounded-2xl focus:ring-4 focus:ring-brand-50 text-sm"
                              type="password"
                              placeholder="••••••••"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              required
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                        <div className="bg-brand-50 p-6 rounded-[2.5rem] border border-brand-100 mb-6 flex items-start gap-5">
                          <div className="bg-white p-3 rounded-2xl border border-brand-100 shadow-sm text-brand-600">
                            <Building2 className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="text-xs font-mono font-black text-slate-900 uppercase tracking-widest">Network Infrastructure</h4>
                            <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed font-medium">Assign your operational block. Precision is required for biological mapping.</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-3">
                            <label className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest ml-1">Hostel Command ID</label>
                            <div className="relative">
                              <Building2 className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                              <Input
                                className="pl-14 h-16 bg-slate-50 border-transparent focus:border-brand-500 rounded-2xl focus:ring-4 focus:ring-brand-50 text-base font-black font-display tracking-tight"
                                placeholder="BLOCK_A"
                                value={hostelId}
                                onChange={(e) => setHostelId(e.target.value)}
                                required
                              />
                            </div>
                          </div>
                          <div className="space-y-3">
                            <label className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest ml-1">Node Room #</label>
                            <div className="relative">
                              <Home className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                              <Input
                                className="pl-14 h-16 bg-slate-50 border-transparent focus:border-brand-500 rounded-2xl focus:ring-4 focus:ring-brand-50 text-base font-black font-display tracking-tight"
                                placeholder="302"
                                value={roomNo}
                                onChange={(e) => setRoomNo(e.target.value)}
                                required
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Dietary Preference</label>
                          <div className="grid grid-cols-1 gap-4">
                            <button
                              type="button"
                              onClick={() => setDietaryPreference('veg')}
                              className={cn(
                                "p-5 rounded-3xl border-2 transition-all flex items-center justify-between group",
                                dietaryPreference === 'veg' ? "border-emerald-500 bg-emerald-50/50" : "border-slate-100 bg-white"
                              )}
                            >
                              <div className="flex items-center gap-4">
                                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-all", dietaryPreference === 'veg' ? "bg-emerald-500 text-white animate-pulse" : "bg-slate-100 text-slate-400")}>
                                  <Leaf className="w-6 h-6" />
                                </div>
                                <div className="text-left">
                                  <p className={cn("text-sm font-black uppercase tracking-widest", dietaryPreference === 'veg' ? "text-emerald-700" : "text-slate-700")}>Pure Vegetarian</p>
                                  <p className="text-[10px] text-slate-400 font-medium">Priority for veg counters & special thalis</p>
                                </div>
                              </div>
                              {dietaryPreference === 'veg' && <CheckCircle2 className="w-6 h-6 text-emerald-500" />}
                            </button>

                            <button
                              type="button"
                              onClick={() => setDietaryPreference('non-veg')}
                              className={cn(
                                "p-5 rounded-3xl border-2 transition-all flex items-center justify-between group",
                                dietaryPreference === 'non-veg' ? "border-red-500 bg-red-50/50" : "border-slate-100 bg-white"
                              )}
                            >
                              <div className="flex items-center gap-4">
                                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-all", dietaryPreference === 'non-veg' ? "bg-red-500 text-white animate-pulse" : "bg-slate-100 text-slate-400")}>
                                  <Flame className="w-6 h-6" />
                                </div>
                                <div className="text-left">
                                  <p className={cn("text-sm font-black uppercase tracking-widest", dietaryPreference === 'non-veg' ? "text-red-700" : "text-slate-700")}>Non-Vegetarian</p>
                                  <p className="text-[10px] text-slate-400 font-medium">Includes chicken/egg days in meal plan</p>
                                </div>
                              </div>
                              {dietaryPreference === 'non-veg' && <CheckCircle2 className="w-6 h-6 text-red-500" />}
                            </button>
                          </div>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-2xl flex gap-3 border border-slate-100">
                          <Info className="w-4 h-4 text-slate-400 shrink-0" />
                          <p className="text-[10px] text-slate-400 italic">You can always update these preferences later from your profile settings.</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {error && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex gap-3 bg-red-50 p-4 rounded-2xl border border-red-100">
                  <div className="w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center shrink-0 text-[10px] font-bold">!</div>
                  <p className="text-[11px] text-red-600 font-bold leading-tight">{error}</p>
                </motion.div>
              )}

              {resetSent && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-emerald-50 text-emerald-700 rounded-2xl border border-emerald-100 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5" />
                  <p className="text-[11px] font-bold">Password reset email sent! Check your inbox.</p>
                </motion.div>
              )}

              <div className="flex gap-4 pt-4">
                {!isLogin && step > 1 && (
                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={() => !loading && prevStep()}
                    className="w-24 h-16 rounded-2xl border-2 font-mono font-black uppercase tracking-widest text-[10px]"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </Button>
                )}
                <Button 
                  type="submit" 
                  className={cn(
                    "flex-1 h-16 uppercase tracking-[0.2em] font-mono font-black text-xs transition-all shadow-2xl",
                    isLogin ? "shadow-brand-300 bg-brand-600" : "shadow-brand-200 bg-brand-600"
                  )} 
                  isLoading={loading}
                >
                  {isLogin ? 'Establish Link' : (step === 3 || role === 'admin' ? 'Finalize Node' : 'Continue Integration')}
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </form>

            <div className="mt-8 pt-8 border-t border-slate-50 text-center">
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">
                Secure Campus Portal • v4.2.0-ULTRA
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
