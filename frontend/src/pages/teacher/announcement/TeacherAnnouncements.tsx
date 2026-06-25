import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { backendUrl } from "../../../conf/backendUrl";
import { Bell, Search, Megaphone, CalendarDays } from "lucide-react";

export default function TeacherAnnouncements() {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const loadAnnouncements = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/teacher/announcements`, {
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
    return new Date(date).toLocaleDateString("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex justify-center items-center">
        <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-8">
      {/* HEADER */}

      <div className="bg-white rounded-2xl shadow-sm border p-6 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div>
            <div className="flex items-center gap-3">
              <Bell size={30} className="text-green-600" />

              <h1 className="text-3xl font-bold text-slate-800">
                Teacher Announcements
              </h1>
            </div>

            <p className="text-gray-500 mt-2">
              Important notices and updates from administration.
            </p>
          </div>

          <div
            className="
            bg-green-50
            border
            border-green-200
            rounded-xl
            px-5
            py-3
            "
          >
            <p className="text-sm text-gray-500">Total Announcements</p>

            <p className="text-2xl font-bold text-green-700">
              {announcements.length}
            </p>
          </div>
        </div>
      </div>

      {/* SEARCH */}

      <div className="bg-white rounded-xl shadow-sm border p-4 mb-8">
        <div className="relative">
          <Search
            size={18}
            className="
            absolute
            left-3
            top-3.5
            text-gray-400
            "
          />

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
        <div
          className="
          bg-white
          rounded-2xl
          border
          shadow-sm
          p-12
          text-center
          "
        >
          <Megaphone
            size={70}
            className="
            mx-auto
            text-gray-300
            "
          />

          <h2 className="text-xl font-semibold mt-5">No Announcements Found</h2>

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
              rounded-2xl
              border-l-4
              border-green-600
              shadow-sm
              hover:shadow-lg
              transition-all
              duration-300
              p-6
              "
            >
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h2
                    className="
                    text-xl
                    font-bold
                    text-slate-800
                    "
                  >
                    {item.title}
                  </h2>

                  <div
                    className="
                    flex
                    items-center
                    gap-2
                    mt-2
                    text-sm
                    text-gray-500
                    "
                  >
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

              <div className="border-t mt-5 pt-5">
                <p
                  className="
                  text-gray-700
                  whitespace-pre-wrap
                  leading-7
                  "
                >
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
