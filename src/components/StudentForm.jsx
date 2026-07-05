import { useEffect, useState } from "react";

const StudentForm = ({ onSubmit, editingStudent }) => {
  const [student, setStudent] = useState({
    name: "",

    email: "",

    phone: "",

    course: "",
  });

  useEffect(() => {
    if (editingStudent) {
      setStudent(editingStudent);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setStudent({
      ...student,

      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit(student);

    setStudent({
      name: "",

      email: "",

      phone: "",

      course: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-2 gap-4 bg-white p-6 rounded-xl shadow-lg mb-8"
    >
      <input
        type="text"
        placeholder="Student Name"
        name="name"
        value={student.name}
        onChange={handleChange}
        className="border p-3 rounded-lg"
        required
      />

      <input
        type="email"
        placeholder="Email"
        name="email"
        value={student.email}
        onChange={handleChange}
        className="border p-3 rounded-lg"
        required
      />

      <input
        type="text"
        placeholder="Phone"
        name="phone"
        value={student.phone}
        onChange={handleChange}
        className="border p-3 rounded-lg"
        required
      />

      <input
        type="text"
        placeholder="Course"
        name="course"
        value={student.course}
        onChange={handleChange}
        className="border p-3 rounded-lg"
        required
      />

      <button className="col-span-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg">
        {editingStudent ? "Update Student" : "Add Student"}
      </button>
    </form>
  );
};

export default StudentForm;
