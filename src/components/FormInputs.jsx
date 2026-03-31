import React from 'react';
import { AlertCircle } from 'lucide-react';

const ErrorMessage = ({ error }) => {
  if (!error) return null;
  return (
    <span className="form-error">
      <AlertCircle size={14} />
      {error}
    </span>
  );
};

export const Input = ({ label, error, className = '', ...props }) => (
  <div className="form-group">
    {label && <label className="form-label">{label}</label>}
    <input
      className={`input ${error ? 'border-danger focus:ring-danger/20' : ''} ${className}`}
      {...props}
    />
    <ErrorMessage error={error} />
  </div>
);

export const Select = ({ label, error, options = [], className = '', ...props }) => (
  <div className="form-group">
    {label && <label className="form-label">{label}</label>}
    <select
      className={`input cursor-pointer bg-white ${error ? 'border-danger focus:ring-danger/20' : ''} ${className}`}
      {...props}
    >
      <option value="" disabled>Select an option</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
    <ErrorMessage error={error} />
  </div>
);

export const Textarea = ({ label, error, className = '', ...props }) => (
  <div className="form-group">
    {label && <label className="form-label">{label}</label>}
    <textarea
      className={`input resize-none py-3 ${error ? 'border-danger focus:ring-danger/20' : ''} ${className}`}
      {...props}
    />
    <ErrorMessage error={error} />
  </div>
);

export const Checkbox = ({ label, className = '', error, ...props }) => (
  <div className="form-group mb-4">
    <div className="flex items-center">
      <input
        type="checkbox"
        className={`w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary/20 transition-all cursor-pointer ${className}`}
        {...props}
      />
      {label && <label className="form-label ml-3 mb-0 cursor-pointer">{label}</label>}
    </div>
    <ErrorMessage error={error} />
  </div>
);

export default Input;
