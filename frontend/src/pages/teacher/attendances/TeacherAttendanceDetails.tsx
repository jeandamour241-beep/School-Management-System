import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { backendUrl } from "../../../conf/backendUrl";

export default function TeacherAttendanceDetails() {
  const { attendanceId } = useParams();

  const [attendance, setAttendance] = useState<any>(null);

  useEffect(() => {
    loadDetails();
  }, []);

  const loadDetails = async () => {
    const res = await axios.get(
      `${backendUrl}/api/teacher/attendance/details/${attendanceId}`,
      {
        withCredentials: true,
      },
    );

    setAttendance(res.data.attendance);
  };

  if (!attendance) {
    return <div className="p-10">Loading...</div>;
  }

  const records = attendance.attendanceRecords;

  const present = records.filter((r: any) => r.status === "PRESENT").length;

  const absent = records.filter((r: any) => r.status === "ABSENT").length;

  const late = records.filter((r: any) => r.status === "LATE").length;

  const excused = records.filter((r: any) => r.status === "EXCUSED").length;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Attendance Details</h1>

      {/* SUMMARY */}

      <div className="grid md:grid-cols-5 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl shadow">
          Total
          <div className="text-3xl font-bold">{records.length}</div>
        </div>

        <div className="bg-green-100 p-5 rounded-xl">
          Present
          <div className="text-3xl font-bold">{present}</div>
        </div>

        <div className="bg-red-100 p-5 rounded-xl">
          Absent
          <div className="text-3xl font-bold">{absent}</div>
        </div>

        <div className="bg-yellow-100 p-5 rounded-xl">
          Late
          <div className="text-3xl font-bold">{late}</div>
        </div>

        <div className="bg-blue-100 p-5 rounded-xl">
          Excused
          <div className="text-3xl font-bold">{excused}</div>
        </div>
      </div>

      {/* TABLE */}

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-green-700 text-white">
            <tr>
              <th className="p-4 text-left">Student</th>

              <th className="p-4 text-left">Status</th>

              <th className="p-4 text-left">Note</th>
            </tr>
          </thead>

          <tbody>
            {records.map((record: any, index: number) => (
              <tr
                key={record.id}
                className={index % 2 === 0 ? "bg-green-50" : "bg-white"}
              >
                <td className="p-4">{record.student.name}</td>

                <td className="p-4">{record.status}</td>

                <td className="p-4">{record.note || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
