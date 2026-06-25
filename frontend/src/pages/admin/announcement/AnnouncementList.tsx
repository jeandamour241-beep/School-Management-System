import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { backendUrl } from "../../../conf/backendUrl";
import { useNavigate } from "react-router-dom";

export default function AnnouncementList() {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/admin/announcement/all`, {
        withCredentials: true,
      });

      setAnnouncements(res.data.announcements || []);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredAnnouncements = useMemo(() => {
    return announcements.filter((item) => {
      const matchSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.message.toLowerCase().includes(search.toLowerCase());

      const matchFilter = filter === "ALL" ? true : item.targetType === filter;

      return matchSearch && matchFilter;
    });
  }, [announcements, search, filter]);

  const total = announcements.length;

  const teacherAnnouncements = announcements.filter(
    (a) => a.targetType === "TEACHERS",
  ).length;

  const classAnnouncements = announcements.filter(
    (a) => a.targetType === "SINGLE_CLASS",
  ).length;

  const allClassesAnnouncements = announcements.filter(
    (a) => a.targetType === "ALL_CLASSES",
  ).length;

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {/* HEADER */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Announcements</h1>

          <p className="text-slate-500 mt-1">
            Manage and monitor all announcements
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/announcements/create")}
          className="
          bg-green-600
          hover:bg-green-700
          text-white
          font-semibold
          px-5
          py-3
          rounded-xl
          shadow
          "
        >
          + Create Announcement
        </button>
      </div>

      {/* STATS */}

      <div className="grid md:grid-cols-4 gap-5 mb-8">
        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500 text-sm">Total Announcements</p>

          <h2 className="text-3xl font-bold text-green-700">{total}</h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500 text-sm">All Classes</p>

          <h2 className="text-3xl font-bold text-blue-700">
            {allClassesAnnouncements}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500 text-sm">Single Classes</p>

          <h2 className="text-3xl font-bold text-amber-600">
            {classAnnouncements}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-gray-500 text-sm">Teachers</p>

          <h2 className="text-3xl font-bold text-purple-700">
            {teacherAnnouncements}
          </h2>
        </div>
      </div>

      {/* FILTERS */}

      <div className="bg-white rounded-xl shadow p-5 mb-8">
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Search announcement..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
            border
            rounded-lg
            px-4
            py-3
            focus:outline-none
            focus:ring-2
            focus:ring-green-500
            "
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="
            border
            rounded-lg
            px-4
            py-3
            focus:outline-none
            focus:ring-2
            focus:ring-green-500
            "
          >
            <option value="ALL">All Targets</option>

            <option value="ALL_CLASSES">All Classes</option>

            <option value="SINGLE_CLASS">Single Class</option>

            <option value="TEACHERS">Teachers</option>
          </select>
        </div>
      </div>

      {/* LIST */}

      {filteredAnnouncements.length === 0 ? (
        <div
          className="
          bg-white
          rounded-xl
          shadow
          p-12
          text-center
          "
        >
          <h2 className="text-xl font-semibold text-gray-600">
            No announcements found
          </h2>

          <p className="text-gray-400 mt-2">
            Try changing filters or create a new announcement.
          </p>
        </div>
      ) : (
        <div className="grid xl:grid-cols-3 lg:grid-cols-2 gap-6">
          {filteredAnnouncements.map((item) => (
            <div
              key={item.id}
              className="
              bg-white
              rounded-2xl
              shadow-sm
              hover:shadow-xl
              transition
              duration-300
              border
              border-slate-100
              overflow-hidden
              "
            >
              <div className="h-2 bg-green-600" />

              <div className="p-6">
                <div className="flex justify-between items-start">
                  <h2 className="font-bold text-xl text-slate-800">
                    {item.title}
                  </h2>

                  <span
                    className={`
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold

                    ${
                      item.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }
                    `}
                  >
                    {item.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <p className="text-slate-600 mt-4 line-clamp-4">
                  {item.message}
                </p>

                <div className="mt-6 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Target</span>

                    <span className="font-medium">
                      {item.targetType.replaceAll("_", " ")}
                    </span>
                  </div>

                  {item.class && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Class</span>

                      <span className="font-medium text-green-700">
                        {item.class.name}-{item.class.group}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span className="text-gray-500">Date</span>

                    <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
