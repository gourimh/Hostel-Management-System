import React, { useState, useEffect } from 'react';
import { PageHeader, PageContainer } from '../../components/Layout';
import Card, { CardTitle, CardContent } from '../../components/Card';
import { Input, Select } from '../../components/FormInputs';
import Button from '../../components/Button';
import Toast from '../../components/Toast';
import { SkeletonLoader, Badge } from '../../components/Badge';
import { DollarSign, Download, CreditCard, CheckCircle2 } from 'lucide-react';

const Payments = () => {
  const [loading, setLoading] = useState(true);
  const [paymentData, setPaymentData] = useState(null);
  const [formData, setFormData] = useState({
    amount: '',
    paymentMethod: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setPaymentData({
        totalDue: 5000,
        lastPayment: 5000,
        lastPaymentDate: '2026-03-01',
        nextDueDate: '2026-04-01',
        paymentHistory: [
          { id: 1, amount: 5000, date: '2026-03-01', status: 'Success', month: 'March' },
          { id: 2, amount: 5000, date: '2026-02-01', status: 'Success', month: 'February' },
          { id: 3, amount: 5000, date: '2026-01-01', status: 'Success', month: 'January' },
        ],
      });
      setLoading(false);
    }, 800);
  }, []);

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setToast({ type: 'success', message: 'Payment processed successfully!' });
      setFormData({ amount: '', paymentMethod: '' });
      setIsProcessing(false);
    }, 1500);
  };

  if (loading && !paymentData) {
    return (
      <PageContainer>
        <PageHeader
          title="Payments"
          subtitle="Manage your hostel fee payments"
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <SkeletonLoader className="h-32 rounded-2xl" />
          <SkeletonLoader className="h-32 rounded-2xl" />
          <SkeletonLoader className="h-32 rounded-2xl" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
             <SkeletonLoader className="h-80 rounded-2xl" />
          </div>
          <div className="lg:col-span-2">
             <SkeletonLoader className="h-80 rounded-2xl" />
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
        title="Payments"
        subtitle="Manage your hostel fee payments"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Payment Stats */}
        <Card className="shadow-sm border-slate-200 bg-white">
          <div className="flex justify-between items-start p-6">
            <div>
              <p className="text-slate-500 font-medium text-sm mb-2">Total Due</p>
              <h3 className="text-4xl font-bold text-slate-800 tracking-tight">₹{paymentData?.totalDue}</h3>
              <p className="text-slate-500 text-sm mt-3 font-medium bg-slate-50 px-3 py-1 rounded-full inline-block border border-slate-100">
                Due on {paymentData?.nextDueDate}
              </p>
            </div>
            <div className="p-4 bg-rose-50 rounded-2xl shadow-sm border border-rose-100">
              <DollarSign size={28} className="text-rose-600" />
            </div>
          </div>
        </Card>

        <Card className="shadow-sm border-slate-200 bg-white">
          <div className="flex justify-between items-start p-6">
            <div>
              <p className="text-slate-500 font-medium text-sm mb-2">Last Payment</p>
              <h3 className="text-4xl font-bold text-slate-800 tracking-tight">₹{paymentData?.lastPayment}</h3>
              <p className="text-slate-500 text-sm mt-3 font-medium bg-slate-50 px-3 py-1 rounded-full inline-block border border-slate-100">
                Paid on {paymentData?.lastPaymentDate}
              </p>
            </div>
            <div className="p-4 bg-emerald-50 rounded-2xl shadow-sm border border-emerald-100">
               <CreditCard size={28} className="text-emerald-600" />
            </div>
          </div>
        </Card>

        <Card className="shadow-sm border-slate-200 bg-white">
          <div className="flex justify-between items-start p-6">
            <div>
              <p className="text-slate-500 font-medium text-sm mb-2">Account Status</p>
              <h3 className="text-3xl font-bold text-slate-800 tracking-tight mt-1">Active</h3>
              <p className="text-slate-500 text-sm mt-3 font-medium bg-slate-50 px-3 py-1 rounded-full inline-block border border-slate-100">
                No pending issues
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-2xl shadow-sm border border-blue-100">
              <CheckCircle2 size={28} className="text-blue-600" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Payment Form */}
        <div className="lg:col-span-1">
          <Card className="shadow-sm border-slate-200 sticky top-24">
            <CardTitle className="p-6 border-b border-slate-100">Make a Payment</CardTitle>
            <CardContent className="p-6">
              <form onSubmit={handlePaymentSubmit} className="space-y-5">
                <Input
                  label="Amount (₹)"
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="e.g. 5000"
                  step="100"
                  required
                />

                <Select
                  label="Payment Method"
                  value={formData.paymentMethod}
                  onChange={(e) =>
                    setFormData({ ...formData, paymentMethod: e.target.value })
                  }
                  options={[
                    { value: '', label: 'Select a method' },
                    { value: 'credit_card', label: 'Credit Card' },
                    { value: 'debit_card', label: 'Debit Card' },
                    { value: 'netbanking', label: 'Net Banking' },
                    { value: 'upi', label: 'UPI' },
                  ]}
                  required
                />

                <div className="pt-2">
                  <Button
                    variant="primary"
                    type="submit"
                    className="w-full"
                    size="lg"
                    isLoading={isProcessing}
                  >
                    Pay Now
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Payment History */}
        <div className="lg:col-span-2">
          <Card className="shadow-sm border-slate-200">
            <CardTitle className="p-6 border-b border-slate-100">Payment History</CardTitle>
            <CardContent className="p-6">
              <div className="space-y-4">
                {paymentData?.paymentHistory.map((payment) => (
                  <div
                    key={payment.id}
                    className="flex justify-between items-center p-5 bg-white border border-slate-100 rounded-xl hover:shadow-md hover:border-slate-200 transition-all group"
                  >
                    <div className="flex-1">
                      <p className="font-bold text-slate-800 text-lg">{payment.month} 2026</p>
                      <p className="text-sm font-medium text-slate-500 mt-1">{payment.date}</p>
                    </div>
                    <div className="text-right mr-6">
                      <p className="font-bold text-slate-800 text-lg mb-1">₹{payment.amount}</p>
                      <Badge variant="success" className="text-xs">
                        {payment.status}
                      </Badge>
                    </div>
                    <button className="p-3 bg-slate-50 hover:bg-primary/10 rounded-xl transition-colors group-hover:text-primary border border-slate-100">
                      <Download size={20} className="text-slate-400 group-hover:text-primary transition-colors" />
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
};

export default Payments;
