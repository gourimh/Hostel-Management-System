import React, { useState } from 'react';
import { PageHeader, PageContainer } from '../../components/Layout';
import Card, { CardTitle, CardContent } from '../../components/Card';
import { Input, Select, Textarea } from '../../components/FormInputs';
import Button from '../../components/Button';
import Toast from '../../components/Toast';

const ApplyForHostel = () => {
  const [formData, setFormData] = useState({
    rollNumber: '',
    department: '',
    year: '',
    parentName: '',
    parentPhone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    roomPreference: '',
    specialRequirements: '',
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setToast({
        type: 'success',
        message: 'Application submitted successfully!',
      });
      // Reset form
      setFormData({
        rollNumber: '',
        department: '',
        year: '',
        parentName: '',
        parentPhone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        roomPreference: '',
        specialRequirements: '',
      });
      setLoading(false);
    }, 1500);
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
        title="Apply for Hostel"
        subtitle="Complete the form below to apply for hostel accommodation"
      />

      <div className="max-w-4xl">
        <Card className="shadow-sm border-slate-200">
          <CardTitle className="p-6 border-b border-slate-100">Application Form</CardTitle>
          <CardContent className="p-6 p-8 lg:p-10">
            <form onSubmit={handleSubmit} className="space-y-10">
              
              {/* Student Information */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-200 pb-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">1</div>
                  <h3 className="text-xl font-bold text-slate-800">Student Information</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Roll Number"
                    type="text"
                    name="rollNumber"
                    value={formData.rollNumber}
                    onChange={handleChange}
                    placeholder="e.g., 21CS001"
                    required
                  />
                  <Select
                    label="Department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    options={[
                      { value: '', label: 'Select Department...' },
                      { value: 'cse', label: 'Computer Science' },
                      { value: 'ece', label: 'Electronics' },
                      { value: 'me', label: 'Mechanical' },
                      { value: 'ce', label: 'Civil' },
                    ]}
                    required
                  />
                  <Select
                    label="Year"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    options={[
                      { value: '', label: 'Select Year...' },
                      { value: '1', label: 'First Year' },
                      { value: '2', label: 'Second Year' },
                      { value: '3', label: 'Third Year' },
                      { value: '4', label: 'Fourth Year' },
                    ]}
                    required
                  />
                </div>
              </div>

              {/* Parent Information */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-200 pb-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">2</div>
                  <h3 className="text-xl font-bold text-slate-800">Parent/Guardian Details</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Parent/Guardian Name"
                    type="text"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleChange}
                    placeholder="Full name"
                    required
                  />
                  <Input
                    label="Contact Number"
                    type="tel"
                    name="parentPhone"
                    value={formData.parentPhone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>
              </div>

              {/* Address Information */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-200 pb-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">3</div>
                  <h3 className="text-xl font-bold text-slate-800">Permanent Address</h3>
                </div>
                
                <div className="space-y-6">
                  <Textarea
                    label="Full Address (Street, Building, etc.)"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your complete permanent address"
                    rows="3"
                    required
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <Input
                      label="City"
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="City"
                      required
                    />
                    <Input
                      label="State"
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      placeholder="State"
                      required
                    />
                    <Input
                      label="Zip/PIN Code"
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      placeholder="e.g. 110001"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Preferences */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-200 pb-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">4</div>
                  <h3 className="text-xl font-bold text-slate-800">Accommodation Preferences</h3>
                </div>
                
                <div className="space-y-6">
                  <Select
                    label="Room Preference"
                    name="roomPreference"
                    value={formData.roomPreference}
                    onChange={handleChange}
                    options={[
                      { value: '', label: 'Select choice...' },
                      { value: 'single', label: 'Single Room (Subject to availability)' },
                      { value: 'double', label: 'Double Sharing' },
                      { value: 'triple', label: 'Triple Sharing' },
                      { value: 'quad', label: 'Quad Sharing' },
                    ]}
                    required
                  />
                  <Textarea
                    label="Special Requirements or Medical Conditions (Optional)"
                    name="specialRequirements"
                    value={formData.specialRequirements}
                    onChange={handleChange}
                    placeholder="Any special needs we should be aware of..."
                    rows="3"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-slate-200">
                <Button variant="outline" type="button" size="lg" className="w-1/3">
                  Save Draft
                </Button>
                <Button
                  variant="primary"
                  type="submit"
                  isLoading={loading}
                  className="w-2/3"
                  size="lg"
                >
                  Submit Application
                </Button>
              </div>

            </form>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
};

export default ApplyForHostel;
