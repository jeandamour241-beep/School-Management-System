import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { backendUrl } from "../../../conf/backendUrl";

export default function ClassQuizzes() {
  const { classId } = useParams();

  const [quizzes, setQuizzes] = useState<any[]>([]);

  const navigate = useNavigate();

  useEffect(() => {
    loadQuizzes();
  }, []);

  const loadQuizzes = async () => {
    const res = await axios.get(
      `${backendUrl}/api/teacher/results/class/${classId}`,
      {
        withCredentials: true,
      },
    );

    setQuizzes(res.data.quizzes);
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Class Quiz Results</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            onClick={() => navigate(`/teacher/results/quiz/${quiz.id}`)}
            className="
            bg-white
            rounded-xl
            shadow
            p-6
            cursor-pointer
            hover:shadow-lg
            transition
            "
          >
            <h2 className="font-bold text-xl">{quiz.title}</h2>

            <p className="text-gray-500 mt-2">
              Attempts:
              {quiz.studentQuizzes.length}
            </p>

            <p className="text-gray-500">
              Total Marks:
              {quiz.totalMarks}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
