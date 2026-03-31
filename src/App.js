import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';

// Student Pages
import StudentDashboard from './pages/StudentDashboard';
import ApplyForHostel from './pages/StudentPages/ApplyForHostel';
import RoomDetails from './pages/StudentPages/RoomDetails';
import Payments from './pages/StudentPages/Payments';
import FileComplaint from './pages/StudentPages/FileComplaint';
import ComplaintStatus from './pages/StudentPages/ComplaintStatus';
import VacateHostel from './pages/StudentPages/VacateHostel';

// Warden Pages
import WardenDashboard from './pages/WardenPages/WardenDashboard';
import Applications from './pages/WardenPages/Applications';
import AllocateRooms from './pages/WardenPages/AllocateRooms';
import WardenComplaints from './pages/WardenPages/Complaints';
import Maintenance from './pages/WardenPages/Maintenance';

// Admin Pages
import AdminDashboard from './pages/AdminPages/AdminDashboard';
import ManageStudents from './pages/AdminPages/ManageStudents';
import ManageRooms from './pages/AdminPages/ManageRooms';
import ManagePayments from './pages/AdminPages/ManagePayments';
import Reports from './pages/AdminPages/Reports';

// Layouts
import StudentLayout from './layouts/StudentLayout';
import WardenLayout from './layouts/WardenLayout';
import AdminLayout from './layouts/AdminLayout';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Student Routes */}
          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute role="student">
                <StudentLayout>
                  <StudentDashboard />
                </StudentLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/apply"
            element={
              <ProtectedRoute role="student">
                <StudentLayout>
                  <ApplyForHostel />
                </StudentLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/rooms"
            element={
              <ProtectedRoute role="student">
                <StudentLayout>
                  <RoomDetails />
                </StudentLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/payments"
            element={
              <ProtectedRoute role="student">
                <StudentLayout>
                  <Payments />
                </StudentLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/complaint"
            element={
              <ProtectedRoute role="student">
                <StudentLayout>
                  <FileComplaint />
                </StudentLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/complaint-status"
            element={
              <ProtectedRoute role="student">
                <StudentLayout>
                  <ComplaintStatus />
                </StudentLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/vacate"
            element={
              <ProtectedRoute role="student">
                <StudentLayout>
                  <VacateHostel />
                </StudentLayout>
              </ProtectedRoute>
            }
          />

          {/* Warden Routes */}
          <Route
            path="/warden/dashboard"
            element={
              <ProtectedRoute role="warden">
                <WardenLayout>
                  <WardenDashboard />
                </WardenLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/warden/applications"
            element={
              <ProtectedRoute role="warden">
                <WardenLayout>
                  <Applications />
                </WardenLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/warden/rooms"
            element={
              <ProtectedRoute role="warden">
                <WardenLayout>
                  <AllocateRooms />
                </WardenLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/warden/complaints"
            element={
              <ProtectedRoute role="warden">
                <WardenLayout>
                  <WardenComplaints />
                </WardenLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/warden/maintenance"
            element={
              <ProtectedRoute role="warden">
                <WardenLayout>
                  <Maintenance />
                </WardenLayout>
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute role="admin">
                <AdminLayout>
                  <AdminDashboard />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/students"
            element={
              <ProtectedRoute role="admin">
                <AdminLayout>
                  <ManageStudents />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/rooms"
            element={
              <ProtectedRoute role="admin">
                <AdminLayout>
                  <ManageRooms />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/payments"
            element={
              <ProtectedRoute role="admin">
                <AdminLayout>
                  <ManagePayments />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reports"
            element={
              <ProtectedRoute role="admin">
                <AdminLayout>
                  <Reports />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          {/* Default Routes */}
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
