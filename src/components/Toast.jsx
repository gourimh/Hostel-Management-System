import React from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

const Toast = ({ message, type = 'info', onClose, autoClose = true }) => {
  React.useEffect(() => {
    if (autoClose) {
      const timer = setTimeout(onClose, 4000);
      return () => clearTimeout(timer);
    }
  }, [autoClose, onClose]);

  const icons = {
    success: <CheckCircle size={20} />,
    error: <AlertCircle size={20} />,
    warning: <AlertTriangle size={20} />,
    info: <Info size={20} />,
  };

  const colors = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    error: 'bg-rose-50 border-rose-200 text-rose-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    info: 'bg-sky-50 border-sky-200 text-sky-800',
  };

  const iconColors = {
    success: 'text-success',
    error: 'text-danger',
    warning: 'text-warning',
    info: 'text-info',
  };

  return (
    <div
      className={`fixed top-4 right-4 flex items-center gap-3 px-4 py-3.5 rounded-xl border ${colors[type]} animate-slideInRight z-[120] shadow-md max-w-sm`}
    >
      <span className={iconColors[type]}>{icons[type]}</span>
      <p className="text-sm font-medium pr-2 leading-relaxed">{message}</p>
      <button
        onClick={onClose}
        className="ml-auto hover:opacity-70 transition-opacity focus:outline-none flex-shrink-0"
      >
        <X size={16} />
      </button>
    </div>
  );
};

export default Toast;
