import { FaEdit, FaTrash } from "react-icons/fa";

const StudentTable = ({ students, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <table className="w-full">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-4">Name</th>

            <th>Email</th>

            <th>Phone</th>

            <th>Course</th>

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id} className="border-b text-center">
              <td className="p-4">{student.name}</td>

              <td>{student.email}</td>

              <td>{student.phone}</td>

              <td>{student.course}</td>

              <td>
                <button
                  onClick={() => onEdit(student)}
                  className="text-green-600 mr-4"
                >
                  <FaEdit />
                </button>

                <button
                  onClick={() => onDelete(student.id)}
                  className="text-red-600"
                >
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
