import { Bell, LogOut } from "lucide-react";

const TopNav = () => {
  const handleLogout = () => {
    console.log("Logout...");
  };

  return (
    <nav className="w-full h-16 bg-white10 backdrop-blur-md border-b border-gray-200 px-6 flex items-center justify-end sticky top-0 z-50">

      <div className="flex items-center gap-4">

        {/* Notification */}
        <button className="relative p-2 rounded-full bg-green-100 transition">
          <Bell className="w-6 h-6 animate-bounce" />

          <span className="absolute top-4 -right-1 bg-green-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
            3
          </span>
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg transition"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>

      </div>

    </nav>
  );
};

export default TopNav;