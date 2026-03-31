import React, { useState, useEffect } from 'react';
import { PageHeader, PageContainer } from '../../components/Layout';
import Card, { CardTitle, CardContent } from '../../components/Card';
import Table from '../../components/Table';
import { Badge, SkeletonLoader } from '../../components/Badge';

const ManagePayments = () => {
  const [loading, setLoading] = useState(true);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setPayments([
        {
          id: 1,
          studentName: 'Rajesh Kumar',
          room: '305-A',
          amount: 5000,
          dueDate: '2026-04-01',
          status: 'Pending',
          paymentDate: '-',
        },
        {
          id: 2,
          studentName: 'Priya Singh',
          room: '305-B',
          amount: 5000,
          dueDate: '2026-04-01',
          status: 'Paid',
          paymentDate: '2026-03-28',
        },
        {
          id: 3,
          studentName: 'Amit Patel',
          room: '306-A',
          amount: 5000,
          dueDate: '2026-04-01',
          status: 'Overdue',
          paymentDate: '-',
        },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return (
      <PageContainer>
        <PageHeader
          title="Payment Management"
          subtitle="View and track all payments"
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
        title="Payment Management"
        subtitle="View and track all payments"
      />

      <Card className="shadow-sm border-slate-200">
        <CardTitle className="p-6 border-b border-slate-100">Payment Records</CardTitle>
        <CardContent className="p-0">
          <Table
            columns={[
              { key: 'studentName', label: 'Student Name', sortable: true },
              { key: 'room', label: 'Room' },
              { key: 'amount', label: 'Amount', sortable: true },
              { key: 'dueDate', label: 'Due Date' },
              {
                key: 'status',
                label: 'Status',
                render: (status) => (
                  <Badge
                    variant={
                      status === 'Paid'
                        ? 'success'
                        : status === 'Pending'
                        ? 'warning'
                        : 'danger'
                    }
                  >
                    {status}
                  </Badge>
                ),
              },
              { key: 'paymentDate', label: 'Payment Date' },
            ]}
            data={payments}
            emptyMessage="No payment records found."
          />
        </CardContent>
      </Card>
    </PageContainer>
  );
};

export default ManagePayments;
