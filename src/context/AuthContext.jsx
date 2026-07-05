import { createContext, useContext, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(localStorage.getItem("name") || "");
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const [students, setStudents] = useState([]);

  const login = async (data) => {
    const response = await api.post("/auth/login", data);

    localStorage.setItem("token", response.data.token);
    localStorage.setItem("name", response.data.name);

    setToken(response.data.token);
    setUser(response.data.name);
  };

  const signup = async (data) => {
    const response = await api.post("/auth/signup", data);

    localStorage.setItem("token", response.data.token);
    localStorage.setItem("name", response.data.name);

    setToken(response.data.token);
    setUser(response.data.name);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("name");

    setToken("");
    setUser("");
  };

  const fetchStudents = async () => {
    const response = await api.get("/students");

    setStudents(response.data);
  };

  const addStudent = async (student) => {
    await api.post("/students", student);

    fetchStudents();
  };

  const updateStudent = async (id, student) => {
    await api.put(`/students/${id}`, student);

    fetchStudents();
  };

  const deleteStudent = async (id) => {
    await api.delete(`/students/${id}`);

    fetchStudents();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,

        login,
        signup,
        logout,

        students,
        fetchStudents,
        addStudent,
        updateStudent,
        deleteStudent,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
