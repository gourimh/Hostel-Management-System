import React, { useState } from 'react';
import { PageHeader, PageContainer } from '../../components/Layout';
import Card, { CardTitle, CardContent } from '../../components/Card';
import { Input, Select, Textarea } from '../../components/FormInputs';
import Button from '../../components/Button';
import Toast from '../../components/Toast';

const Maintenance = () => {
  const [formData, setFormData] = useState({
    room: '',
    category: '',
    priority: '',
    workerId: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setToast({
        type: 'success',
        message: 'Maintenance task assigned successfully!',
      });
      setFormData({
        room: '',
        category: '',
        priority: '',
        workerId: '',
        description: '',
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
        title="Assign Maintenance"
        subtitle="Create and assign maintenance tasks to workers"
      />

      <div className="max-w-2xl">
        <Card className="shadow-sm border-slate-200">
          <CardTitle className="p-6 border-b border-slate-100">New Maintenance Task</CardTitle>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Room Number"
                type="text"
                name="room"
                value={formData.room}
                onChange={handleChange}
                placeholder="e.g., 305-B"
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Select
                  label="Maintenance Category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  options={[
                    { value: 'plumbing', label: 'Plumbing' },
                    { value: 'electrical', label: 'Electrical' },
                    { value: 'carpentry', label: 'Carpentry' },
                    { value: 'painting', label: 'Painting' },
                    { value: 'cleaning', label: 'Cleaning' },
                    { value: 'other', label: 'Other' },
                  ]}
                  required
                />

                <Select
                  label="Priority Level"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  options={[
                    { value: 'low', label: 'Low - Can wait' },
                    { value: 'medium', label: 'Medium - Soon' },
                    { value: 'high', label: 'High - ASAP' },
                  ]}
                  required
                />
              </div>

              <Select
                label="Assign to Worker"
                name="workerId"
                value={formData.workerId}
                onChange={handleChange}
                options={[
                  { value: 'w001', label: 'Kumar (Plumber)' },
                  { value: 'w002', label: 'Singh (Electrician)' },
                  { value: 'w003', label: 'Patel (Carpenter)' },
                ]}
                required
              />

              <Textarea
                label="Task Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Detailed description of the maintenance work..."
                rows="4"
                required
              />

              <div className="pt-2 flex justify-end">
                <Button
                  variant="primary"
                  type="submit"
                  size="lg"
                  isLoading={loading}
                >
                  Assign Task
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
};

export default Maintenance;
