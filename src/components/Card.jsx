import React from 'react';

const Card = ({ children, className = '' }) => {
  return (
    <div className={`card ${className}`}>
      {children}
    </div>
  );
};

export const CardTitle = ({ children, className = '' }) => (
  <h3 className={`text-lg font-semibold text-slate-800 tracking-tight mb-4 ${className}`}>{children}</h3>
);

export const CardContent = ({ children, className = '' }) => (
  <div className={`text-slate-600 ${className}`}>{children}</div>
);

export default Card;
