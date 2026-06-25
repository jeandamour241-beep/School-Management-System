import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { backendUrl } from "../../../conf/backendUrl";

export default function ResultClasses() {
  const [classes, setClasses] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    const res = await axios.get(`${backendUrl}/api/teacher/results/classes`, {
      withCredentials: true,
    });

    setClasses(res.data.classes);
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Quiz Result History</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {classes.map((cls) => (
          <div
            key={cls.id}
            onClick={() => navigate(`/teacher/results/class/${cls.id}`)}
            className="
            bg-white
            rounded-xl
            shadow
            p-6
            cursor-pointer
            hover:shadow-lg
            transition
            border-l-4
            border-green-600
            "
          >
            <h2 className="font-bold text-xl">{cls.name}</h2>

            <p className="text-gray-500">Group {cls.group}</p>

            <p className="mt-3 text-green-700 font-semibold">
              {cls.quizzes.length} Quiz(es)
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
