import React from 'react';

export const PageHeader = ({ title, subtitle, action }) => (
  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-8 gap-4">
    <div>
      <h1 className="section-title">{title}</h1>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export const PageContainer = ({ children, className = '' }) => (
  <div className={`p-4 sm:p-6 lg:p-8 max-w-[1600px] mx-auto ${className}`}>
    {children}
  </div>
);

export const SectionDivider = () => <div className="my-8 border-t border-slate-200" />;

export const Grid = ({ children, columns = 2, gap = 6, className = '' }) => (
  <div
    className={`grid grid-cols-1 md:grid-cols-${columns} gap-${gap} ${className}`}
  >
    {children}
  </div>
);

export default PageHeader;
