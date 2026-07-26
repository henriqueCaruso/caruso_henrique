import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'emerald' | 'slate' | 'amber' | 'purple';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'slate', size = 'sm' }) => {
  const variantStyles = {
    blue: 'bg-blue-950/60 text-blue-300 border-blue-800/60',
    emerald: 'bg-emerald-950/60 text-emerald-300 border-emerald-800/60',
    slate: 'bg-slate-800/80 text-slate-300 border-slate-700/60',
    amber: 'bg-amber-950/60 text-amber-300 border-amber-800/60',
    purple: 'bg-purple-950/60 text-purple-300 border-purple-800/60',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded-md border whitespace-nowrap tracking-tight ${variantStyles[variant]} ${sizeStyles[size]}`}
    >
      {children}
    </span>
  );
};
