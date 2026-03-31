import React, { useState, useEffect } from 'react';
import { PageHeader, PageContainer } from '../../components/Layout';
import Card, { CardTitle, CardContent } from '../../components/Card';
import { SkeletonLoader } from '../../components/Badge';

const RoomDetails = () => {
  const [loading, setLoading] = useState(true);
  const [roomData, setRoomData] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setRoomData({
        roomNumber: '305-B',
        block: 'Block A',
        floor: 3,
        capacity: 4,
        occupancy: 2,
        facilities: ['High-Speed WiFi', 'Ceiling Fan', 'LED Light', 'Bed & Mattress', 'Study Desk', 'Built-in Cupboard'],
        roommates: ['Rajesh Kumar', 'Amit Singh'],
        rules: [
          'No smoking inside the room or hostel premises',
          'Maintain silence after 11:00 PM',
          'Keep room clean and tidy at all times',
          'Report maintenance issues immediately via dashboard',
          'Guests are not allowed overnight',
        ],
        checkInDate: '2025-08-15',
        checkOutDate: '2026-05-30',
      });
      setLoading(false);
    }, 800);
  }, []);

  if (loading) {
    return (
      <PageContainer>
        <PageHeader
          title="Room Details"
          subtitle="Complete information about your allocated room"
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
             <SkeletonLoader className="h-48 rounded-2xl" />
             <SkeletonLoader className="h-48 rounded-2xl" />
          </div>
          <div className="space-y-6">
             <SkeletonLoader className="h-64 rounded-2xl" />
             <SkeletonLoader className="h-40 rounded-2xl" />
          </div>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="animate-slideUp">
      <PageHeader
        title="Room Details"
        subtitle="Complete information about your allocated room"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="shadow-sm border-slate-200">
            <CardTitle className="p-6 border-b border-slate-100">Room Information</CardTitle>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
                <div>
                  <p className="text-slate-500 text-sm font-medium mb-1.5">Room Number</p>
                  <p className="text-3xl font-bold text-slate-800">{roomData.roomNumber}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-sm font-medium mb-1.5">Block</p>
                  <p className="text-2xl font-semibold text-slate-800 mt-1">{roomData.block}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-sm font-medium mb-1.5">Floor</p>
                  <p className="text-2xl font-semibold text-slate-800 mt-1">{roomData.floor}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-sm font-medium mb-1.5">Capacity</p>
                  <p className="text-2xl font-semibold text-emerald-600 mt-1">{roomData.capacity} Students</p>
                </div>
                <div>
                  <p className="text-slate-500 text-sm font-medium mb-1.5">Current Occupancy</p>
                  <p className="text-2xl font-semibold text-amber-600 mt-1">{roomData.occupancy} Students</p>
                </div>
                <div>
                  <p className="text-slate-500 text-sm font-medium mb-1.5">Availability</p>
                  <p className="text-2xl font-semibold text-rose-600 mt-1">
                    {roomData.capacity - roomData.occupancy} Bed{roomData.capacity - roomData.occupancy !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Facilities */}
          <Card className="shadow-sm border-slate-200">
            <CardTitle className="p-6 border-b border-slate-100">Room Facilities</CardTitle>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {roomData.facilities.map((facility, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-slate-50 border border-slate-100 rounded-xl text-center font-semibold text-primary/90 shadow-sm transition-transform hover:-translate-y-0.5"
                  >
                    {facility}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Rules */}
          <Card className="shadow-sm border-slate-200">
            <CardTitle className="p-6 border-b border-slate-100">Room Rules & Guidelines</CardTitle>
            <CardContent className="p-6">
              <ul className="space-y-4">
                {roomData.rules.map((rule, idx) => (
                  <li key={idx} className="flex gap-4 items-start bg-slate-50/50 p-3 rounded-lg border border-slate-100/50">
                    <span className="text-primary font-bold mt-0.5 text-lg">•</span>
                    <span className="text-slate-700 font-medium">{rule}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Roommates */}
          <Card className="shadow-sm border-slate-200">
            <CardTitle className="p-6 border-b border-slate-100 text-lg">Roommates</CardTitle>
            <CardContent className="p-6">
              <div className="space-y-4">
                {roomData.roommates.map((name, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-white border border-slate-200 shadow-sm rounded-xl flex items-center gap-4 transition-all hover:border-primary/30"
                  >
                    <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold text-lg">
                      {name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{name}</p>
                      <p className="text-xs text-slate-500 font-medium">B.Tech Student</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Dates */}
          <Card className="shadow-sm border-slate-200 bg-gradient-to-b from-white to-slate-50">
            <CardTitle className="p-6 border-b border-slate-100 text-lg">Stay Duration</CardTitle>
            <CardContent className="p-6">
              <div className="space-y-5">
                <div className="bg-white p-4 border border-slate-100 rounded-xl shadow-sm">
                  <p className="text-slate-500 text-sm font-medium mb-1">Check-In Date</p>
                  <p className="font-semibold text-slate-900 text-lg">{roomData.checkInDate}</p>
                </div>
                <div className="bg-white p-4 border border-slate-100 rounded-xl shadow-sm">
                  <p className="text-slate-500 text-sm font-medium mb-1">Check-Out Date</p>
                  <p className="font-semibold text-slate-900 text-lg">{roomData.checkOutDate}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
};

export default RoomDetails;
