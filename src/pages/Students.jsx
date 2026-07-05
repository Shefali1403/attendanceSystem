import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import StudentForm from "../components/StudentForm";

import StudentTable from "../components/StudentTable";

import { useAuth } from "../context/AuthContext";

const Students = () => {
  const {
    students,

    fetchStudents,

    addStudent,

    updateStudent,

    deleteStudent,
  } = useAuth();

  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (student) => {
    if (editingStudent) {
      await updateStudent(editingStudent.id, student);

      setEditingStudent(null);
    } else {
      await addStudent(student);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Students</h1>
      </div>

      <StudentForm onSubmit={handleSubmit} editingStudent={editingStudent} />

      <StudentTable
        students={students}
        onEdit={setEditingStudent}
        onDelete={deleteStudent}
      />
    </DashboardLayout>
  );
};

export default Students;
