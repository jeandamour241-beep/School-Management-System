import axios from "axios";
import { useEffect, useState } from "react";
import { backendUrl } from "../../../conf/backendUrl";
import { useNavigate } from "react-router-dom";

export default function AttendanceHistory() {
  const [classes, setClasses] = useState<any[]>([]);

  const navigate = useNavigate();

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    const res = await axios.get(`${backendUrl}/api/admin/attendance/classes`, {
      withCredentials: true,
    });

    setClasses(res.data.classes);
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Attendance History</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {classes.map((c) => (
          <div
            key={c.id}
            onClick={() => navigate(`/admin/attendance/class/${c.id}`)}
            className="
            bg-white
            rounded-xl
            shadow
            p-6
            cursor-pointer
            hover:shadow-xl
            "
          >
            <h2 className="font-bold text-xl">{c.name}</h2>

            <p>Group {c.group}</p>

            <p className="mt-3 text-blue-600">
              {c._count.attendances} Attendance Records
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
