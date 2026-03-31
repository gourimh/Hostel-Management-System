import React, { useState, useEffect } from 'react';
import { PageHeader, PageContainer } from '../../components/Layout';
import Card, { CardTitle, CardContent } from '../../components/Card';
import Table from '../../components/Table';
import { Badge, SkeletonLoader } from '../../components/Badge';

const Complaints = () => {
  const [loading, setLoading] = useState(true);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setComplaints([
        {
          id: 1,
          studentName: 'Rajesh Kumar',
          room: '305-B',
          category: 'Plumbing',
          issue: 'Water leakage in bathroom',
          status: 'Resolved',
          priority: 'High',
          reported: '2026-03-20',
        },
        {
          id: 2,
          studentName: 'Priya Singh',
          room: '306-A',
          category: 'Electrical',
          issue: 'Light fixture not working',
          status: 'In Progress',
          priority: 'Medium',
          reported: '2026-03-18',
        },
        {
          id: 3,
          studentName: 'Amit Patel',
          room: '307-B',
          category: 'Maintenance',
          issue: 'Fan making noise',
          status: 'Pending',
          priority: 'Low',
          reported: '2026-03-15',
        },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return (
      <PageContainer>
        <PageHeader
          title="Complaints Management"
          subtitle="Track and manage all student complaints"
        />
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
        title="Complaints Management"
        subtitle="Track and manage all student complaints"
      />

      <Card className="shadow-sm border-slate-200">
        <CardTitle className="p-6 border-b border-slate-100">All Complaints</CardTitle>
        <CardContent className="p-0">
          <Table
            columns={[
              { key: 'studentName', label: 'Student', sortable: true },
              { key: 'room', label: 'Room' },
              { key: 'category', label: 'Category' },
              { key: 'issue', label: 'Issue' },
              {
                key: 'status',
                label: 'Status',
                render: (status) => {
                  let variant = 'info';
                  if (status === 'Resolved') variant = 'success';
                  else if (status === 'In Progress') variant = 'warning';
                  return <Badge variant={variant}>{status}</Badge>;
                },
              },
              {
                key: 'priority',
                label: 'Priority',
                render: (priority) => {
                  let variant = 'info';
                  if (priority === 'High') variant = 'danger';
                  else if (priority === 'Medium') variant = 'warning';
                  return <Badge variant={variant}>{priority}</Badge>;
                },
              },
              { key: 'reported', label: 'Reported' },
            ]}
            data={complaints}
            emptyMessage="No complaints registered."
          />
        </CardContent>
      </Card>
    </PageContainer>
  );
};

export default Complaints;
