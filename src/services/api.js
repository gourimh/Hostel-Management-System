import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => 
    apiClient.post('/auth/login', { email, password }),
  register: (formData) => 
    apiClient.post('/auth/register', formData),
  logout: () => 
    apiClient.post('/auth/logout'),
};

// Student API
export const studentAPI = {
  getDashboard: () => 
    apiClient.get('/student/dashboard'),
  applyForHostel: (formData) => 
    apiClient.post('/student/apply', formData),
  getRoomDetails: (roomId) => 
    apiClient.get(`/student/rooms/${roomId}`),
  getPaymentStatus: () => 
    apiClient.get('/student/payments'),
  submitPayment: (paymentData) => 
    apiClient.post('/payment/pay', paymentData),
  submitComplaint: (complaintData) => 
    apiClient.post('/complaint/create', complaintData),
  getComplaints: () => 
    apiClient.get('/student/complaints'),
  vacateHostel: (hostelId) => 
    apiClient.post(`/student/vacate/${hostelId}`),
};

// Warden API
export const wardenAPI = {
  getDashboard: () => 
    apiClient.get('/warden/dashboard'),
  getApplications: () => 
    apiClient.get('/warden/applications'),
  approveApplication: (applicationId) => 
    apiClient.patch(`/warden/applications/${applicationId}/approve`),
  rejectApplication: (applicationId, reason) => 
    apiClient.patch(`/warden/applications/${applicationId}/reject`, { reason }),
  allocateRoom: (allocationData) => 
    apiClient.post('/warden/allocate-room', allocationData),
  getComplaints: () => 
    apiClient.get('/warden/complaints'),
  assignMaintenance: (maintenanceData) => 
    apiClient.post('/warden/assign-maintenance', maintenanceData),
};

// Admin API
export const adminAPI = {
  getDashboard: () => 
    apiClient.get('/admin/dashboard'),
  getStudents: () => 
    apiClient.get('/admin/students'),
  deleteStudent: (studentId) => 
    apiClient.delete(`/admin/students/${studentId}`),
  getRooms: () => 
    apiClient.get('/admin/rooms'),
  createRoom: (roomData) => 
    apiClient.post('/admin/rooms', roomData),
  updateRoom: (roomId, roomData) => 
    apiClient.patch(`/admin/rooms/${roomId}`, roomData),
  deleteRoom: (roomId) => 
    apiClient.delete(`/admin/rooms/${roomId}`),
  getPayments: () => 
    apiClient.get('/admin/payments'),
  generateReport: (reportType) => 
    apiClient.get(`/admin/reports/${reportType}`),
};

export default apiClient;
