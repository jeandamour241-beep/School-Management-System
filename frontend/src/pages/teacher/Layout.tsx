import { Outlet } from "react-router-dom";
import Navbar from "../../components/teacher/Navbar";
import { useEffect, useState } from "react";
import LoadingSkeleton from "../../components/admin/LoadingSkeleton";
import TopNav from "../../components/teacher/TopNavbar";

const TeacherLayout = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = "auto";
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="flex">
      {/* Sidebar */}
      <Navbar />

      {/* Main */}
      <main className="flex-1 md:ml-72">

        {/* TopNav */}
        <div className="fixed top-0 right-0 md:left-72 left-0 z-50 hidden md:block">
          <TopNav />
        </div>

        {/* Content */}
        <div className="
          pt-20
          p-6
          min-h-screen
          bg-linear-to-b
          from-white
          to-green-200
        ">
          <Outlet />
        </div>

      </main>
    </div>
  );
};

export default TeacherLayout;