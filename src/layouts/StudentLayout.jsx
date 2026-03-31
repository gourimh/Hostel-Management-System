import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { useAuth } from '../hooks/useAuth';

const StudentLayout = ({ children }) => {
  const { logout } = useAuth();

  return (
    <div className="flex h-screen bg-light">
      <Sidebar userRole="student" onLogout={logout} />
      <div className="flex flex-col flex-1 md:ml-0">
        <Navbar userName="Student" userEmail="student@college.edu" />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;
