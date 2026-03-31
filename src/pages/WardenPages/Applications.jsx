import React, { useState, useEffect } from 'react';
import { PageHeader, PageContainer } from '../../components/Layout';
import Card, { CardTitle, CardContent } from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import Toast from '../../components/Toast';
import { Badge, SkeletonLoader } from '../../components/Badge';
import { Textarea } from '../../components/FormInputs';

const Applications = () => {
  const [loading, setLoading] = useState(true);
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setApplications([
        {
          id: 1,
          studentName: 'Rajesh Kumar',
          rollNumber: '21CS001',
          email: 'rajesh@college.edu',
          department: 'CSE',
          year: '2nd',
          appliedDate: '2026-03-24',
          status: 'Pending',
          documents: 'Verified',
        },
        {
          id: 2,
          studentName: 'Priya Singh',
          rollNumber: '21EC002',
          email: 'priya@college.edu',
          department: 'ECE',
          year: '1st',
          appliedDate: '2026-03-23',
          status: 'Pending',
          documents: 'Pending Review',
        },
        {
          id: 3,
          studentName: 'Amit Patel',
          rollNumber: '21ME003',
          email: 'amit@college.edu',
          department: 'ME',
          year: '3rd',
          appliedDate: '2026-03-22',
          status: 'Approved',
          documents: 'Verified',
        },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const handleApprove = (application) => {
    setToast({
      type: 'success',
      message: `Application approved for ${application.studentName}`,
    });
    setApplications(
      applications.map((app) =>
        app.id === application.id ? { ...app, status: 'Approved' } : app
      )
    );
  };

  const handleReject = () => {
    if (selectedApp && rejectReason.trim()) {
      setToast({
        type: 'success',
        message: `Application rejected for ${selectedApp.studentName}`,
      });
      setApplications(
        applications.map((app) =>
          app.id === selectedApp.id ? { ...app, status: 'Rejected' } : app
        )
      );
      setShowRejectModal(false);
      setRejectReason('');
      setSelectedApp(null);
    }
  };

  if (loading) {
    return (
      <PageContainer>
        <PageHeader
          title="Hostel Applications"
          subtitle="Review and manage student applications"
        />
        <div className="space-y-4">
          <SkeletonLoader className="h-40 rounded-2xl" />
          <SkeletonLoader className="h-16 rounded-2xl" />
          <SkeletonLoader className="h-16 rounded-2xl" />
          <SkeletonLoader className="h-16 rounded-2xl" />
        </div>
      </PageContainer>
    );
  }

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
        title="Hostel Applications"
        subtitle="Review and manage student applications"
      />

      <Card className="shadow-sm border-slate-200">
        <CardTitle className="p-6 border-b border-slate-100">
          Pending & Recent Applications
        </CardTitle>
        <CardContent className="p-0">
          <Table
            columns={[
              { key: 'studentName', label: 'Name', sortable: true },
              { key: 'rollNumber', label: 'Roll Number', sortable: true },
              { key: 'department', label: 'Department' },
              { key: 'year', label: 'Year' },
              {
                key: 'status',
                label: 'Status',
                render: (status) => (
                  <Badge
                    variant={
                      status === 'Pending'
                        ? 'warning'
                        : status === 'Approved'
                        ? 'success'
                        : 'danger'
                    }
                  >
                    {status}
                  </Badge>
                ),
              },
              {
                key: 'id',
                label: 'Actions',
                render: (_, row) => (
                  <div className="flex gap-2">
                    {row.status === 'Pending' && (
                      <>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleApprove(row)}
                        >
                          Approve
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => {
                            setSelectedApp(row);
                            setShowRejectModal(true);
                          }}
                        >
                          Reject
                        </Button>
                      </>
                    )}
                  </div>
                ),
              },
            ]}
            data={applications}
            emptyMessage="No applications to review"
          />
        </CardContent>
      </Card>

      {/* Reject Modal */}
      <Modal
        isOpen={showRejectModal}
        title="Reject Application"
        onClose={() => {
          setShowRejectModal(false);
          setRejectReason('');
          setSelectedApp(null);
        }}
      >
        <div className="space-y-4 mb-6">
          <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">
            <strong className="text-slate-900">Student:</strong> {selectedApp?.studentName} <br />
            <strong className="text-slate-900">Roll No:</strong> {selectedApp?.rollNumber}
          </p>
          <Textarea
            label="Reason for Rejection"
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="Provide a clear reason for the rejection..."
            rows="4"
          />
        </div>
        
        <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
          <Button
            variant="outline"
            onClick={() => {
              setShowRejectModal(false);
              setRejectReason('');
            }}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleReject}
            disabled={!rejectReason.trim()}
          >
            Confirm Rejection
          </Button>
        </div>
      </Modal>
    </PageContainer>
  );
};

export default Applications;
