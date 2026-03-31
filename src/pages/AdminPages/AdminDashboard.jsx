import React, { useState, useEffect } from 'react';
import { Users, DoorOpen, DollarSign, FileText, ArrowRight } from 'lucide-react';
import { PageHeader, PageContainer } from '../../components/Layout';
import DashboardCard from '../../components/DashboardCard';
import Card, { CardTitle, CardContent } from '../../components/Card';
import { SkeletonLoader } from '../../components/Badge';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setDashboardData({
        totalStudents: 180,
        activeStudents: 156,
        totalRooms: 45,
        occupiedRooms: 38,
        totalRevenue: 900000,
        pendingPayments: 45000,
        recentActivities: [
          { id: 1, description: 'New application from John Doe', timestamp: '2 hours ago' },
          { id: 2, description: 'Payment received from Rajesh Kumar', timestamp: '4 hours ago' },
          { id: 3, description: 'Room allocated to Priya Singh', timestamp: '1 day ago' },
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
             <SkeletonLoader className="h-80 rounded-2xl" />
             <SkeletonLoader className="h-80 col-span-2 rounded-2xl" />
           </div>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="animate-slideUp">
      <PageHeader
        title="Admin Dashboard"
        subtitle="System overview and management"
      />

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <DashboardCard
          title="Total Students"
          value={dashboardData?.totalStudents}
          subtitle={`${dashboardData?.activeStudents} active`}
          icon={Users}
          trend="+5 this month"
          trendUp={true}
        />
        <DashboardCard
          title="Total Rooms"
          value={dashboardData?.totalRooms}
          subtitle={`${dashboardData?.occupiedRooms} occupied`}
          icon={DoorOpen}
          trend="7 available"
          trendUp={true}
        />
        <DashboardCard
          title="Total Revenue"
          value={`₹${dashboardData?.totalRevenue / 1000}k`}
          subtitle={`₹${dashboardData?.pendingPayments / 1000}k pending`}
          icon={DollarSign}
          trend="+12% this year"
          trendUp={true}
        />
        <DashboardCard
          title="System Reports"
          value="Generated"
          subtitle="View detailed stats"
          icon={FileText}
          trend="Up to date"
          trendUp={true}
        />
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions (Takes up 1 column) */}
        <div>
          <Card className="h-full border-slate-200 bg-gradient-to-b from-white to-slate-50 shadow-sm">
            <CardTitle className="p-6 border-b border-slate-100">Quick Actions</CardTitle>
            <CardContent className="p-6 space-y-3">
              {[
                { label: 'Manage Students', path: '/admin/students', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-100' },
                { label: 'Manage Rooms', path: '/admin/rooms', icon: DoorOpen, color: 'text-emerald-600', bg: 'bg-emerald-100' },
                { label: 'View Payments', path: '/admin/payments', icon: DollarSign, color: 'text-amber-600', bg: 'bg-amber-100' },
                { label: 'Generate Reports', path: '/admin/reports', icon: FileText, color: 'text-rose-600', bg: 'bg-rose-100' },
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

        {/* Recent Activities (Takes up 2 columns) */}
        <div className="lg:col-span-2">
          <Card className="h-full border-slate-200 shadow-sm hover:shadow transition-shadow">
            <CardTitle className="p-6 border-b border-slate-100 flex justify-between items-center">
              <span>Recent Activities</span>
            </CardTitle>
            <CardContent className="p-6 space-y-4">
              {dashboardData?.recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="p-5 border border-slate-100 rounded-xl hover:shadow-md transition-shadow bg-white flex justify-between items-center"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <p className="font-medium text-slate-800">{activity.description}</p>
                  </div>
                  <p className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">{activity.timestamp}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
};

export default AdminDashboard;
