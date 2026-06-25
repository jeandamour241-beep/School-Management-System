import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { backendUrl } from "../../../conf/backendUrl";
import { Calendar, Search, Eye } from "lucide-react";

export default function AttendanceDates() {
  const { classId, teacherId } = useParams();

  const navigate = useNavigate();

  const [attendances, setAttendances] = useState<any[]>([]);
  const [searchDate, setSearchDate] = useState("");

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/admin/attendance/class/${classId}/teacher/${teacherId}`,
        {
          withCredentials: true,
        },
      );

      setAttendances(res.data.attendances || []);
    } catch (error) {
      console.error(error);
    }
  };

  const filteredAttendances = useMemo(() => {
    if (!searchDate) return attendances;

    return attendances.filter((attendance) => {
      const date = new Date(attendance.date).toISOString().split("T")[0];

      return date === searchDate;
    });
  }, [attendances, searchDate]);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Attendance Dates</h1>

          <p className="text-gray-500 mt-1">
            Browse attendance history by date
          </p>
        </div>

        {/* SEARCH DATE */}
        <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-xl shadow">
          <Search size={18} />

          <input
            type="date"
            value={searchDate}
            onChange={(e) => setSearchDate(e.target.value)}
            className="outline-none"
          />
        </div>
      </div>

      {/* DATES GRID */}
      {filteredAttendances.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-10 text-center">
          <Calendar size={50} className="mx-auto text-green-600 mb-3" />

          <h2 className="text-xl font-semibold text-gray-700">
            No Attendance Found
          </h2>

          <p className="text-gray-500 mt-2">
            No attendance records match the selected date.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredAttendances.map((attendance) => (
            <div
              key={attendance.id}
              className="
              bg-white
              rounded-2xl
              shadow-sm
              hover:shadow-xl
              transition-all
              border
              border-green-100
              p-6
              "
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="
                  w-12
                  h-12
                  rounded-full
                  bg-green-100
                  flex
                  items-center
                  justify-center
                  "
                >
                  <Calendar size={22} className="text-green-700" />
                </div>

                <div>
                  <h2 className="font-bold text-lg text-gray-800">
                    {new Date(attendance.date).toLocaleDateString()}
                  </h2>

                  <p className="text-sm text-gray-500">Attendance Session</p>
                </div>
              </div>

              <button
                onClick={() =>
                  navigate(`/admin/attendance/details/${attendance.id}`)
                }
                className="
                w-full
                bg-green-600
                hover:bg-green-700
                text-white
                py-3
                rounded-xl
                flex
                items-center
                justify-center
                gap-2
                font-semibold
                "
              >
                <Eye size={18} />
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
