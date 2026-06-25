import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { backendUrl } from "../../../conf/backendUrl";
import {
  Trophy,
  Clock,
  Percent,
  BookOpen,
  RotateCcw,
  CheckCircle,
  XCircle,
  Calendar,
} from "lucide-react";

export default function QuizResult() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [result, setResult] = useState<any>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResult();
  }, []);

  const fetchResult = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/student/quiz/results/${id}`,
        {
          withCredentials: true,
        },
      );

      setResult(res.data.result);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-xl">
        Loading result...
      </div>
    );
  }

  if (!result) {
    return (
      <div className="h-screen flex items-center justify-center">
        Result not found
      </div>
    );
  }

  const total = result.quiz.questions.reduce(
    (a: number, q: any) => a + q.marks,
    0,
  );

  const percent = total > 0 ? Math.round((result.score / total) * 100) : 0;

  const passed = percent >= (result.quiz.passingScore || 50);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-3xl w-full max-w-4xl overflow-hidden">
        {/* HEADER */}

        <div
          className={`
p-8
text-white
${passed ? "bg-green-600" : "bg-red-600"}
`}
        >
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold">{result.quiz.title}</h1>

              <p className="opacity-90 mt-2">Exam Result Summary</p>
            </div>

            {passed ? <CheckCircle size={70} /> : <XCircle size={70} />}
          </div>
        </div>

        <div className="p-10">
          {/* SCORE CIRCLE */}

          <div className="flex justify-center mb-10">
            <div
              className="
w-40
h-40
rounded-full
border-[12px]
border-green-500
flex
items-center
justify-center
flex-col
"
            >
              <span className="text-5xl font-bold">{percent}%</span>

              <span className="text-gray-500">Score</span>
            </div>
          </div>

          {/* STATS */}

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-5 rounded-2xl">
              <div className="flex gap-3 items-center">
                <Trophy />

                <h3 className="font-bold">Final Score</h3>
              </div>

              <p className="text-3xl mt-3 font-bold">
                {result.score}/{total}
              </p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl">
              <div className="flex gap-3 items-center">
                <Percent />

                <h3 className="font-bold">Percentage</h3>
              </div>

              <p className="text-3xl mt-3 font-bold">{percent}%</p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl">
              <div className="flex gap-3 items-center">
                <RotateCcw />

                <h3 className="font-bold">Attempt</h3>
              </div>

              <p className="text-3xl mt-3 font-bold">#{result.attemptNumber}</p>
            </div>

            <div className="bg-gray-50 p-5 rounded-2xl">
              <div className="flex gap-3 items-center">
                <Clock />

                <h3 className="font-bold">Time Taken</h3>
              </div>

              <p className="text-3xl mt-3 font-bold">
                {Math.floor(result.timeTaken / 60)}m{result.timeTaken % 60}s
              </p>
            </div>
          </div>

          {/* STATUS */}

          <div className="mt-8">
            <div
              className={`
p-5
rounded-xl
text-center
font-bold
text-xl
${passed ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}
`}
            >
              {passed ? "PASSED ✓" : "FAILED ✗"}
            </div>
          </div>

          {/* DATE */}

          <div className="mt-6 flex gap-2 items-center text-gray-500">
            <Calendar />

            {new Date(result.createdAt).toLocaleString()}
          </div>

          {/* BUTTONS */}

          <div className="mt-10 flex gap-4">
            <button
              onClick={() => navigate("/student/quizzes")}
              className="
flex-1
bg-green-600
hover:bg-green-700
text-white
p-4
rounded-xl
font-bold
"
            >
              <BookOpen className="inline mr-2" />
              Back To Quizzes
            </button>

            <button
              onClick={() => navigate("/student/results")}
              className="
flex-1
bg-gray-200
hover:bg-gray-300
p-4
rounded-xl
font-bold
"
            >
              View All Results
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
