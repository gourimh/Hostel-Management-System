import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ChevronRight, Zap } from 'lucide-react';
import Toast from '../components/Toast';
import { useAuth } from '../hooks/useAuth';
import { authAPI } from '../services/api';
import { Input } from '../components/FormInputs';
import Button from '../components/Button';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authAPI.login(formData.email, formData.password);
      const { user, token } = response.data;

      localStorage.setItem('token', token);
      login(user);

      setToast({ type: 'success', message: 'Login successful! 🎉' });

      setTimeout(() => {
        const route =
          user.role === 'student'
            ? '/student/dashboard'
            : user.role === 'warden'
            ? '/warden/dashboard'
            : '/admin/dashboard';
        navigate(route);
      }, 1000);
    } catch (error) {
      setToast({
        type: 'error',
        message: error.response?.data?.message || 'Login failed',
      });
    } finally {
      setLoading(false);
    }
  };

  const mockAccounts = [
    { email: 'student@demo.com', password: 'password123', role: 'Student', icon: '👨‍🎓' },
    { email: 'warden@demo.com', password: 'password123', role: 'Warden', icon: '👮' },
    { email: 'admin@demo.com', password: 'password123', role: 'Admin', icon: '⚙️' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 relative overflow-hidden">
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

      <div className="w-full max-w-md animate-slideUp relative z-10">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-10 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
            <div className="relative z-10 flex flex-col items-center">
              <Zap size={28} className="text-yellow-400 mb-2" fill="currentColor" />
              <h1 className="text-3xl font-bold mb-1 tracking-tight">HostelHub</h1>
              <p className="text-blue-100 text-sm font-medium">Smart Management System</p>
            </div>
          </div>

          {/* Form */}
          <div className="p-8 sm:p-10">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">Welcome Back 👋</h2>
              <p className="text-slate-500 text-sm">
                Access your hostel management dashboard
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-1">
              <div className="relative group">
                <div className="absolute left-4 top-[22px] transform -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors z-10 pointer-events-none">
                  <Mail size={18} />
                </div>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="student@demo.com"
                  required
                  className="pl-11 focus:border-blue-500 focus:ring-blue-500/20"
                />
              </div>

              <div className="relative group">
                <div className="absolute left-4 top-[22px] transform -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors z-10 pointer-events-none">
                  <Lock size={18} />
                </div>
                <Input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="pl-11 focus:border-blue-500 focus:ring-blue-500/20"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500/20 flex justify-center items-center gap-2"
                  isLoading={loading}
                  disabled={loading || !formData.email || !formData.password}
                >
                  Sign In <ChevronRight size={18} />
                </Button>
              </div>
            </form>

            <div className="mt-6 text-center">
              <p className="text-slate-500 text-sm">
                Don't have an account?{' '}
                <Link to="/register" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                  Register here
                </Link>
              </p>
            </div>

            {/* Demo Accounts */}
            <div className="mt-8 pt-8 border-t border-slate-100 relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-4">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Quick Test Accounts
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 mt-4">
                {mockAccounts.map((account) => (
                  <button
                    key={account.email}
                    type="button"
                    onClick={() => {
                      setFormData({
                        email: account.email,
                        password: account.password,
                      });
                    }}
                    className="group text-left p-3.5 bg-slate-50 hover:bg-white border border-slate-100 hover:border-slate-300 rounded-xl transition-all duration-200 hover:shadow-sm flex items-center gap-3"
                  >
                    <span className="text-xl shrink-0">{account.icon}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-700 text-sm group-hover:text-blue-600 transition-colors">{account.role}</p>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">{account.email}</p>
                    </div>
                    <ChevronRight size={14} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
