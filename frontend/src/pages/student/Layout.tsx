import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../../components/student/Navbar";
import { useEffect, useState } from "react";
import LoadingSkeleton from "../../components/admin/LoadingSkeleton";
import TopNav from "../../components/student/TopNavbar";

const StudentLayout = () => {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // 👉 HERE (THIS IS THE RIGHT PLACE)
  const isQuizRoute = location.pathname.includes("/student/take/");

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
      {!isQuizRoute && <Navbar />}

      <main className={`flex-1 ${!isQuizRoute ? "md:ml-72" : ""}`}>
        {!isQuizRoute && (
          <div className="fixed top-0 right-0 md:left-72 left-0 z-50">
            <TopNav />
          </div>
        )}

        <div className={`${!isQuizRoute ? "pt-20 p-6" : "p-0"} min-h-screen`}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default StudentLayout;