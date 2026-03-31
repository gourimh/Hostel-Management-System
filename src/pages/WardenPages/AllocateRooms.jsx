import React, { useState, useEffect } from 'react';
import { PageHeader, PageContainer } from '../../components/Layout';
import Card, { CardTitle, CardContent } from '../../components/Card';
import { Input, Select } from '../../components/FormInputs';
import Button from '../../components/Button';
import Toast from '../../components/Toast';
import Table from '../../components/Table';
import { SkeletonLoader, Badge } from '../../components/Badge';

const AllocateRooms = () => {
  const [loading, setLoading] = useState(true);
  const [rooms, setRooms] = useState([]);
  const [formData, setFormData] = useState({
    studentId: '',
    roomId: '',
  });
  const [isAllocating, setIsAllocating] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setRooms([
        {
          id: 1,
          roomNumber: '305-A',
          block: 'A',
          capacity: 4,
          available: 2,
          status: 'Available',
        },
        {
          id: 2,
          roomNumber: '305-B',
          block: 'A',
          capacity: 4,
          available: 1,
          status: 'Available',
        },
        {
          id: 3,
          roomNumber: '306-A',
          block: 'A',
          capacity: 2,
          available: 0,
          status: 'Full',
        },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const handleAllocate = (e) => {
    e.preventDefault();
    setIsAllocating(true);
    setTimeout(() => {
      setToast({
        type: 'success',
        message: 'Room allocated successfully!',
      });
      setFormData({ studentId: '', roomId: '' });
      setIsAllocating(false);
    }, 800);
  };

  if (loading) {
    return (
      <PageContainer>
        <PageHeader
          title="Allocate Rooms"
          subtitle="Assign rooms to approved students"
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <SkeletonLoader className="h-[300px] rounded-2xl" />
          </div>
          <div className="lg:col-span-2 space-y-4">
            <SkeletonLoader className="h-16 rounded-2xl" />
            <SkeletonLoader className="h-16 rounded-2xl" />
            <SkeletonLoader className="h-16 rounded-2xl" />
          </div>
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
        title="Allocate Rooms"
        subtitle="Assign rooms to approved students"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Allocation Form */}
        <div className="lg:col-span-1">
          <Card className="shadow-sm border-slate-200 sticky top-24">
            <CardTitle className="p-6 border-b border-slate-100">New Allocation</CardTitle>
            <CardContent className="p-6">
              <form onSubmit={handleAllocate} className="space-y-5">
                <Input
                  label="Student ID"
                  type="text"
                  value={formData.studentId}
                  onChange={(e) =>
                    setFormData({ ...formData, studentId: e.target.value })
                  }
                  placeholder="e.g., 21CS001"
                  required
                />

                <Select
                  label="Room"
                  value={formData.roomId}
                  onChange={(e) => setFormData({ ...formData, roomId: e.target.value })}
                  options={rooms
                    .filter((r) => r.available > 0)
                    .map((r) => ({
                      value: r.id,
                      label: `${r.roomNumber} (${r.available} seat${r.available > 1 ? 's' : ''})`,
                    }))}
                  required
                />

                <div className="pt-2">
                  <Button
                    variant="primary"
                    type="submit"
                    className="w-full"
                    isLoading={isAllocating}
                  >
                    Allocate Room
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Room Inventory */}
        <div className="lg:col-span-2">
          <Card className="shadow-sm border-slate-200">
            <CardTitle className="p-6 border-b border-slate-100">Room Inventory</CardTitle>
            <CardContent className="p-0">
              <Table
                columns={[
                  { key: 'roomNumber', label: 'Room' },
                  { key: 'block', label: 'Block' },
                  { key: 'capacity', label: 'Capacity' },
                  { key: 'available', label: 'Available Seats' },
                  {
                    key: 'status',
                    label: 'Status',
                    render: (status) => (
                      <Badge
                        variant={status === 'Available' ? 'success' : 'danger'}
                      >
                        {status}
                      </Badge>
                    ),
                  },
                ]}
                data={rooms}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
};

export default AllocateRooms;
