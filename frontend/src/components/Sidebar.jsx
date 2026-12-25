import { NavLink } from "react-router-dom";
import {
  dashboard,
  doc,
  leads,
  projects,
  team,
  help,
} from "../assets/index";
import logo from "../assets/logo.svg";

const navItems = [
  { id: 1, title: "Dashboard", icon: dashboard, path: "/dashboard" },
  { id: 2, title: "Leads", icon: leads, path: "/leads" },
  { id: 3, title: "Projects", icon: projects, path: "/dashboard" },
  { id: 4, title: "Clients", icon: team, path: "/clients" },
  { id: 5, title: "Team", icon: team, path: "/team" },
  { id: 6, title: "Doc", icon: doc, path: "/doc" },
];

function Sidebar({
  isOpen = true,
  closeSidebar,
}) {
  return (
    <aside
      className={`
        fixed lg:sticky
        top-0
        left-0
        z-50
        h-screen
        w-20
        bg-white
        border-r
        border-gray-200
        flex
        flex-col
        transition-transform
        duration-300
        ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }
      `}
    >
      {/* Logo */}

      <div className="flex items-center justify-center py-5">
        <img
          src={logo}
          alt="logo"
          className="w-7"
        />
      </div>

      {/* Navigation */}

      <div className="flex-1 overflow-y-auto">

        {navItems.map((item) => (

          <NavLink
            key={item.id}
            to={item.path}
            onClick={() => {
              if (window.innerWidth < 1024) {
                closeSidebar?.();
              }
            }}
            className={({ isActive }) =>
              `
              flex
              flex-col
              items-center
              py-3
              transition-all
              duration-200
              ${
                isActive
                  ? "text-[#7C3AED]"
                  : "text-gray-500 hover:text-[#7C3AED]"
              }
            `
            }
          >
            <img
              src={item.icon}
              alt={item.title}
              className="h-5 w-5"
            />

            <span className="mt-2 text-[11px] text-center">
              {item.title}
            </span>

          </NavLink>

        ))}

      </div>

      {/* Help */}

      <div className="border-t border-gray-100 py-5">

        <button
          onClick={() => {
            if (window.innerWidth < 1024) {
              closeSidebar?.();
            }
          }}
          className="
            flex
            w-full
            flex-col
            items-center
            text-gray-500
            transition
            hover:text-[#7C3AED]
          "
        >
          <img
            src={help}
            alt="Help"
            className="h-5 w-5"
          />

          <span className="mt-2 text-[11px]">
            Help
          </span>
        </button>

      </div>
    </aside>
  );
}

export default Sidebar;