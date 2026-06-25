import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { backendUrl } from "../../../conf/backendUrl";
import { Bell, Search, CalendarDays, Megaphone } from "lucide-react";

export default function StudentAnnouncements() {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const loadAnnouncements = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/student/announcements`, {
        withCredentials: true,
      });

      setAnnouncements(res.data.announcements || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredAnnouncements = useMemo(() => {
    return announcements.filter(
      (item) =>
        item.title?.toLowerCase().includes(search.toLowerCase()) ||
        item.message?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [announcements, search]);

  const formatDate = (date: string) => {
    const d = new Date(date);

    return d.toLocaleDateString("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[70vh]">
        <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 bg-slate-50 min-h-screen">
      {/* HEADER */}

      <div className="bg-white rounded-2xl shadow-sm border p-6 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div>
            <div className="flex items-center gap-3">
              <Bell className="text-green-600" size={30} />

              <h1 className="text-3xl font-bold text-slate-800">
                Announcements
              </h1>
            </div>

            <p className="text-gray-500 mt-2">
              View all school announcements and updates.
            </p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl px-5 py-3">
            <p className="text-sm text-gray-500">Total Announcements</p>

            <p className="font-bold text-2xl text-green-700">
              {announcements.length}
            </p>
          </div>
        </div>
      </div>

      {/* SEARCH */}

      <div className="bg-white rounded-xl shadow-sm border p-4 mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />

          <input
            type="text"
            placeholder="Search announcements..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
            w-full
            border
            rounded-lg
            pl-10
            pr-4
            py-3
            focus:ring-2
            focus:ring-green-500
            outline-none
            "
          />
        </div>
      </div>

      {/* EMPTY STATE */}

      {filteredAnnouncements.length === 0 ? (
        <div className="bg-white rounded-2xl border shadow-sm p-12 text-center">
          <Megaphone size={70} className="mx-auto text-gray-300" />

          <h2 className="text-xl font-semibold mt-5">No announcements found</h2>

          <p className="text-gray-500 mt-2">
            There are currently no announcements available.
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredAnnouncements.map((item) => (
            <div
              key={item.id}
              className="
              bg-white
              border-l-4
              border-green-600
              rounded-2xl
              shadow-sm
              hover:shadow-lg
              transition-all
              duration-300
              p-6
              "
            >
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h2 className="font-bold text-xl text-slate-800">
                    {item.title}
                  </h2>

                  <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                    <CalendarDays size={15} />

                    {formatDate(item.createdAt)}
                  </div>
                </div>

                <span
                  className="
                  bg-green-100
                  text-green-700
                  text-xs
                  font-semibold
                  px-3
                  py-1
                  rounded-full
                  "
                >
                  Announcement
                </span>
              </div>

              <div className="mt-5 border-t pt-5">
                <p className="text-gray-700 leading-7 whitespace-pre-wrap">
                  {item.message}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
