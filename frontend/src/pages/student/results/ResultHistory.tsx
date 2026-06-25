import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { backendUrl } from "../../../conf/backendUrl";

export default function ResultHistory() {
  const [results, setResults] = useState<any[]>([]);

  const navigate = useNavigate();

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    const res = await axios.get(`${backendUrl}/api/student/results`, {
      withCredentials: true,
    });

    setResults(res.data.results);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">Quiz Results</h1>

          <p className="text-slate-500 mt-2">
            View all completed quizzes and scores
          </p>
        </div>

        <div className="mt-4 md:mt-0">
          <div className="bg-white shadow rounded-xl px-5 py-3">
            <span className="text-gray-500">Total Results</span>

            <h2 className="text-2xl font-bold text-green-600">
              {results.length}
            </h2>
          </div>
        </div>
      </div>

      {/* RESULTS */}

      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-7">
        {results.map((result) => {
          const totalMarks = result.quiz.questions.reduce(
            (sum: number, q: any) => sum + q.marks,
            0,
          );

          const percentage =
            totalMarks > 0 ? Math.round((result.score / totalMarks) * 100) : 0;

          const passed = percentage >= 50;

          return (
            <div
              key={result.id}
              onClick={() => navigate(`/student/results/solution/${result.id}`)}
              className="
            bg-white
            rounded-3xl
            shadow-sm
            hover:shadow-xl
            transition-all
            duration-300
            cursor-pointer
            border
            border-slate-200
            overflow-hidden
            group
            "
            >
              {/* TOP BAR */}

              <div
                className={`h-2 ${passed ? "bg-green-600" : "bg-red-600"}`}
              />

              <div className="p-6">
                {/* QUIZ TITLE */}

                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="font-bold text-xl text-slate-800">
                      {result.quiz.title}
                    </h2>

                    <p className="text-slate-500 mt-1">Quiz Result</p>
                  </div>

                  <div
                    className={`
                  w-16
                  h-16
                  rounded-full
                  flex
                  items-center
                  justify-center
                  font-bold
                  text-lg
                  ${
                    passed
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }
                  `}
                  >
                    {percentage}%
                  </div>
                </div>

                {/* SCORE */}

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="bg-slate-100 rounded-xl p-4">
                    <p className="text-slate-500 text-sm">Score</p>

                    <h3 className="font-bold text-xl text-slate-800">
                      {result.score}/{totalMarks}
                    </h3>
                  </div>

                  <div className="bg-slate-100 rounded-xl p-4">
                    <p className="text-slate-500 text-sm">Status</p>

                    <h3
                      className={`font-bold ${
                        passed ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {passed ? "PASSED" : "FAILED"}
                    </h3>
                  </div>
                </div>

                {/* DATE */}

                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-500">Submitted</p>

                    <p className="font-medium text-slate-700">
                      {new Date(result.submittedAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div
                    className="
                  text-green-600
                  font-semibold
                  group-hover:translate-x-1
                  transition
                  "
                  >
                    View →
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* EMPTY STATE */}

      {results.length === 0 && (
        <div
          className="
        bg-white
        rounded-3xl
        shadow-sm
        p-16
        text-center
        mt-10
        "
        >
          <div className="text-7xl mb-4">📊</div>

          <h2 className="text-2xl font-bold text-slate-700">No Results Yet</h2>

          <p className="text-slate-500 mt-3">
            Complete quizzes to see your results here.
          </p>
        </div>
      )}
    </div>
  );
}
