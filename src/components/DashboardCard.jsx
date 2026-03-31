import React from 'react';

const DashboardCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  color = 'primary',
  trend,
  className = '',
}) => {
  const bgColors = {
    primary: 'bg-indigo-50 text-indigo-600',
    success: 'bg-emerald-50 text-emerald-600',
    danger: 'bg-rose-50 text-rose-600',
    warning: 'bg-amber-50 text-amber-600',
    info: 'bg-sky-50 text-sky-600',
  };

  return (
    <div className={`card flex flex-col justify-between ${className}`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-slate-500 text-sm font-medium mb-1.5">{title}</p>
          <h3 className="text-3xl font-bold text-slate-900 mb-1 tracking-tight">{value}</h3>
          {subtitle && <p className="text-slate-500 text-sm">{subtitle}</p>}
        </div>
        {Icon && (
          <div className={`p-3 rounded-xl ${bgColors[color]}`}>
            <Icon size={24} strokeWidth={2.5} />
          </div>
        )}
      </div>
      {trend && (
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center">
          <span
            className={`text-sm font-semibold flex items-center gap-1 ${
              trend.positive ? 'text-success' : 'text-danger'
            }`}
          >
            {trend.positive ? '+' : '-'}{trend.value}% 
          </span>
          <span className="text-slate-400 text-sm ml-2">{trend.label}</span>
        </div>
      )}
    </div>
  );
};

export default DashboardCard;
