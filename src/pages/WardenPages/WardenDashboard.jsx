import React, { useState, useEffect } from 'react';
import { Users, ClipboardList, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';
import { PageHeader, PageContainer } from '../../components/Layout';
import DashboardCard from '../../components/DashboardCard';
import Card, { CardTitle, CardContent } from '../../components/Card';
import Table from '../../components/Table';
import { Badge, SkeletonLoader } from '../../components/Badge';
import { Link } from 'react-router-dom';

const WardenDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setDashboardData({
        totalRooms: 45,
        occupiedRooms: 38,
        pendingApplications: 12,
        resolvedComplaints: 23,
        activeComplaints: 5,
        maintenanceRequests: 8,
        recentApplications: [
          {
            id: 1,
            studentName: 'Rajesh Kumar',
            rollNumber: '21CS001',
            status: 'Pending',
            appliedDate: '2026-03-24',
          },
          {
            id: 2,
            studentName: 'Priya Singh',
            rollNumber: '21EC002',
            status: 'Pending',
            appliedDate: '2026-03-23',
          },
        ],
      });
      setLoading(false);
    }, 800);
  }, []);

  if (loading) {
    return (
      <PageContainer>
        <div className="space-y-6">
           <SkeletonLoader className="h-20 w-1/3 mb-8" />
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[1, 2, 3, 4].map(i => <SkeletonLoader key={i} className="h-32 rounded-2xl" />)}
           </div>
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             <SkeletonLoader className="h-80 col-span-2 rounded-2xl" />
             <SkeletonLoader className="h-80 rounded-2xl" />
           </div>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="animate-slideUp">
      <PageHeader
        title="Warden Dashboard"
        subtitle="Manage hostel operations and overview student applications"
      />

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <DashboardCard
          title="Total Rooms"
          value={dashboardData?.totalRooms}
          subtitle={`${dashboardData?.occupiedRooms} occupied`}
          icon={Users}
          trend="+2 this week"
          trendUp={true}
        />
        <DashboardCard
          title="Pending Applications"
          value={dashboardData?.pendingApplications}
          subtitle="Needs your review"
          icon={ClipboardList}
          trend="-3 since yesterday"
          trendUp={true}
        />
        <DashboardCard
          title="Active Complaints"
          value={dashboardData?.activeComplaints}
          subtitle={`${dashboardData?.resolvedComplaints} resolved`}
          icon={AlertCircle}
          trend="+1 urgent"
          trendUp={false}
        />
        <DashboardCard
          title="Maintenance"
          value={dashboardData?.maintenanceRequests}
          subtitle="In progress"
          icon={CheckCircle}
          trend="All assigned"
          trendUp={true}
        />
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Applications (Takes up 2 columns on large screens) */}
        <div className="lg:col-span-2">
          <Card className="h-full border-slate-200 shadow-sm hover:shadow transition-shadow">
            <CardTitle className="p-6 border-b border-slate-100 flex justify-between items-center">
              <span>Recent Applications</span>
              <Link to="/warden/applications" className="text-sm font-semibold text-primary hover:text-primary-hover flex items-center gap-1 transition-colors">
                View All <ArrowRight size={16} />
              </Link>
            </CardTitle>
            <CardContent className="p-0">
              <Table
                columns={[
                  { key: 'studentName', label: 'Student Name' },
                  { key: 'rollNumber', label: 'Roll Number' },
                  {
                    key: 'status',
                    label: 'Status',
                    render: (status) => (
                      <Badge variant="warning">{status}</Badge>
                    ),
                  },
                  { key: 'appliedDate', label: 'Applied Date' },
                ]}
                data={dashboardData?.recentApplications}
              />
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions (Takes up 1 column) */}
        <div>
          <Card className="h-full border-slate-200 bg-gradient-to-b from-white to-slate-50 shadow-sm">
            <CardTitle className="p-6 border-b border-slate-100">Quick Actions</CardTitle>
            <CardContent className="p-6 space-y-3">
              {[
                { label: 'Review Applications', path: '/warden/applications', icon: ClipboardList, color: 'text-indigo-600', bg: 'bg-indigo-100' },
                { label: 'Allocate Rooms', path: '/warden/rooms', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-100' },
                { label: 'View Complaints', path: '/warden/complaints', icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-100' },
                { label: 'Assign Maintenance', path: '/warden/maintenance', icon: CheckCircle, color: 'text-amber-600', bg: 'bg-amber-100' },
              ].map((action, idx) => (
                <Link
                  key={idx}
                  to={action.path}
                  className="group flex items-center gap-4 p-4 bg-white border border-slate-200 hover:border-slate-300 rounded-xl transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
                >
                  <div className={`p-3 rounded-lg ${action.bg} ${action.color} group-hover:scale-110 transition-transform`}>
                    <action.icon size={20} />
                  </div>
                  <span className="font-semibold text-slate-700 group-hover:text-primary transition-colors">
                    {action.label}
                  </span>
                  <ArrowRight size={16} className="ml-auto text-slate-300 group-hover:text-primary transition-colors group-hover:translate-x-1" />
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
};

export default WardenDashboard;
