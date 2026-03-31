import React, { useState } from 'react';
import { PageHeader, PageContainer } from '../../components/Layout';
import Card, { CardTitle, CardContent } from '../../components/Card';
import { Input, Textarea, Select } from '../../components/FormInputs';
import Button from '../../components/Button';
import Toast from '../../components/Toast';
import { HelpCircle, Clock, AlertTriangle } from 'lucide-react';

const FileComplaint = () => {
  const [formData, setFormData] = useState({
    category: '',
    subject: '',
    description: '',
    severity: '',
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
        message: 'Complaint submitted successfully! ID: #COM-2026-001',
      });
      setFormData({
        category: '',
        subject: '',
        description: '',
        severity: '',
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
        title="File a Complaint"
        subtitle="Report any issues with your room or hostel facilities"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="shadow-sm border-slate-200">
            <CardTitle className="p-6 border-b border-slate-100">Submit Your Complaint</CardTitle>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Select
                    label="Complaint Category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    options={[
                      { value: '', label: 'Select category...' },
                      { value: 'maintenance', label: 'Maintenance Issue' },
                      { value: 'plumbing', label: 'Plumbing Problem' },
                      { value: 'electrical', label: 'Electrical Issue' },
                      { value: 'cleanliness', label: 'Cleanliness Issue' },
                      { value: 'noise', label: 'Noise Complaint' },
                      { value: 'other', label: 'Other' },
                    ]}
                    required
                  />

                  <Select
                    label="Severity Level"
                    name="severity"
                    value={formData.severity}
                    onChange={handleChange}
                    options={[
                      { value: '', label: 'Select severity...' },
                      { value: 'low', label: 'Low - Can wait' },
                      { value: 'medium', label: 'Medium - Normal' },
                      { value: 'high', label: 'High - Urgent' },
                      { value: 'critical', label: 'Critical - Emergency' },
                    ]}
                    required
                  />
                </div>

                <Input
                  label="Subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Brief title of your complaint"
                  required
                />

                <Textarea
                  label="Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Please provide detailed information about the issue. Location, when it started, etc."
                  rows="5"
                  required
                />

                <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-xl flex items-start gap-4">
                  <div className="mt-0.5">
                     <AlertTriangle className="text-blue-500" size={20} />
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <strong>Note:</strong> Our maintenance team will review your complaint
                    and contact you within 24-48 hours. You can track the status from the{' '}
                    <span className="font-semibold">Complaint Status</span> page.
                  </p>
                </div>

                <div className="flex gap-4 pt-2">
                  <Button
                    variant="primary"
                    type="submit"
                    isLoading={loading}
                    className="flex-1"
                    size="lg"
                  >
                    Submit Complaint
                  </Button>
                  <Button
                    variant="outline"
                    type="button"
                    className="flex-none px-6"
                    size="lg"
                    onClick={() => setFormData({ category: '', subject: '', description: '', severity: '' })}
                  >
                    Clear
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="lg:col-span-1">
          <Card className="shadow-sm border-slate-200 sticky top-24">
            <CardTitle className="p-6 border-b border-slate-100 flex items-center gap-2">
              <HelpCircle size={20} className="text-primary" />
              Frequently Asked Questions
            </CardTitle>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-800 text-sm uppercase tracking-wider">
                  Typical Response Time
                </h4>
                <div className="flex items-center gap-3 text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <Clock size={16} className="text-primary" />
                  <span className="text-sm font-medium">Within 24-48 hours</span>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-800 mb-2">
                  How can I track my complaint?
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  You can track your complaint status in real-time from the "Complaint Status" section in your sidebar.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-slate-800 mb-2">
                  What if it's an emergency?
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed border-l-2 border-rose-400 pl-3">
                  For emergencies like pipe bursts or electrical fires, please call the hostel office immediately at <strong className="text-slate-800">+1-800-XXX-XXXX</strong>.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
};

export default FileComplaint;
