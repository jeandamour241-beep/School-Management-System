import { useState } from "react";
import {
  FaUsers,
  FaChalkboardTeacher,
  FaBook,
  FaBullhorn,
  FaCog,
  FaChartBar,
  FaClipboardList,
  FaUserGraduate,
  FaMoneyBillWave,
  FaCalendarAlt,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaHome,
} from "react-icons/fa";

import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: <FaHome />,
    },
    {
      name: "Students",
      path: "/admin/students",
      icon: <FaUserGraduate />,
    },
    {
      name: "Teachers",
      path: "/admin/teachers",
      icon: <FaChalkboardTeacher />,
    },
    {
      name: "Classes",
      path: "/admin/classes",
      icon: <FaBook />,
    },
    {
      name: "Attendance",
      path: "/admin/attendance",
      icon: <FaClipboardList />,
    },
    {
      name: "Results",
      path: "/admin/results",
      icon: <FaChartBar />,
    },
    {
      name: "Announcements",
      path: "/admin/announcements",
      icon: <FaBullhorn />,
    },
    {
      name: "Timetable",
      path: "/admin/timetable",
      icon: <FaCalendarAlt />,
    },
    {
      name: "Payments",
      path: "/admin/payments",
      icon: <FaMoneyBillWave />,
    },
    {
      name: "Reports",
      path: "/admin/reports",
      icon: <FaUsers />,
    },
    {
      name: "Settings",
      path: "/admin/settings",
      icon: <FaCog />,
    },
  ];

  return (
    <>
      {/* Mobile Topbar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-green-700 text-white flex justify-between items-center px-4 py-4 shadow-lg">
        <h1 className="text-xl font-bold">School Admin</h1>

        <button onClick={() => setOpen(!open)} className="text-2xl">
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`
        fixed top-0 left-0
        h-screen w-72
        bg-green-800 text-white
        shadow-2xl
        flex flex-col
        transition-transform duration-300
        z-40

        ${open ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
      `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-green-700">
          <h1 className="text-3xl font-bold">School Admin</h1>

          <p className="text-sm text-gray-300 mt-1">Management Panel</p>
        </div>

        {/* Scrollable Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-2">
          {links.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={`
              flex items-center gap-4
              px-4 py-3 rounded-xl
              transition-all duration-200

              ${
                location.pathname === item.path
                  ? "bg-white text-green-800 shadow"
                  : "hover:bg-green-700"
              }
            `}
            >
              <span className="text-lg">{item.icon}</span>

              <span>{item.name}</span>
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-green-700 p-4">
          <button
            className="
            w-full
            flex items-center gap-4
            px-4 py-3
            rounded-xl
            bg-red-600
            hover:bg-red-700
            transition
          "
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>

      {/* overlay mobile */}
      {open && (
        <div
          className="
          md:hidden
          fixed inset-0
          bg-black/40
          z-30
        "
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
