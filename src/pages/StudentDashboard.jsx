import React, { useState, useEffect } from 'react';
import { Users, DoorOpen, AlertCircle, DollarSign, Calendar, ChevronRight } from 'lucide-react';
import { PageHeader, PageContainer } from '../components/Layout';
import DashboardCard from '../components/DashboardCard';
import Card, { CardTitle, CardContent } from '../components/Card';
import Table from '../components/Table';
import { Badge, SkeletonLoader } from '../components/Badge';

const StudentDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setDashboardData({
        roomNumber: '305-B',
        blockName: 'Block A',
        paymentStatus: 'Paid',
        dueAmount: 0,
        complaintCount: 2,
        applicationStatus: 'Approved',
        totalPayments: 50000,
        nextDueDate: '2026-04-15',
        recentComplaints: [
          {
            id: 1,
            title: 'Water leakage',
            status: 'Pending',
            date: '2026-03-20',
          },
          {
            id: 2,
            title: 'Light fixture broken',
            status: 'Resolved',
            date: '2026-03-15',
          },
        ],
        announcements: [
          { id: 1, title: 'Hostel Maintenance Schedule', date: '2026-03-25' },
          { id: 2, title: 'Renewal Deadline for Next Semester', date: '2026-04-01' },
        ],
      });
      setLoading(false);
    }, 800);
  }, []);

  if (loading) {
    return (
      <PageContainer>
        <div className="space-y-8">
          <div>
            <SkeletonLoader count={1} height="h-8" className="w-48" />
            <SkeletonLoader count={1} height="h-4" className="w-96 mt-2 opacity-60" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             <SkeletonLoader count={1} height="h-32" />
             <SkeletonLoader count={1} height="h-32" />
             <SkeletonLoader count={1} height="h-32" />
             <SkeletonLoader count={1} height="h-32" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <SkeletonLoader count={1} height="h-[212px]" />
              <SkeletonLoader count={1} height="h-[188px]" />
            </div>
            <div className="space-y-6">
              <SkeletonLoader count={1} height="h-[228px]" />
              <SkeletonLoader count={1} height="h-[172px]" />
            </div>
          </div>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back! Here's your hostel information at a glance."
      />

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <DashboardCard
          title="Room Assignment"
          value={dashboardData?.roomNumber}
          subtitle={`Located in ${dashboardData?.blockName}`}
          icon={DoorOpen}
          color="primary"
        />
        <DashboardCard
          title="Payment Status"
          value={dashboardData?.paymentStatus}
          subtitle={dashboardData?.dueAmount === 0 ? 'All dues cleared' : `₹${dashboardData?.dueAmount} pending due`}
          icon={DollarSign}
          color={dashboardData?.dueAmount === 0 ? 'success' : 'danger'}
        />
        <DashboardCard
          title="Active Complaints"
          value={dashboardData?.complaintCount}
          subtitle={`${dashboardData?.complaintCount} pending resolution`}
          icon={AlertCircle}
          color="warning"
        />
        <DashboardCard
          title="Application Profile"
          value={dashboardData?.applicationStatus}
          subtitle="Verified & Active"
          icon={Users}
          color="info"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Left Column - 2 cols */}
        <div className="lg:col-span-2 space-y-6">
          {/* Room Details */}
          <Card>
            <CardTitle>Current Room Details</CardTitle>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-slate-500 text-sm mb-1 font-medium">Room Number</p>
                  <p className="text-xl font-bold text-slate-900">{dashboardData?.roomNumber}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-slate-500 text-sm mb-1 font-medium">Block</p>
                  <p className="text-xl font-bold text-slate-900">{dashboardData?.blockName}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-slate-500 text-sm mb-1 font-medium">Occupancy</p>
                  <p className="text-xl font-bold text-slate-900">2<span className="text-slate-400 text-lg">/4</span></p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col justify-center items-start">
                  <p className="text-slate-500 text-sm mb-2 font-medium">Status</p>
                  <Badge variant="success">Occupied</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment History */}
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-slate-800 tracking-tight">Payment Information</h3>
              <a href="/student/payments" className="text-sm font-medium text-primary hover:text-primary-hover transition-colors">View All</a>
            </div>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                  <div>
                    <p className="text-sm font-medium text-slate-500 mb-1">Current Semester Stay</p>
                    <p className="font-semibold text-slate-900">January - June 2026</p>
                  </div>
                  <Badge variant="success">Fully Paid</Badge>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <div>
                    <p className="text-sm font-medium text-slate-500 mb-1">Next Payment Due</p>
                    <p className="font-semibold text-slate-900 flex items-center gap-2">
                      <Calendar size={16} className="text-slate-400"/>
                      {dashboardData?.nextDueDate}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-slate-900 tracking-tight">₹{dashboardData?.totalPayments / 12}</p>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">per month</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - 1 col */}
        <div className="space-y-6">
          {/* Quick Links */}
          <Card>
            <CardTitle>Quick Actions</CardTitle>
            <CardContent className="space-y-3">
              <a
                href="/student/payments"
                className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-xl transition-colors group"
              >
                <span className="font-semibold text-slate-700 group-hover:text-primary transition-colors">Pay Fees</span>
                <ChevronRight size={18} className="text-slate-400 group-hover:text-primary transition-colors" />
              </a>
              <a
                href="/student/complaint"
                className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-xl transition-colors group"
              >
                <span className="font-semibold text-slate-700 group-hover:text-primary transition-colors">File Complaint</span>
                <ChevronRight size={18} className="text-slate-400 group-hover:text-primary transition-colors" />
              </a>
              <a
                href="/student/rooms"
                className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-xl transition-colors group"
              >
                <span className="font-semibold text-slate-700 group-hover:text-primary transition-colors">Room Details</span>
                <ChevronRight size={18} className="text-slate-400 group-hover:text-primary transition-colors" />
              </a>
            </CardContent>
          </Card>

          {/* Announcements */}
          <Card>
            <CardTitle>Announcements</CardTitle>
            <CardContent className="space-y-3 relative">
              {/* Subtle timeline line */}
              <div className="absolute left-[11px] top-4 bottom-4 w-px bg-slate-200"></div>
              {dashboardData?.announcements.map((ann, i) => (
                <div
                  key={ann.id}
                  className="relative pl-7 pt-1 pb-2"
                >
                  <div className="absolute left-0 top-2.5 w-2 h-2 rounded-full bg-primary ring-4 ring-white"></div>
                  <p className="font-medium text-sm text-slate-800 leading-snug">{ann.title}</p>
                  <p className="text-xs font-medium text-slate-400 mt-1">{ann.date}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Complaints */}
      <Card>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-slate-800 tracking-tight">Recent Complaints</h3>
          <a href="/student/complaint-status" className="text-sm font-medium text-primary hover:text-primary-hover transition-colors">View Status History</a>
        </div>
        <CardContent>
          <Table
            columns={[
              { key: 'title', label: 'Complaint Title', sortable: true },
              { key: 'date', label: 'Date Filed', sortable: true },
              { 
                key: 'status', 
                label: 'Status', 
                sortable: false,
                render: (status) => (
                  <Badge variant={status === 'Resolved' ? 'success' : 'warning'}>
                    {status}
                  </Badge>
                )
              },
            ]}
            data={dashboardData?.recentComplaints}
            emptyMessage="You have no recent complaints filed."
          />
        </CardContent>
      </Card>
    </PageContainer>
  );
};

export default StudentDashboard;
