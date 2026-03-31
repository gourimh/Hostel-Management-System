import React, { useState } from 'react';
import { PageHeader, PageContainer } from '../../components/Layout';
import Card, { CardTitle, CardContent } from '../../components/Card';
import { Select } from '../../components/FormInputs';
import Button from '../../components/Button';
import { BarChart3, Download } from 'lucide-react';
import Toast from '../../components/Toast';

const Reports = () => {
  const [reportType, setReportType] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const reportOptions = [
    { value: 'applications', label: 'Applications Report' },
    { value: 'payments', label: 'Payments Report' },
    { value: 'complaints', label: 'Complaints Report' },
    { value: 'occupancy', label: 'Occupancy Report' },
    { value: 'revenue', label: 'Revenue Report' },
  ];

  const handleGenerateReport = () => {
    if (!reportType) return;

    setLoading(true);
    setTimeout(() => {
      setToast({
        type: 'success',
        message: `${reportOptions.find(o => o.value === reportType)?.label || 'Report'} generated successfully`,
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <PageContainer className="animate-slideUp">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <PageHeader
        title="System Reports"
        subtitle="Generate system reports for analysis and insights"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Generator */}
        <Card className="shadow-sm border-slate-200 lg:col-span-1 h-fit sticky top-24">
          <CardTitle className="p-6 border-b border-slate-100">Generate Report</CardTitle>
          <CardContent className="p-6">
            <div className="space-y-5">
              <Select
                label="Report Type"
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                options={[
                  { value: '', label: 'Select a report...' },
                  ...reportOptions
                ]}
              />

              <Button
                variant="primary"
                onClick={handleGenerateReport}
                disabled={!reportType}
                isLoading={loading}
                className="w-full"
              >
                {!loading && <BarChart3 size={20} className="mr-2" />}
                Generate Report
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Available Reports */}
        <div className="lg:col-span-2">
          <Card className="shadow-sm border-slate-200">
            <CardTitle className="p-6 border-b border-slate-100">Available Reports</CardTitle>
            <CardContent className="p-6 space-y-4">
              {reportOptions.map((report) => (
                <div
                  key={report.value}
                  className="flex justify-between items-center p-5 bg-white border border-slate-100 rounded-xl hover:shadow-md hover:border-slate-200 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                      <FileTextIcon />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{report.label}</p>
                      <p className="text-sm font-medium text-slate-500 mt-0.5">Last generated: 2 days ago</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="hidden sm:flex">
                    <Download size={18} className="mr-2" /> Download
                  </Button>
                  <Button variant="outline" size="sm" className="flex sm:hidden px-3">
                    <Download size={18} />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
};

// Helper SVG component for consistency
const FileTextIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <line x1="10" y1="9" x2="8" y2="9"/>
  </svg>
);

export default Reports;
