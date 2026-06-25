import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { backendUrl } from "../../../conf/backendUrl";

export default function AttendanceDetail() {
  const { attendanceId } = useParams();

  const [attendance, setAttendance] = useState<any>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAttendance();
  }, []);

  const loadAttendance = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/admin/attendance/details/${attendanceId}`,
        {
          withCredentials: true,
        },
      );

      setAttendance(res.data.attendance);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        Loading...
      </div>
    );
  }

  if (!attendance) {
    return (
      <div className="h-screen flex justify-center items-center">
        Attendance not found
      </div>
    );
  }

  const present = attendance.attendanceRecords.filter(
    (r: any) => r.status === "PRESENT",
  ).length;

  const absent = attendance.attendanceRecords.filter(
    (r: any) => r.status === "ABSENT",
  ).length;

  const late = attendance.attendanceRecords.filter(
    (r: any) => r.status === "LATE",
  ).length;

  const excused = attendance.attendanceRecords.filter(
    (r: any) => r.status === "EXCUSED",
  ).length;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="bg-white rounded-xl shadow border border-gray-200">
        {/* Header */}

        <div className="border-b p-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Attendance Details
          </h1>

          <div className="mt-3 text-gray-600 flex flex-wrap gap-8">
            <span>
              <b>Date:</b> {new Date(attendance.date).toLocaleDateString()}
            </span>

            <span>
              <b>Class:</b> {attendance.class.name} {attendance.class.group}
            </span>

            <span>
              <b>Teacher:</b> {attendance.teacher?.name || "N/A"}
            </span>
          </div>
        </div>

        {/* Summary */}

        <div className="bg-green-50 border-b px-6 py-4">
          <div className="flex flex-wrap gap-8 font-medium">
            <span className="text-green-700">Present: {present}</span>

            <span className="text-red-700">Absent: {absent}</span>

            <span className="text-yellow-700">Late: {late}</span>

            <span className="text-blue-700">Excused: {excused}</span>

            <span className="text-gray-700">
              Total: {attendance.attendanceRecords.length}
            </span>
          </div>
        </div>

        {/* Table */}

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-green-700 text-white">
                <th className="px-5 py-4 text-left">#</th>

                <th className="px-5 py-4 text-left">Student Name</th>

                <th className="px-5 py-4 text-left">Status</th>

                <th className="px-5 py-4 text-left">Note</th>
              </tr>
            </thead>

            <tbody>
              {attendance.attendanceRecords.map(
                (record: any, index: number) => (
                  <tr
                    key={record.id}
                    className={
                      index % 2 === 0
                        ? "bg-green-50 hover:bg-green-100"
                        : "bg-white hover:bg-green-100"
                    }
                  >
                    <td className="px-5 py-4">{index + 1}</td>

                    <td className="px-5 py-4 font-medium">
                      {record.student.name}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold
                        ${
                          record.status === "PRESENT"
                            ? "bg-green-100 text-green-700"
                            : record.status === "ABSENT"
                              ? "bg-red-100 text-red-700"
                              : record.status === "LATE"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {record.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {record.note || "-"}
                    </td>
                  </tr>
                ),
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
