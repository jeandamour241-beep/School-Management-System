import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { backendUrl } from "../../../conf/backendUrl";

export default function AttendanceTeachers() {
  const { classId } = useParams();

  const [teachers, setTeachers] = useState<any[]>([]);

  const navigate = useNavigate();

  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = async () => {
    const res = await axios.get(
      `${backendUrl}/api/admin/attendance/class/${classId}/teachers`,
      {
        withCredentials: true,
      },
    );

    setTeachers(res.data.teachers);
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Teachers</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {teachers.map((teacher) => (
          <div
            key={teacher.id}
            onClick={() =>
              navigate(
                `/admin/attendance/class/${classId}/teacher/${teacher.id}`,
              )
            }
            className="
            bg-white
            p-6
            rounded-xl
            shadow
            cursor-pointer
            hover:shadow-xl
            "
          >
            <h2 className="font-bold text-xl">{teacher.name}</h2>

            <p className="text-gray-500">Records: {teacher._count.attendances}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
