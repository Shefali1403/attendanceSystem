import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../api/axios";

const Attendance = () => {
  const [students, setStudents] = useState([]);

  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const response = await api.get("/students");

    const data = response.data.map((student) => ({
      ...student,

      status: "PRESENT",
    }));

    setStudents(data);
  };

  const handleStatusChange = (id, status) => {
    setStudents(
      students.map((student) =>
        student.id === id ? { ...student, status } : student,
      ),
    );
  };

  const saveAttendance = async () => {
    const attendance = students.map((student) => ({
      studentId: student.id,

      date,

      status: student.status,
    }));

    try {
      await api.post("/attendance", attendance);

      alert("Attendance Saved Successfully");
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <DashboardLayout>
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex justify-between mb-6">
          <h1 className="text-3xl font-bold">Attendance</h1>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border rounded-lg p-2"
          />
        </div>

        <table className="w-full">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-4">Student</th>

              <th>Present</th>

              <th>Absent</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="text-center border-b">
                <td className="p-4">{student.name}</td>

                <td>
                  <input
                    type="radio"
                    checked={student.status === "PRESENT"}
                    onChange={() => handleStatusChange(student.id, "PRESENT")}
                  />
                </td>

                <td>
                  <input
                    type="radio"
                    checked={student.status === "ABSENT"}
                    onChange={() => handleStatusChange(student.id, "ABSENT")}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          onClick={saveAttendance}
          className="mt-8 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg"
        >
          Save Attendance
        </button>
      </div>
    </DashboardLayout>
  );
};

export default Attendance;
