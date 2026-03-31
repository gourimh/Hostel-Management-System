import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Home,
  FileText,
  DollarSign,
  AlertCircle,
  Settings,
  BarChart3,
  Users,
  DoorOpen,
  Clock,
  Wrench,
  LogOut,
  Building
} from 'lucide-react';

const Sidebar = ({ userRole, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const studentLinks = [
    { path: '/student/dashboard', name: 'Dashboard', icon: Home },
    { path: '/student/apply', name: 'Apply for Hostel', icon: FileText },
    { path: '/student/rooms', name: 'Room Details', icon: DoorOpen },
    { path: '/student/payments', name: 'Payments', icon: DollarSign },
    { path: '/student/complaint', name: 'File Complaint', icon: AlertCircle },
    { path: '/student/complaint-status', name: 'Complaint Status', icon: Clock },
    { path: '/student/vacate', name: 'Vacate Hostel', icon: LogOut },
  ];

  const wardenLinks = [
    { path: '/warden/dashboard', name: 'Dashboard', icon: Home },
    { path: '/warden/applications', name: 'Applications', icon: FileText },
    { path: '/warden/rooms', name: 'Allocate Rooms', icon: DoorOpen },
    { path: '/warden/complaints', name: 'Complaints', icon: AlertCircle },
    { path: '/warden/maintenance', name: 'Maintenance', icon: Wrench },
  ];

  const adminLinks = [
    { path: '/admin/dashboard', name: 'Dashboard', icon: Home },
    { path: '/admin/students', name: 'Students', icon: Users },
    { path: '/admin/rooms', name: 'Rooms', icon: DoorOpen },
    { path: '/admin/payments', name: 'Payments', icon: DollarSign },
    { path: '/admin/reports', name: 'Reports', icon: BarChart3 },
    { path: '/admin/settings', name: 'Settings', icon: Settings },
  ];

  const links = userRole === 'student' ? studentLinks : userRole === 'warden' ? wardenLinks : adminLinks;

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-3 left-4 z-[60] md:hidden bg-white text-slate-800 p-2 rounded-lg shadow-sm border border-slate-200"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-slate-900 text-slate-300 transition-all duration-300 z-50 flex flex-col ${
          isOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64 md:translate-x-0'
        } shrink-0 overflow-hidden border-r border-slate-800 md:relative`}
      >
        <div className="p-6 border-b border-slate-800 flex items-center gap-3 shrink-0">
          <div className="bg-primary/20 p-2 rounded-lg text-primary">
             <Building size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">HostelHub</h1>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-0.5">{userRole} Panel</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {links.map(({ path, name, icon: Icon }) => {
            const active = isActive(path);
            return (
              <Link
                key={path}
                to={path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative ${
                  active
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <Icon size={20} className={active ? 'text-primary' : 'text-slate-500 group-hover:text-slate-300 transition-colors'} />
                <span className="truncate">{name}</span>
                {active && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-r-full" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 shrink-0">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-rose-500/10 hover:text-rose-500 transition-all duration-200 group"
          >
            <LogOut size={20} className="text-slate-500 group-hover:text-rose-500 transition-colors" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden transition-opacity"
        />
      )}
    </>
  );
};

export default Sidebar;
