import React, { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
}

export function Card({ children, className, title, subtitle, ...props }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "bg-white rounded-super border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 overflow-hidden relative group card-shine",
        className
      )}
      {...props as any}
    >
      {(title || subtitle) && (
        <div className="mb-6 relative z-10">
          {title && <h3 className="text-xl font-black text-slate-900 tracking-tight font-display uppercase italic">{title}</h3>}
          {subtitle && <p className="text-[10px] text-slate-400 font-mono font-bold tracking-[0.2em] uppercase mt-1 opacity-70 italic">{subtitle}</p>}
        </div>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'premium';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
  type?: 'submit' | 'reset' | 'button';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  title?: string;
}

export function Button({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  isLoading,
  children,
  ...props 
}: ButtonProps) {
  const variants = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700 shadow-[0_10px_30px_rgba(37,99,235,0.2)] border-b-4 border-brand-800 active:border-b-0 active:translate-y-1',
    secondary: 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-[0_10px_30px_rgba(16,185,129,0.2)] border-b-4 border-emerald-800 active:border-b-0 active:translate-y-1',
    outline: 'border-2 border-slate-100 bg-white hover:bg-slate-50 text-slate-700 hover:border-slate-300 shadow-sm',
    ghost: 'bg-transparent hover:bg-slate-50 text-slate-600 font-medium',
    danger: 'bg-red-500 text-white hover:bg-red-600 shadow-[0_10px_30px_rgba(239,68,68,0.2)] border-b-4 border-red-800 active:border-b-0 active:translate-y-1',
    premium: 'bg-slate-950 text-white hover:bg-black shadow-[0_20px_50px_rgba(0,0,0,0.15)] border-b-4 border-slate-800 active:border-b-0 active:translate-y-1',
  };

  const sizes = {
    sm: 'px-6 py-2.5 text-[10px] font-mono font-black uppercase tracking-[0.2em] rounded-xl',
    md: 'px-8 py-3.5 text-[11px] font-mono font-black uppercase tracking-[0.2em] rounded-2xl',
    lg: 'px-12 py-5 text-xs font-mono font-black uppercase tracking-[0.3em] rounded-super',
    icon: 'p-4 rounded-2xl',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center transition-all disabled:opacity-50 disabled:pointer-events-none outline-none font-display',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-3" />
      ) : null}
      {children}
    </button>
  );
}

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "flex h-16 w-full rounded-2xl border-2 border-slate-50 bg-slate-50/50 px-8 py-4 text-base font-medium ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-8 focus:ring-brand-50 disabled:cursor-not-allowed disabled:opacity-50 transition-all shadow-inner",
        className
      )}
      {...props}
    />
  );
}
