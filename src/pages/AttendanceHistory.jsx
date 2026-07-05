import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../api/axios";

const AttendanceHistory = () => {
  const [date, setDate] = useState("");

  const [attendance, setAttendance] = useState([]);

  const searchAttendance = async () => {
    if (!date) return;

    const response = await api.get(`/attendance/date/${date}`);

    setAttendance(response.data);
  };

  return (
    <DashboardLayout>
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex gap-4 mb-6">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border rounded-lg p-3"
          />

          <button
            onClick={searchAttendance}
            className="bg-blue-600 text-white px-6 rounded-lg"
          >
            Search
          </button>
        </div>

        <table className="w-full">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-4">Student</th>

              <th>Status</th>

              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {attendance.map((item) => (
              <tr key={item.id} className="text-center border-b">
                <td className="p-4">{item.studentName}</td>

                <td>
                  {item.status === "PRESENT" ? (
                    <span className="text-green-600 font-bold">PRESENT</span>
                  ) : (
                    <span className="text-red-600 font-bold">ABSENT</span>
                  )}
                </td>

                <td>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default AttendanceHistory;
