import React, { useState, useEffect } from 'react';
import { PageHeader, PageContainer } from '../../components/Layout';
import Card, { CardTitle, CardContent } from '../../components/Card';
import Table from '../../components/Table';
import { Badge, SkeletonLoader } from '../../components/Badge';
import { Clock, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import Button from '../../components/Button';

const ComplaintStatus = () => {
  const [loading, setLoading] = useState(true);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setComplaints([
        {
          id: 'COM-001',
          subject: 'Water leakage in bathroom',
          category: 'Plumbing',
          status: 'Resolved',
          priority: 'High',
          dateSubmitted: '2026-03-20',
          lastUpdated: '2026-03-22',
        },
        {
          id: 'COM-002',
          subject: 'Light fixture not working',
          category: 'Electrical',
          status: 'In Progress',
          priority: 'Medium',
          dateSubmitted: '2026-03-18',
          lastUpdated: '2026-03-25',
        },
        {
          id: 'COM-003',
          subject: 'Fan making noise',
          category: 'Maintenance',
          status: 'Pending',
          priority: 'Low',
          dateSubmitted: '2026-03-15',
          lastUpdated: '2026-03-15',
        },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Resolved':
        return <CheckCircle size={18} className="text-emerald-500" />;
      case 'In Progress':
        return <Clock size={18} className="text-amber-500" />;
      default:
        return <AlertCircle size={18} className="text-slate-400" />;
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case 'Resolved':
        return 'success';
      case 'In Progress':
        return 'warning';
      default:
        return 'default'; // Uses slate color
    }
  };

  const getPriorityVariant = (priority) => {
    switch (priority) {
      case 'High':
        return 'danger';
      case 'Medium':
        return 'warning';
      default:
        return 'info';
    }
  };

  if (loading) {
     return (
       <PageContainer>
         <PageHeader title="Complaint Status" subtitle="Track the status of your submitted complaints" />
         <div className="space-y-4">
           <SkeletonLoader className="h-16 rounded-2xl" />
           <SkeletonLoader className="h-16 rounded-2xl" />
           <SkeletonLoader className="h-16 rounded-2xl" />
         </div>
       </PageContainer>
     );
  }

  return (
    <PageContainer className="animate-slideUp">
      <PageHeader
        title="Complaint Status"
        subtitle="Track the status of your submitted complaints"
        action={
          <Button variant="outline" onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 500) }}>
             <RefreshCw size={18} className="mr-2" /> Refresh
          </Button>
        }
      />

      <Card className="shadow-sm border-slate-200">
        <CardTitle className="p-6 border-b border-slate-100">Your Complaints</CardTitle>
        <CardContent className="p-0">
          <Table
            columns={[
              { key: 'id', label: 'ID', sortable: true },
              { key: 'subject', label: 'Subject', sortable: true },
              { key: 'category', label: 'Category', sortable: true },
              {
                key: 'status',
                label: 'Status',
                render: (status) => (
                  <div className="flex items-center gap-2">
                    {getStatusIcon(status)}
                    <Badge variant={getStatusVariant(status)}>
                      {status}
                    </Badge>
                  </div>
                ),
              },
              {
                key: 'priority',
                label: 'Priority',
                render: (priority) => (
                  <Badge variant={getPriorityVariant(priority)}>{priority}</Badge>
                ),
              },
              { key: 'dateSubmitted', label: 'Submitted', sortable: true },
              { key: 'lastUpdated', label: 'Last Updated', sortable: true },
            ]}
            data={complaints}
            emptyMessage="No complaints yet. Everything is looking good!"
          />
        </CardContent>
      </Card>

      {/* Status Legend */}
      <Card className="mt-6 shadow-sm border-slate-200 bg-slate-50 border-dashed">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm">
                <AlertCircle size={20} className="text-slate-400" />
              </div>
              <div>
                <p className="font-semibold text-slate-800 text-sm">Pending</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Complaint received</p>
              </div>
            </div>
            <div className="hidden md:block w-px h-10 bg-slate-200"></div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm">
                <Clock size={20} className="text-amber-500" />
              </div>
              <div>
                <p className="font-semibold text-slate-800 text-sm">In Progress</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Team is working on it</p>
              </div>
            </div>
            <div className="hidden md:block w-px h-10 bg-slate-200"></div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg shadow-sm">
                <CheckCircle size={20} className="text-emerald-500" />
              </div>
              <div>
                <p className="font-semibold text-slate-800 text-sm">Resolved</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Issue fixed</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </PageContainer>
  );
};

export default ComplaintStatus;
