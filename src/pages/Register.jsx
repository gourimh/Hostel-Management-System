import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone, Sparkles } from 'lucide-react';
import Toast from '../components/Toast';
import { authAPI } from '../services/api';
import { Input, Select } from '../components/FormInputs';
import Button from '../components/Button';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: 'student',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setToast({ type: 'error', message: 'Passwords do not match' });
      return;
    }

    setLoading(true);

    try {
      await authAPI.register(formData);
      setToast({ type: 'success', message: 'Registration successful! 🎉 Redirecting...' });

      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (error) {
      setToast({
        type: 'error',
        message: error.response?.data?.message || 'Registration failed',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 py-12 relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-400/40 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-fuchsia-400/40 rounded-full blur-3xl animate-pulse"></div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="w-full max-w-[500px] animate-slideUp relative z-10">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
            <div className="relative z-10 flex flex-col items-center">
              <Sparkles size={28} className="text-yellow-400 mb-2" fill="currentColor" />
              <h1 className="text-3xl font-bold mb-1 tracking-tight">Join HostelHub</h1>
              <p className="text-blue-100 text-sm font-medium">Create your account & manage your stay</p>
            </div>
          </div>

          {/* Form */}
          <div className="p-8 sm:p-10">
            <form onSubmit={handleSubmit} className="space-y-1">
              {/* First & Last Name */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative group">
                  <div className="absolute left-4 top-[22px] transform -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors z-10 pointer-events-none">
                    <User size={18} />
                  </div>
                  <Input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First Name"
                    required
                    className="pl-11 focus:border-blue-500 focus:ring-blue-500/20"
                  />
                </div>
                <div className="relative group">
                  <div className="absolute left-4 top-[22px] transform -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors z-10 pointer-events-none">
                    <User size={18} />
                  </div>
                  <Input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    required
                    className="pl-11 focus:border-blue-500 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="relative group">
                <div className="absolute left-4 top-[22px] transform -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors z-10 pointer-events-none">
                  <Mail size={18} />
                </div>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className="pl-11 focus:border-blue-500 focus:ring-blue-500/20"
                />
              </div>

              {/* Phone */}
              <div className="relative group">
                <div className="absolute left-4 top-[22px] transform -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors z-10 pointer-events-none">
                  <Phone size={18} />
                </div>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number (+1-XXX...)"
                  required
                  className="pl-11 focus:border-blue-500 focus:ring-blue-500/20"
                />
              </div>

              {/* Role */}
              <Select
                name="role"
                value={formData.role}
                onChange={handleChange}
                options={[
                  { value: 'student', label: '👨‍🎓 Student Role' },
                  { value: 'warden', label: '👮 Warden Role' },
                ]}
                className="focus:border-blue-500 focus:ring-blue-500/20"
              />

              {/* Password */}
              <div className="relative group">
                <div className="absolute left-4 top-[22px] transform -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors z-10 pointer-events-none">
                  <Lock size={18} />
                </div>
                <Input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  required
                  className="pl-11 focus:border-blue-500 focus:ring-blue-500/20"
                />
              </div>

              {/* Confirm Password */}
              <div className="relative group">
                <div className="absolute left-4 top-[22px] transform -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors z-10 pointer-events-none">
                  <Lock size={18} />
                </div>
                <Input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm Password"
                  required
                  className="pl-11 focus:border-blue-500 focus:ring-blue-500/20"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500/20"
                  isLoading={loading}
                >
                  Create Account
                </Button>
              </div>
            </form>

            <div className="mt-8 text-center border-t border-slate-100 pt-6">
              <p className="text-slate-500 text-sm">
                Already have an account?{' '}
                <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
