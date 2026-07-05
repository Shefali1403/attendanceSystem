import { useEffect, useState } from "react";

import api from "../api/axios";

import DashboardLayout from "../layouts/DashboardLayout";

import DashboardCard from "../components/DashboardCard";

const Dashboard = () => {
  const [dashboard, setDashboard] = useState({
    totalStudents: 0,

    presentStudents: 0,

    absentStudents: 0,
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get("/dashboard");

      setDashboard(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard
          title="Total Students"
          value={dashboard.totalStudents}
          color="bg-blue-600"
        />

        <DashboardCard
          title="Present Today"
          value={dashboard.presentStudents}
          color="bg-green-600"
        />

        <DashboardCard
          title="Absent Today"
          value={dashboard.absentStudents}
          color="bg-red-600"
        />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
