import React, { useState, useEffect } from 'react';
import { PageHeader, PageContainer } from '../../components/Layout';
import Card, { CardTitle, CardContent } from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Toast from '../../components/Toast';
import { SkeletonLoader, Badge } from '../../components/Badge';
import { Trash2, Edit } from 'lucide-react';

const ManageStudents = () => {
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setStudents([
        {
          id: 1,
          name: 'Rajesh Kumar',
          email: 'rajesh@college.edu',
          rollNumber: '21CS001',
          department: 'CSE',
          year: '2',
          status: 'Active',
        },
        {
          id: 2,
          name: 'Priya Singh',
          email: 'priya@college.edu',
          rollNumber: '21EC002',
          department: 'ECE',
          year: '1',
          status: 'Active',
        },
        {
          id: 3,
          name: 'Amit Patel',
          email: 'amit@college.edu',
          rollNumber: '21ME003',
          department: 'ME',
          year: '3',
          status: 'Inactive',
        },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const handleDelete = (studentId) => {
    setStudents(students.filter((s) => s.id !== studentId));
    setToast({ type: 'success', message: 'Student deleted successfully' });
  };

  if (loading) {
    return (
      <PageContainer>
        <PageHeader title="Manage Students" subtitle="View and manage all students" />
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
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <PageHeader title="Manage Students" subtitle="View and manage all students" />

      <Card className="shadow-sm border-slate-200">
        <CardTitle className="p-6 border-b border-slate-100">Student List</CardTitle>
        <CardContent className="p-0">
          <Table
            columns={[
              { key: 'name', label: 'Name', sortable: true },
              { key: 'email', label: 'Email' },
              { key: 'rollNumber', label: 'Roll Number' },
              { key: 'department', label: 'Department' },
              { key: 'year', label: 'Year' },
              {
                key: 'status',
                label: 'Status',
                render: (status) => (
                  <Badge variant={status === 'Active' ? 'success' : 'danger'}>
                    {status}
                  </Badge>
                ),
              },
              {
                key: 'id',
                label: 'Actions',
                render: (_, row) => (
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Edit size={16} />
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(row.id)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                ),
              },
            ]}
            data={students}
            emptyMessage="No students found."
          />
        </CardContent>
      </Card>
    </PageContainer>
  );
};

export default ManageStudents;
