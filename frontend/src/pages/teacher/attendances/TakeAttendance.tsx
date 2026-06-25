import axios from "axios";
import { useEffect, useState } from "react";
import { backendUrl } from "../../../conf/backendUrl";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

type Student = {
  id: string;
  name: string;
};

export default function TakeAttendance() {
  const { classId } = useParams();

  const [students, setStudents] = useState<Student[]>([]);

  const [records, setRecords] = useState<any[]>([]);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const res = await axios.get(
      `${backendUrl}/api/teacher/attendance/class/${classId}/students`,
      {
        withCredentials: true,
      },
    );

    setStudents(res.data.students);

    setRecords(
      res.data.students.map((s: Student) => ({
        studentId: s.id,
        status: "PRESENT",
      })),
    );
  };

  const updateStatus = (
    studentId: string,
    status: string,
  ) => {
    setRecords((prev) =>
      prev.map((r) =>
        r.studentId === studentId
          ? { ...r, status }
          : r,
      ),
    );
  };

  const submitAttendance = async () => {
    try {
      await axios.post(
        `${backendUrl}/api/teacher/attendance/create`,
        {
          classId,
          records,
        },
        {
          withCredentials: true,
        },
      );

      toast.success("Attendance saved");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Failed",
      );
    }
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-8">
          Take Attendance
        </h1>

        <div className="space-y-4">
          {students.map((student) => (
            <div
              key={student.id}
              className="
              flex
              justify-between
              items-center
              border
              p-4
              rounded-lg
              "
            >
              <h3 className="font-semibold">
                {student.name}
              </h3>

              <select
                onChange={(e) =>
                  updateStatus(
                    student.id,
                    e.target.value,
                  )
                }
                className="
                border
                p-2
                rounded
                "
              >
                <option value="PRESENT">
                  Present
                </option>

                <option value="ABSENT">
                  Absent
                </option>

                <option value="LATE">
                  Late
                </option>

                <option value="EXCUSED">
                  Excused
                </option>
              </select>
            </div>
          ))}
        </div>

        <button
          onClick={submitAttendance}
          className="
          mt-8
          bg-green-600
          text-white
          px-8
          py-3
          rounded-lg
          "
        >
          Submit Attendance
        </button>
      </div>
    </div>
  );
}