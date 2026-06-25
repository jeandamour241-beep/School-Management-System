import { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../../../conf/backendUrl";
import { toast } from "react-toastify";

import {
  FaTrash,
  FaSearch,
  FaChartBar,
  FaCheckCircle,
  FaClock,
  FaUsers,
  FaEye,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

type Quiz = {
  id: string;

  title: string;

  description: string;

  createdAt: string;

  isAvailable: boolean;

  class: {
    name: string;
    group: string;
  };

  questions: any[];

  studentQuizzes: any[];
};

export default function QuizControl() {
  const [loading, setLoading] = useState(true);

  const [quizzes, setQuizzes] = useState<Quiz[]>([]);

  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  axios.defaults.withCredentials = true;

  const fetchQuizzes = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/quiz/list`);

      setQuizzes(res.data.quizzes);
    } catch {
      toast.error("Load failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const deleteQuiz = async (id: string) => {
    if (!confirm("Delete quiz?")) return;

    try {
      await axios.delete(`${backendUrl}/api/quiz/delete/${id}`);

      toast.success("Deleted");

      fetchQuizzes();
    } catch {
      toast.error("Delete failed");
    }
  };

  const publishQuiz = async (id: string) => {
    try {
      await axios.post(`${backendUrl}/api/quiz/toggle/${id}`);

      toast.success("Updated");

      fetchQuizzes();
    } catch {
      toast.error("Failed");
    }
  };

  if (loading) {
    return (
      <div
        className="
grid
md:grid-cols-3
gap-6
"
      >
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="
h-56
bg-gray-300
animate-pulse
rounded-2xl
"
          />
        ))}
      </div>
    );
  }

  const published = quizzes.filter((q) => q.isAvailable).length;

  return (
    <div className="p-8">
      <h1
        className="
text-4xl
font-bold
mb-8
"
      >
        Quiz Control
      </h1>

      {/* STATS */}

      <div
        className="
grid
md:grid-cols-4
gap-6
mb-10
"
      >
        <div
          className="
bg-white
shadow
rounded-2xl
p-6
"
        >
          <FaChartBar
            className="
text-4xl
text-blue-600
mb-3
"
          />

          <h2>Total Quizzes</h2>

          <p
            className="
text-3xl
font-bold
"
          >
            {quizzes.length}
          </p>
        </div>

        <div
          className="
bg-white
shadow
rounded-2xl
p-6
"
        >
          <FaCheckCircle
            className="
text-4xl
text-green-600
mb-3
"
          />

          <p>Published</p>

          <h2
            className="
text-3xl
font-bold
"
          >
            {published}
          </h2>
        </div>

        <div
          className="
bg-white
shadow
rounded-2xl
p-6
"
        >
          <FaUsers
            className="
text-4xl
text-purple-600
mb-3
"
          />

          <p>Submissions</p>

          <h2
            className="
text-3xl
font-bold
"
          >
            {quizzes.reduce(
              (a, b) => a + b.studentQuizzes.length,

              0,
            )}
          </h2>
        </div>

        <div
          className="
bg-white
shadow
rounded-2xl
p-6
"
        >
          <FaClock
            className="
text-4xl
text-orange-600
mb-3
"
          />

          <p>Draft</p>

          <h2
            className="
text-3xl
font-bold
"
          >
            {quizzes.length - published}
          </h2>
        </div>
      </div>

      {/* SEARCH */}

      <div
        className="
bg-white
rounded-xl
shadow
p-4

flex
gap-3

mb-8
"
      >
        <FaSearch />

        <input
          placeholder="
Search quiz
"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
outline-none
w-full
"
        />
      </div>

      {/* QUIZ CARDS */}

      <div
        className="
grid
md:grid-cols-3
gap-6
"
      >
        {quizzes

          .filter((q) =>
            q.title

              .toLowerCase()

              .includes(search.toLowerCase()),
          )

          .map((quiz) => (
            <div
              key={quiz.id}
              className="
bg-white
rounded-2xl
shadow-lg
p-6

hover:
scale-105

transition
"
            >
              <div
                className="
flex
justify-between
mb-4
"
              >
                <h2
                  className="
text-2xl
font-bold
"
                >
                  {quiz.title}
                </h2>

                <span
                  className={
                    quiz.isAvailable
                      ? " text-green-700 px-3 py-1"
                      : " text-red-700 px-3 py-1 "
                  }
                >
                  {quiz.isAvailable ? "Published" : "Draft"}
                </span>
              </div>

              <p
                className="
text-gray-500
mb-2
"
              >
                Class: {quiz.class.name}-{quiz.class.group}
              </p>

              <p>
                Questions: <b>{quiz.questions.length}</b>
              </p>

              <p>
                Attempts: <b>{quiz.studentQuizzes.length}</b>
              </p>

              <p
                className="
text-sm
text-gray-400
mt-2
"
              >
                Created: {new Date(quiz.createdAt).toLocaleDateString()}
              </p>

              <div
                className="
grid
grid-cols-3
gap-3

mt-6
"
              >
                <button
                  onClick={() => publishQuiz(quiz.id)}
                  className={
                    quiz.isAvailable
                      ? "bg-yellow-500 text-white p-3 rounded"
                      : "bg-green-600 text-white p-3 rounded"
                  }
                >
                  {quiz.isAvailable ? "Hide" : "Publish"}
                </button>

                <button
                  onClick={() =>
                    navigate(`/teacher/quizzes/${quiz.id}`)
                  }
                  className="
bg-blue-600
text-white
p-3
rounded
"
                >
                  <FaEye />
                </button>

                <button
                  onClick={() => deleteQuiz(quiz.id)}
                  className="
bg-red-600
text-white
p-3
rounded
"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
