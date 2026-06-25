import axios from "axios";
import { useEffect, useState } from "react";
import { backendUrl } from "../../../conf/backendUrl";
import { useNavigate, useParams } from "react-router-dom";
import {
  AlertTriangle,
  Clock,
  BookOpen,
  ShieldAlert,
  PlayCircle,
} from "lucide-react";

type Quiz = {
  id: string;
  title: string;
  description: string;
  duration: number;
  maxAttempts: number;

  questions: any[];

  attempts: number;

  startDate: string;

  endDate: string;
};

export default function QuizInstructions() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [quiz, setQuiz] = useState<Quiz | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuiz();
  }, []);

  const loadQuiz = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/student/quiz/${id}`,

        {
          withCredentials: true,
        },
      );

      setQuiz({
        ...res.data.quiz,

        attempts: res.data.attempts,
      });
    } catch {
      navigate("/student/quizzes");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div
        className="
h-screen
flex
justify-center
items-center
text-2xl
"
      >
        Loading...
      </div>
    );
  }

  return (
    <div
      className="
min-h-screen
bg-gray-100
flex
justify-center
items-center
p-6
"
    >
      <div
        className="
bg-white
max-w-4xl
w-full
rounded-3xl
shadow-xl
p-10
"
      >
        <h1
          className="
text-4xl
font-bold
mb-5
"
        >
          {quiz?.title}
        </h1>

        <p
          className="
text-gray-600
mb-8
"
        >
          {quiz?.description}
        </p>

        <div
          className="
grid
md:grid-cols-3
gap-6
mb-8
"
        >
          <div
            className="
bg-gray-50
rounded-xl
p-5
"
          >
            <Clock />

            <p>Duration</p>

            <h3>
              {quiz?.duration}
              min
            </h3>
          </div>

          <div
            className="
bg-gray-50
rounded-xl
p-5
"
          >
            <BookOpen />

            <p>Questions</p>

            <h3>{quiz?.questions.length}</h3>
          </div>

          <div
            className="
bg-gray-50
rounded-xl
p-5
"
          >
            <ShieldAlert />

            <p>Attempts</p>

            <h3>
              {quiz?.attempts}/{quiz?.maxAttempts}
            </h3>
          </div>
        </div>

        <div
          className="
bg-red-50
border
border-red-300
rounded-xl
p-6
space-y-4
"
        >
          <h2
            className="
font-bold
text-xl
flex
gap-2
items-center
"
          >
            <AlertTriangle />
            Exam Rules
          </h2>

          <ul
            className="
space-y-3
text-gray-700
"
          >
            <li>❌ Changing tab → auto submit</li>

            <li>❌ Refresh page → auto submit</li>

            <li>❌ Close browser → auto submit</li>

            <li>❌ Exit fullscreen → auto submit</li>

            <li>❌ Back button → auto submit</li>

            <li>⏰ Timer end → auto submit</li>

            <li>✅ Stable internet required</li>

            <li>✅ Read all questions carefully</li>
          </ul>
        </div>

        <div
          className="
mt-10
flex
justify-end
"
        >
          <button
            onClick={() => navigate(`/student/take/${id}`)}
            className="
bg-green-600
hover:bg-green-700
text-white
px-8
py-4
rounded-xl
font-bold
flex
items-center
gap-3
"
          >
            <PlayCircle />
            Start Exam
          </button>
        </div>
      </div>
    </div>
  );
}
