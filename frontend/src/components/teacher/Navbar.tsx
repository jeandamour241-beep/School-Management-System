import { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaClipboardList,
  FaBook,
  FaCalendarAlt,
  FaBullhorn,
  FaChartBar,
  FaCog,
  FaFileAlt,
  FaCheckCircle,
  FaUserGraduate,
} from "react-icons/fa";

import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    {
      name: "Dashboard",
      path: "/teacher/dashboard",
      icon: <FaHome />,
    },

    {
      name: "My Quizzes",
      path: "/teacher/quizzes",
      icon: <FaBook />,
    },

    {
      name: "Test & Quizzes",
      path: "/teacher/quizzes/create",
      icon: <FaFileAlt />,
    },

    {
      name: "Student Scores",
      path: "/teacher/results/classes",
      icon: <FaChartBar />,
    },

    {
      name: "Student Answers",
      path: "/teacher/answers",
      icon: <FaCheckCircle />,
    },

    {
      name: "Students",
      path: "/teacher/students",
      icon: <FaUserGraduate />,
    },

    {
      name: "Attendance",
      path: "/teacher/attendance",
      icon: <FaClipboardList />,
    },

    {
      name: "Timetable",
      path: "/teacher/timetable",
      icon: <FaCalendarAlt />,
    },

    {
      name: "Announcements",
      path: "/teacher/announcements",
      icon: <FaBullhorn />,
    },

    {
      name: "Settings",
      path: "/teacher/settings",
      icon: <FaCog />,
    },
  ];

  return (
    <>
      {/* mobile topbar */}

      <div
        className="
          z-50 flex
          px-4 py-4
          text-white
          bg-green-700
          shadow-lg
          fixed top-0 left-0 right-0 justify-between items-center
          md:hidden
        "
      >
        <h1
          className="
            text-xl font-bold
          "
        >
          Teacher Portal
        </h1>

        <button
          onClick={() => setOpen(!open)}
          className="
            text-2xl
          "
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* sidebar */}

      <aside
        className={`
          flex flex-col z-40
          h-screen w-72
          text-white
          bg-green-800
          shadow-2xl transition-transform
          fixed top-0 left-0 duration-300
          md:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* logo */}

        <div
          className="
            p-6
            border-b border-green-700
          "
        >
          <h1
            className="
              text-3xl font-bold
            "
          >
            Teacher Portal
          </h1>

          <p
            className="
              mt-1
              text-sm text-gray-300
            "
          >
            Teaching Dashboard
          </p>
        </div>

        {/* links */}

        <nav
          className="
            flex-1 overflow-y-auto
            px-3 py-5 space-y-2
          "
        >
          {links.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={`
                flex
                px-4 py-3
                rounded-xl
                items-center gap-4 transition
                ${
                  location.pathname === item.path
                    ? "bg-white text-green-800 shadow"
                    : "hover:bg-green-700"
                }
              `}
            >
              <span
                className="
                  text-lg
                "
              >
                {item.icon}
              </span>

              <span>{item.name}</span>
            </Link>
          ))}
        </nav>

        {/* footer */}
      </aside>

      {/* overlay */}

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="
            z-30
            bg-black/40
            fixed inset-0
            md:hidden
          "
        />
      )}
    </>
  );
}
