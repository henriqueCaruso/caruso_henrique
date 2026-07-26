import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'emerald' | 'slate' | 'amber' | 'neutral';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'slate', size = 'sm' }) => {
  const variantStyles = {
    blue: 'bg-slate-800/90 text-blue-300 border-slate-700/60',
    emerald: 'bg-slate-800/90 text-emerald-300 border-slate-700/60',
    slate: 'bg-slate-800/60 text-slate-300 border-slate-700/50',
    amber: 'bg-slate-800/90 text-amber-300 border-slate-700/60',
    neutral: 'bg-slate-800/40 text-slate-400 border-slate-700/30',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
  };

  return (
    <span
      className={`inline-flex items-center font-mono font-medium rounded border whitespace-nowrap tracking-tight ${variantStyles[variant]} ${sizeStyles[size]}`}
    >
      {children}
    </span>
  );
};
