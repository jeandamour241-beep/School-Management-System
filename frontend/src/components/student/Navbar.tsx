import axios from "axios";
import { useEffect, useState } from "react";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaClipboardList,
  FaCalendarAlt,
  FaBullhorn,
  FaCog,
  FaChartBar,
  FaUserGraduate,
  FaFileAlt,
} from "react-icons/fa";

import { Link, useLocation } from "react-router-dom";
import { backendUrl } from "../../conf/backendUrl";

export default function StudentNavbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const [studentName, setStudentName] = useState("");

  const links = [
    {
      name: "Dashboard",
      path: "/student/dashboard",
      icon: <FaHome />,
    },

    {
      name: "Test & Quizzes",
      path: "/student/quizzes",
      icon: <FaFileAlt />,
    },

    {
      name: "Results",
      path: "/student/results",
      icon: <FaChartBar />,
    },

    {
      name: "Attendance",
      path: "/student/attendance",
      icon: <FaClipboardList />,
    },

    {
      name: "Timetable",
      path: "/student/timetable",
      icon: <FaCalendarAlt />,
    },

    {
      name: "Announcements",
      path: "/student/announcements",
      icon: <FaBullhorn />,
    },

    {
      name: "Profile",
      path: "/student/profile",
      icon: <FaUserGraduate />,
    },

    {
      name: "Settings",
      path: "/student/settings",
      icon: <FaCog />,
    },
  ];

  useEffect(() => {
    const nameHandler = async () => {
      try {
        const res = await axios.get(`${backendUrl}/api/student/check-is-auth`);
        if (res.data.success) {
          setStudentName(res.data.studentName);
          console.log("Student name fetched successfully:", res.data.studentName);
        }
      } catch(error){
          console.error("Error fetching student name:", error);
      }
    };

    nameHandler();
  }, []);

  return (
    <>
      {/* Mobile Topbar */}

      <div
        className="
          fixed top-0 left-0 right-0
          z-50
          flex justify-between items-center
          px-5 py-4
          bg-green-700
          text-white
          shadow-lg
          md:hidden
        "
      >
        <h1 className="text-xl font-bold">Student Portal</h1>

        <button onClick={() => setOpen(!open)} className="text-2xl">
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Sidebar */}

      <aside
        className={`
          fixed top-0 left-0
          z-40
          h-screen w-72
          bg-green-800
          text-white
          shadow-2xl
          flex flex-col
          transition-transform duration-300
          md:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}

        <div className="p-6 border-b border-green-700">
          <h1 className="text-3xl font-bold">Student Portal</h1>

          <p className="text-sm text-green-200 mt-1 flex items-end gap-1"><span className=" text-3xl">👋🏽</span> {studentName}</p>
        </div>

        {/* Navigation */}

        <nav
          className="
            flex-1
            overflow-y-auto
            px-3 py-5
            space-y-2
          "
        >
          {links.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={`
                flex items-center
                gap-4
                px-4 py-3
                rounded-xl
                transition-all
                duration-200

                ${
                  location.pathname === item.path
                    ? "bg-white text-green-800 shadow-md"
                    : "hover:bg-green-700 hover:translate-x-1"
                }
              `}
            >
              <span className="text-lg">{item.icon}</span>

              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

        {/* Footer */}

        <div
          className="
            p-5
            border-t border-green-700
            text-center
            text-sm
            text-green-200
          "
        >
          Student Management System
        </div>
      </aside>

      {/* Overlay Mobile */}

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="
            fixed inset-0
            bg-black/40
            z-30
            md:hidden
          "
        />
      )}
    </>
  );
}
