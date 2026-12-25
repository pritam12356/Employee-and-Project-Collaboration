import { useState } from "react";
import { FiMenu } from "react-icons/fi";

import useAuth from "../hooks/useAuth";

import { search, notification, profile } from "../assets";

function Navbar({ toggleSidebar }) {
  const { user, handleLogout } = useAuth();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const logoutUser = async () => {
    if (isLoggingOut) return;

    try {
      setIsLoggingOut(true);
      await handleLogout();
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6">

      {/* Mobile Menu */}
      <div className="flex items-center md:hidden">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-100"
        >
          <FiMenu size={22} />
        </button>
      </div>

      {/* Right Section */}
      <div className="ml-auto flex items-center gap-4 sm:gap-5">

        <button className="hidden sm:block">
          <img
            src={search}
            className="w-5 h-5"
            alt="search"
          />
        </button>

        <button>
          <img
            src={notification}
            className="w-5 h-5"
            alt="notification"
          />
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setShowProfileMenu((prev) => !prev)}
            className="flex items-center"
          >
            <img
              src={profile}
              className="w-8 h-8 rounded-full"
              alt="profile"
            />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-3 w-56 rounded-xl border border-gray-200 bg-white shadow-xl overflow-hidden">

              {user && (
                <div className="px-4 py-3 border-b">
                  <p className="font-medium text-sm truncate">
                    {user.fullName || user.email}
                  </p>

                  {user.fullName && (
                    <p className="text-xs text-gray-500 truncate">
                      {user.email}
                    </p>
                  )}
                </div>
              )}

              <button
                onClick={logoutUser}
                disabled={isLoggingOut}
                className="w-full px-4 py-3 text-left text-red-600 hover:bg-red-50 transition"
              >
                {isLoggingOut ? "Logging out..." : "Logout"}
              </button>

            </div>
          )}
        </div>

      </div>
    </header>
  );
}

export default Navbar;