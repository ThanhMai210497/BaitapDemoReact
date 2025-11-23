import { NavLink } from "react-router-dom";
import { useState } from "react";
import {
  LayoutDashboard,
  Film,
  Users,
  Settings,
  Menu,
} from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(true);

  const menuItems = [
    { label: "Dashboard", to: "/admin", icon: <LayoutDashboard size={20} /> },
    { label: "Movies", to: "/admin/movies", icon: <Film size={20} /> },
    { label: "Users", to: "/admin/users", icon: <Users size={20} /> },
    { label: "Settings", to: "/admin/settings", icon: <Settings size={20} /> },
  ];

  return (
    <aside
      className={`h-full bg-gray-800 text-gray-200 transition-all duration-300 border-r
        ${open ? "w-64" : "w-20"}
      `}
    >
      <div className="flex items-center justify-between px-4 h-16 border-b border-gray-700">
        <h1
          className={`text-xl font-bold transition-all duration-200 ${
            open ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          Admin
        </h1>

        <button onClick={() => setOpen(!open)} className="p-2 hover:bg-gray-700 rounded">
          <Menu size={20} />
        </button>
      </div>

      <nav className="mt-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 mx-3 rounded-lg text-base transition-colors
              ${isActive ? "bg-blue-600 text-white" : "hover:bg-gray-700"}`
            }
          >
            {item.icon}

            <span
              className={`transition-all duration-200 ${
                open ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
