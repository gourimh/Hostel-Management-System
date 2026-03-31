import React, { useState, useEffect } from 'react';
import { PageHeader, PageContainer } from '../../components/Layout';
import Card, { CardTitle, CardContent } from '../../components/Card';
import Table from '../../components/Table';
import { Input, Select } from '../../components/FormInputs';
import Button from '../../components/Button';
import Toast from '../../components/Toast';
import { SkeletonLoader, Badge } from '../../components/Badge';
import { Plus, Trash2, Edit } from 'lucide-react';

const ManageRooms = () => {
  const [loading, setLoading] = useState(true);
  const [rooms, setRooms] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    roomNumber: '',
    block: '',
    capacity: '',
    status: 'Available',
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setRooms([
        {
          id: 1,
          roomNumber: '305-A',
          block: 'A',
          capacity: 4,
          occupancy: 3,
          status: 'Occupied',
        },
        {
          id: 2,
          roomNumber: '305-B',
          block: 'A',
          capacity: 4,
          occupancy: 4,
          status: 'Full',
        },
        {
          id: 3,
          roomNumber: '306-A',
          block: 'A',
          capacity: 2,
          occupancy: 0,
          status: 'Available',
        },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const handleAddRoom = (e) => {
    e.preventDefault();
    const newRoom = {
      id: rooms.length + 1,
      ...formData,
      occupancy: 0,
    };
    setRooms([...rooms, newRoom]);
    setFormData({ roomNumber: '', block: '', capacity: '', status: 'Available' });
    setShowForm(false);
    setToast({ type: 'success', message: 'Room added successfully' });
  };

  const handleDeleteRoom = (roomId) => {
    setRooms(rooms.filter((r) => r.id !== roomId));
    setToast({ type: 'success', message: 'Room deleted successfully' });
  };

  if (loading) {
    return (
      <PageContainer>
        <PageHeader
          title="Manage Rooms"
          subtitle="Add, edit, and manage hostel rooms"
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
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <PageHeader
        title="Manage Rooms"
        subtitle="Add, edit, and manage hostel rooms"
        action={
          <Button
            variant="primary"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus size={20} className="mr-2" />
            Add Room
          </Button>
        }
      />

      {/* Add Room Form */}
      {showForm && (
        <Card className="mb-6 shadow-sm border-slate-200 animate-slideUp">
          <CardTitle className="p-6 border-b border-slate-100">Add New Room</CardTitle>
          <CardContent className="p-6">
            <form onSubmit={handleAddRoom} className="grid grid-cols-1 md:grid-cols-4 gap-5">
              <Input
                label="Room Number"
                type="text"
                value={formData.roomNumber}
                onChange={(e) =>
                  setFormData({ ...formData, roomNumber: e.target.value })
                }
                placeholder="e.g., 305-A"
                required
              />
              <Select
                label="Block"
                value={formData.block}
                onChange={(e) => setFormData({ ...formData, block: e.target.value })}
                options={[
                  { value: 'A', label: 'Block A' },
                  { value: 'B', label: 'Block B' },
                  { value: 'C', label: 'Block C' },
                ]}
                required
              />
              <Input
                label="Capacity"
                type="number"
                value={formData.capacity}
                onChange={(e) =>
                  setFormData({ ...formData, capacity: e.target.value })
                }
                placeholder="4"
                required
              />
              <div className="flex items-end gap-3 pb-1">
                <Button variant="primary" type="submit" className="flex-1">
                  Add Room
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-none px-4"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Rooms Table */}
      <Card className="shadow-sm border-slate-200">
        <CardTitle className="p-6 border-b border-slate-100">Room List</CardTitle>
        <CardContent className="p-0">
          <Table
            columns={[
              { key: 'roomNumber', label: 'Room', sortable: true },
              { key: 'block', label: 'Block' },
              { key: 'capacity', label: 'Capacity' },
              { key: 'occupancy', label: 'Current Occupancy' },
              {
                key: 'status',
                label: 'Status',
                render: (status) => (
                  <Badge
                    variant={
                      status === 'Available'
                        ? 'success'
                        : status === 'Full'
                        ? 'danger'
                        : 'warning'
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
                    <Button variant="outline" size="sm">
                      <Edit size={16} />
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDeleteRoom(row.id)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                ),
              },
            ]}
            data={rooms}
            emptyMessage="No rooms found."
          />
        </CardContent>
      </Card>
    </PageContainer>
  );
};

export default ManageRooms;
