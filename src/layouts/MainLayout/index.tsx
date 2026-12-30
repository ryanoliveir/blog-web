import { Outlet } from "react-router-dom";
import Header from "../../components/Header";

function MainLayout() {
  return (
    <div className="flex flex-col h-screen bg-gray-700">
      <Header />
      <div className=" flex-1">
        <Outlet />
      </div>
    </div>
  );
}

export default MainLayout;
