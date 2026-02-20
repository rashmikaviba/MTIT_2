import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import memberService from '../services/memberService';
import equipmentService from '../services/equipmentService';
import trainerService from '../services/trainerService';
import LoadingSpinner from '../components/LoadingSpinner';

/**
 * Dashboard page showing key gym statistics.
 */
const DashboardPage = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    activeMembers: 0,
    equipmentNeedingMaintenance: 0,
    totalTrainers: 0,
    revenueThisMonth: 12500, // static placeholder
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const [membersRes, equipmentRes, trainersRes] = await Promise.all([
          memberService.getMembers(),
          equipmentService.getEquipment(),
          trainerService.getTrainers(),
        ]);

        const members = membersRes.data || [];
        const equipment = equipmentRes.data || [];
        const trainers = trainersRes.data || [];

        const activeMembers = members.filter((m) => m.isActive).length;

        const now = new Date();
        const equipmentNeedingMaintenance = equipment.filter((item) => {
          const due = new Date(item.maintenanceDue);
          const diffDays = (due - now) / (1000 * 60 * 60 * 24);
          return diffDays <= 7;
        }).length;

        setStats({
          activeMembers,
          equipmentNeedingMaintenance,
          totalTrainers: trainers.length,
          revenueThisMonth: 12500,
        });
      } catch (error) {
        const message =
          error.response?.data?.message || error.message || 'Failed to load dashboard data';
        toast.error(message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-sm font-medium text-gray-500">Total Active Members</h2>
          <p className="mt-2 text-3xl font-bold text-indigo-600">{stats.activeMembers}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-sm font-medium text-gray-500">Equipment Needing Maintenance</h2>
          <p className="mt-2 text-3xl font-bold text-red-600">
            {stats.equipmentNeedingMaintenance}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-sm font-medium text-gray-500">Total Trainers</h2>
          <p className="mt-2 text-3xl font-bold text-green-600">{stats.totalTrainers}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="text-sm font-medium text-gray-500">Revenue This Month</h2>
          <p className="mt-2 text-3xl font-bold text-emerald-600">
            ${stats.revenueThisMonth.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

