import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user } = useAuth();

  return (
    <div className="bg-white shadow h-20 flex justify-between items-center px-8">
      <h2 className="text-2xl font-bold">Dashboard</h2>

      <div className="font-semibold">
        Welcome,
        <span className="text-blue-600 ml-2">{user}</span>
      </div>
    </div>
  );
};

export default Navbar;
