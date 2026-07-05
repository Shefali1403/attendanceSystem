import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUserGraduate,
  FaClipboardCheck,
  FaHistory,
  FaSignOutAlt,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { logout } = useAuth();

  return (
    <div className="w-64 bg-blue-700 text-white min-h-screen">
      <h1 className="text-2xl font-bold text-center py-8 border-b border-blue-500">
        Attendance System
      </h1>

      <nav className="mt-8 flex flex-col">
        <NavLink
          to="/dashboard"
          className="px-6 py-4 hover:bg-blue-600 flex items-center gap-3"
        >
          <FaHome />
          Dashboard
        </NavLink>

        <NavLink
          to="/students"
          className="px-6 py-4 hover:bg-blue-600 flex items-center gap-3"
        >
          <FaUserGraduate />
          Students
        </NavLink>

        <NavLink
          to="/attendance"
          className="px-6 py-4 hover:bg-blue-600 flex items-center gap-3"
        >
          <FaClipboardCheck />
          Attendance
        </NavLink>

        <NavLink
          to="/history"
          className="px-6 py-4 hover:bg-blue-600 flex items-center gap-3"
        >
          <FaHistory />
          History
        </NavLink>

        <button
          onClick={logout}
          className="px-6 py-4 hover:bg-red-600 flex items-center gap-3 mt-auto"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
