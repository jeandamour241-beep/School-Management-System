import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { backendUrl } from "../../../conf/backendUrl";
import { Search, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TeacherAttendanceHistory() {
  const navigate = useNavigate();

  const [attendances, setAttendances] = useState<any[]>([]);

  const [search, setSearch] = useState("");

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/teacher/attendance/history`,
        {
          withCredentials: true,
        },
      );

      setAttendances(res.data.attendances);
    } catch (error) {
      console.log(error);
    }
  };

  const filtered = useMemo(() => {
    return attendances.filter((attendance) =>
      attendance.class.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [attendances, search]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* HEADER */}

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Attendance History</h1>

          <p className="text-gray-500">
            View all attendance records you created
          </p>
        </div>

        <div className="bg-white rounded-xl shadow px-4 py-3 flex items-center gap-3">
          <Search size={18} />

          <input
            placeholder="Search class..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="outline-none"
          />
        </div>
      </div>

      {/* CARDS */}

      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
        {filtered.map((attendance) => {
          const present = attendance.attendanceRecords.filter(
            (r: any) => r.status === "PRESENT",
          ).length;

          const absent = attendance.attendanceRecords.filter(
            (r: any) => r.status === "ABSENT",
          ).length;

          return (
            <div
              key={attendance.id}
              className="
              bg-white
              rounded-2xl
              shadow-sm
              hover:shadow-xl
              transition
              border
              border-green-100
              p-6
              "
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="
                  h-12
                  w-12
                  rounded-full
                  bg-green-100
                  flex
                  items-center
                  justify-center
                  "
                >
                  <Users size={22} className="text-green-700" />
                </div>

                <div>
                  <h2 className="font-bold text-lg">{attendance.class.name}</h2>

                  <p className="text-gray-500 text-sm">
                    Group {attendance.class.group}
                  </p>
                </div>
              </div>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between">
                  <span>Date</span>

                  <span className="font-medium">
                    {new Date(attendance.date).toLocaleDateString()}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Present</span>

                  <span className="font-bold text-green-700">{present}</span>
                </div>

                <div className="flex justify-between">
                  <span>Absent</span>

                  <span className="font-bold text-red-600">{absent}</span>
                </div>
              </div>

              <button
                onClick={() =>
                  navigate(`/teacher/attendance/details/${attendance.id}`)
                }
                className="
                w-full
                bg-green-600
                hover:bg-green-700
                text-white
                py-3
                rounded-xl
                font-semibold
                "
              >
                View Details
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
