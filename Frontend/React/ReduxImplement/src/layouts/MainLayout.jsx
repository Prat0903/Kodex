import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div className="h-screen bg-[#333] text-white font-serif">
      <Navbar />
      <div className="bg-[#333] text-white font-serif px-8 py-4">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
