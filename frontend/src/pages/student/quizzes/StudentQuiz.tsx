import axios from "axios";
import { useEffect, useState } from "react";
import { backendUrl } from "../../../conf/backendUrl";
import { useNavigate } from "react-router-dom";
import { Clock, BookOpen, Search, PlayCircle, X } from "lucide-react";

type Quiz = {
  id: string;
  title: string;
  description: string;
  duration: number;
  maxAttempts: number;

  attemptsUsed: number;
  attemptsLeft: number;

  questions: any[];

  class: {
    name: string;
    group: string;
  };
};

export default function StudentQuiz() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [quizzes, setQuizzes] = useState<Quiz[]>([]);

  const [showModal, setShowModal] = useState(false);

  const [message, setMessage] = useState("");

  /////////////////////////////////////
  // FETCH QUIZZES
  /////////////////////////////////////

  useEffect(() => {
    fetchQuiz();
  }, []);

  const fetchQuiz = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/student/quiz/list`,

        {
          withCredentials: true,
        },
      );

      setQuizzes(res.data.quizzes);
    } finally {
      setLoading(false);
    }
  };

  /////////////////////////////////////
  // SEARCH
  /////////////////////////////////////

  const filtered = quizzes.filter((q) =>
    q.title

      .toLowerCase()

      .includes(search.toLowerCase()),
  );

  /////////////////////////////////////
  // LOADING
  /////////////////////////////////////

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="p-8 min-h-screen bg-gray-50">
      {/* ================= HEADER ================= */}

      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">Available Quizzes</h1>

        <div className="bg-white shadow rounded-xl flex items-center px-4">
          <Search size={18} />

          <input
            placeholder="Search quiz..."
            className="p-3 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* ================= QUIZ GRID ================= */}

      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
        {filtered.map((quiz) => {
          const blocked = quiz.attemptsUsed >= quiz.maxAttempts;

          return (
            <div
              key={quiz.id}
              className="

bg-white

rounded-2xl

shadow

hover:shadow-xl

transition

p-6

"
            >
              {/* TITLE */}

              <div className="flex justify-between">
                <h2 className="text-2xl font-bold">{quiz.title}</h2>

                <span
                  className={
                    blocked
                      ?  "text-red-600 px-3 rounded-2xl"
                      : " text-green-700 px-3 rounded-2xl"
                  }
                >
                  {blocked ? "Closed" : "Open"}
                </span>
              </div>

              {/* DESC */}

              <p className="text-gray-500 mt-2">{quiz.description}</p>

              {/* DETAILS */}

              <div className="space-y-4 mt-6">
                <p className="flex gap-2">
                  <BookOpen size={18} />
                  Questions:
                  {quiz.questions.length}
                </p>

                <p className="flex gap-2">
                  <Clock size={18} />
                  Duration:
                  {quiz.duration}
                  min
                </p>

                <p>
                  Attempts:
                  <span
                    className={
                      blocked
                        ? "text-red-600 font-bold"
                        : "text-green-600 font-bold"
                    }
                  >
                    {" "}
                    {quiz.attemptsUsed}/{quiz.maxAttempts}
                  </span>
                </p>

                <p>
                  Class:
                  <b>
                    {quiz.class.name} {quiz.class.group}
                  </b>
                </p>
              </div>

              {/* BUTTON */}

              {blocked ? (
                <button
                  onClick={() => {
                    setMessage(
                      `You have used all attempts

(${quiz.attemptsUsed}/${quiz.maxAttempts})

for this quiz.`,
                    );

                    setShowModal(true);
                  }}
                  className="

mt-8

w-full

bg-red-100

hover:bg-red-200

text-red-700

p-4

rounded-xl

font-bold

"
                >
                  Attempts Ended
                </button>
              ) : (
                <button
                  onClick={() => navigate(`/student/quiz/${quiz.id}`)}
                  className="

mt-8

w-full

bg-green-600

hover:bg-green-700

text-white

p-4

rounded-xl

font-bold

flex

justify-center

gap-2

"
                >
                  <PlayCircle />
                  Start Quiz
                </button>
              )}
            </div>
          );
        })}
      </div>


      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-105">
            <div className="flex justify-between">
              <h2 className="text-2xl font-bold text-red-600">
                Attempts Exceeded
              </h2>

              <button onClick={() => setShowModal(false)}>
                <X />
              </button>
            </div>

            <p className="text-gray-600 mt-6">{message}</p>

            <button
              onClick={() => setShowModal(false)}
              className="

mt-8

w-full

bg-red-600

hover:bg-red-700

text-white

p-4

rounded-xl

font-bold

"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
