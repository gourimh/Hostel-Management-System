import React, { useState } from 'react';
import { PageHeader, PageContainer } from '../../components/Layout';
import Card, { CardTitle, CardContent } from '../../components/Card';
import { Input, Textarea } from '../../components/FormInputs';
import Button from '../../components/Button';
import Toast from '../../components/Toast';
import Modal from '../../components/Modal';
import { AlertCircle, FileText, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';

const VacateHostel = () => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    reason: '',
    moveOutDate: '',
    forwardingAddress: '',
    contact: '',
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
        message: 'Vacate request submitted. We will contact you shortly.',
      });
      setFormData({
        reason: '',
        moveOutDate: '',
        forwardingAddress: '',
        contact: '',
      });
      setLoading(false);
      setShowModal(false);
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
        title="Vacate Hostel"
        subtitle="Submit a request to vacate your hostel room and initiate checkout"
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Guidelines & Info Panel (1/3 width on extra large screens) */}
        <div className="xl:col-span-1 space-y-6">
          <div className="bg-amber-50 border border-amber-200 p-5 rounded-xl shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle className="text-amber-600" size={24} />
              <h3 className="font-bold text-amber-900">Important Notice</h3>
            </div>
            <p className="text-sm text-amber-800 leading-relaxed">
              You must provide at least <strong>30 days notice</strong> for your move-out date. 
              Late notices may result in additional administrative charges and partial deposit forfeiture.
            </p>
          </div>

          <Card className="shadow-sm border-slate-200">
            <CardTitle className="p-5 border-b border-slate-100 flex items-center gap-2">
              <ShieldCheck size={20} className="text-primary" />
              Pre-Vacate Checklist
            </CardTitle>
            <CardContent className="p-5">
              <ul className="space-y-4">
                {[
                  'Clear all pending fee payments',
                  'Return all hostel property (keys, remotes)',
                  'Resolve any ongoing complaints',
                  'Coordinate final physical inspection',
                  'Collect NOC from Warden'
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <CheckCircle2 size={18} className="text-emerald-500 mt-0.5 flex-none" />
                    <span className="text-slate-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-slate-200 bg-slate-50 border-dashed">
            <CardContent className="p-5">
              <h4 className="font-semibold text-slate-800 mb-2 mt-2">Security Deposit Refund:</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Your deposit balance will be processed within <strong>7-10 business days</strong> after 
                final inspection approval and NOC generation. The funds will be credited to your original payment method.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Vacate Form (2/3 width) */}
        <div className="xl:col-span-2">
          <Card className="shadow-sm border-slate-200">
            <CardTitle className="p-6 border-b border-slate-100 flex items-center gap-2">
              <FileText size={20} className="text-primary" />
              Vacate Request Form
            </CardTitle>
            <CardContent className="p-6 md:p-8">
              <form onSubmit={(e) => { e.preventDefault(); setShowModal(true); }} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Intended Move-Out Date"
                    type="date"
                    name="moveOutDate"
                    value={formData.moveOutDate}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    label="Contact Number (Active)"
                    type="tel"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>

                <Textarea
                  label="Reason for Vacating"
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  placeholder="Tell us why you're leaving... (e.g. End of term, Internship, etc.)"
                  rows="3"
                  required
                />

                <Textarea
                  label="Forwarding Address"
                  name="forwardingAddress"
                  value={formData.forwardingAddress}
                  onChange={handleChange}
                  placeholder="Where should we send any physical correspondence or refund cheques?"
                  rows="3"
                  required
                />

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <Button
                    variant="primary"
                    type="submit"
                    size="lg"
                    disabled={!formData.moveOutDate || !formData.reason || !formData.contact || !formData.forwardingAddress}
                    className="w-full md:w-auto md:px-12"
                  >
                    Review Request
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Confirm Vacate Request"
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowModal(false)}>
              Back to Editing
            </Button>
            <Button
              variant="danger"
              onClick={handleSubmit}
              isLoading={loading}
            >
              Submit Final Request
            </Button>
          </>
        }
      >
        <div className="space-y-6">
          <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 flex gap-3">
             <AlertCircle size={24} className="text-amber-600 flex-none mt-0.5" />
             <p className="text-sm text-amber-900 leading-relaxed">
               By proceeding, you agree that you have read all the guidelines and commit to clearing all outstanding dues before the move-out date.
             </p>
          </div>
          
          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-3">
            <div className="flex justify-between border-b border-slate-200 pb-3">
              <span className="text-sm font-medium text-slate-500">Scheduled Date:</span>
              <span className="text-sm font-bold text-slate-800">{formData.moveOutDate}</span>
            </div>
            <div className="pt-1">
              <span className="text-sm font-medium text-slate-500 block mb-1">Reason provided:</span>
              <span className="text-sm text-slate-700 bg-white p-2 rounded-lg border border-slate-100 block">{formData.reason || "N/A"}</span>
            </div>
          </div>
        </div>
      </Modal>
    </PageContainer>
  );
};

export default VacateHostel;
