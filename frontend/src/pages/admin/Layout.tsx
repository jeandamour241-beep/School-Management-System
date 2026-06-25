import { Outlet } from "react-router-dom";
import Navbar from "../../components/admin/Navbar";
import { useEffect, useState } from "react";
import LoadingSkeleton from "../../components/admin/LoadingSkeleton";

const AdminLayout = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = "auto"
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingSkeleton />;
  }
  return (
    <div className="">
      <Navbar />
      <main className="md:ml-72 p-6 mt-20 md:mt-0 bg-linear-to-b from-white to-green-200 min-h-screen">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
