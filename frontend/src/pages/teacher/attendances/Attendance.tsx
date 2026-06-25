import axios from "axios";
import { useEffect, useState } from "react";
import { backendUrl } from "../../../conf/backendUrl";
import { Users } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

type ClassType = {
  id: string;
  name: string;
  group: string;
  students: any[];
};

export default function Attendance() {
  const [classes, setClasses] = useState<ClassType[]>([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    const res = await axios.get(
      `${backendUrl}/api/teacher/attendance/classes`,
      {
        withCredentials: true,
      },
    );

    setClasses(res.data.classes);
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Attendance Management</h1>
        <Link to="/teacher/attendance/history" className="text-blue-500 hover:underline">
          View Attendance History
        </Link>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {classes.map((cls) => (
          <div
            key={cls.id}
            onClick={() => navigate(`/teacher/attendance/${cls.id}`)}
            className="
            bg-white
            rounded-xl
            p-6
            shadow
            cursor-pointer
            hover:shadow-xl
            transition
            "
          >
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-xl">
                {cls.name} {cls.group}
              </h2>

              <Users />
            </div>

            <p className="mt-3 text-gray-500">{cls.students.length} Students</p>
          </div>
        ))}
      </div>
    </div>
  );
}
