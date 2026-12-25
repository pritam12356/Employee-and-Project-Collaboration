import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F8F9FC]">

      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">

          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsSidebarOpen(false)}
          />

          <div className="relative">
            <Sidebar closeSidebar={() => setIsSidebarOpen(false)} />
          </div>

        </div>
      )}

      {/* Right Section */}
      <div className="flex flex-1 flex-col overflow-hidden">

        <Navbar
          toggleSidebar={() =>
            setIsSidebarOpen(!isSidebarOpen)
          }
        />

        <main
          className="
            flex-1
            overflow-y-auto
            bg-[#F8F9FC]
            px-4
            py-4
            sm:px-6
            lg:px-8
            lg:py-6
          "
        >
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default MainLayout;