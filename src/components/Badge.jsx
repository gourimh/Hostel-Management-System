import React from 'react';

export const Badge = ({ children, variant = 'primary', className = '' }) => {
  return (
    <span className={`badge badge-${variant} ${className}`}>
      {children}
    </span>
  );
};

export const Alert = ({ 
  children, 
  variant = 'info', 
  icon: Icon,
  title,
  onClose,
  className = ''
}) => {
  const bgColors = {
    info: 'bg-sky-50 border-sky-200 text-sky-800',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    error: 'bg-rose-50 border-rose-200 text-rose-800',
  };

  const iconColors = {
    info: 'text-info',
    success: 'text-success',
    warning: 'text-warning',
    error: 'text-danger',
  };

  return (
    <div
      className={`border rounded-xl shadow-sm p-4 flex gap-4 animate-slideUp ${bgColors[variant]} ${className}`}
    >
      {Icon && <Icon size={24} className={`flex-shrink-0 ${iconColors[variant]} mt-0.5`} />}
      <div className="flex-1">
        {title && <h4 className="font-semibold mb-1 tracking-tight">{title}</h4>}
        <p className="text-sm opacity-90">{children}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-lg hover:opacity-70 transition-opacity self-start focus:outline-none"
        >
          ×
        </button>
      )}
    </div>
  );
};

export const SkeletonLoader = ({ count = 5, height = 'h-12', className = '' }) => (
  <div className={`space-y-4 ${className}`}>
    {[...Array(count)].map((_, i) => (
      <div key={i} className={`${height} bg-slate-100 rounded-lg skeleton`} />
    ))}
  </div>
);

export default Badge;
