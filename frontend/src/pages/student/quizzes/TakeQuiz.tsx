import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { backendUrl } from "../../../conf/backendUrl";
import { toast } from "react-toastify";

type Option = {
  id: string;
  text: string;
};

type Question = {
  id: string;
  text: string;
  type: string;
  marks: number;
  options: Option[];
};

type Quiz = {
  id: string;
  title: string;
  duration: number;
  questions: Question[];
};

export default function TakeQuiz() {
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);

  const [answers, setAnswers] = useState<Record<string, any>>({});

  const [current, setCurrent] = useState(0);

  const [timeLeft, setTimeLeft] = useState(0);

  const [submitted, setSubmitted] = useState(false);

  const [started] = useState(Date.now());

  const { id } = useParams();

  const navigate = useNavigate();

  //////////////////////////////////////////////////////////
  // LOAD QUIZ
  //////////////////////////////////////////////////////////

  useEffect(() => {
    loadQuiz();
  }, []);

  const loadQuiz = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/student/quiz/${id}`, {
        withCredentials: true,
      });

      setQuiz(res.data.quiz);

      setTimeLeft((res.data.quiz.duration || 10) * 60);
    } catch {
      toast.error("Quiz unavailable");
      navigate("/student/quizzes");
    } finally {
      setLoading(false);
    }
  };

  //////////////////////////////////////////////////////////
  // TIMER FORMAT
  //////////////////////////////////////////////////////////

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);

    const minutes = Math.floor((seconds % 3600) / 60);

    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }

    return `${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  //////////////////////////////////////////////////////////
  // SELECT ANSWER
  //////////////////////////////////////////////////////////

  const chooseAnswer = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({
      ...prev,

      [questionId]: {
        questionId,

        selectedOptionId: optionId,
      },
    }));
  };

  //////////////////////////////////////////////////////////
  // SUBMIT
  //////////////////////////////////////////////////////////

  const submitQuiz = async () => {
    if (!quiz || submitted) return;

    setSubmitted(true);

    try {
      const payload = Object.values(answers);

      const timeTaken = Math.floor((Date.now() - started) / 1000);

      const res = await axios.post(
        `${backendUrl}/api/student/quiz/submit/${id}`,
        {
          answers: payload,

          timeTaken,
        },
        {
          withCredentials: true,
        },
      );

      if (document.fullscreenElement) {
        await document.exitFullscreen().catch(() => {});
      }

      toast.success("Quiz submitted");

      navigate(`/student/quiz/result/${res.data.studentQuizId}`);
    } catch {
      setSubmitted(false);

      toast.error("Submit failed");
    }
  };

  //////////////////////////////////////////////////////////
  // TIMER COUNTDOWN
  //////////////////////////////////////////////////////////

  useEffect(() => {
    if (!timeLeft && quiz) {
      submitQuiz();

      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, quiz]);

  //////////////////////////////////////////////////////////
  // FULLSCREEN LOCK
  //////////////////////////////////////////////////////////

  useEffect(() => {
    document.documentElement.requestFullscreen().catch(() => {});

    const handleFullscreen = () => {
      if (!document.fullscreenElement && !submitted) {
        toast.error("Exam terminated. Fullscreen exited.");

        submitQuiz();
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreen);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreen);
    };
  }, [submitted]);

  //////////////////////////////////////////////////////////
  // TAB CHANGE DETECTION
  //////////////////////////////////////////////////////////

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && !submitted) {
        toast.error("Exam terminated. Tab switched.");

        submitQuiz();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [submitted]);

  //////////////////////////////////////////////////////////
  // REFRESH / CLOSE
  //////////////////////////////////////////////////////////

  useEffect(() => {
    const unload = () => {
      if (!submitted) {
        submitQuiz();
      }
    };

    window.addEventListener("beforeunload", unload);

    return () => {
      window.removeEventListener("beforeunload", unload);
    };
  }, [submitted]);

  //////////////////////////////////////////////////////////
  // LOADING
  //////////////////////////////////////////////////////////

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-100">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <p className="font-semibold text-gray-700">Loading Quiz...</p>
        </div>
      </div>
    );
  }

  const question = quiz?.questions[current];

  const answeredCount = Object.keys(answers).length;

  const progress = ((current + 1) / (quiz?.questions.length || 1)) * 100;
  return (
    <div className="h-screen bg-slate-100 flex overflow-hidden">
      {/* LEFT SIDEBAR */}

      <div className="w-80 bg-white border-r flex flex-col">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-slate-800">{quiz?.title}</h1>

          <p className="text-sm text-slate-500 mt-2">
            {answeredCount}/{quiz?.questions.length} Answered
          </p>
        </div>

        <div className="p-5">
          <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-center">
            <p className="text-red-500 text-sm font-medium mb-2">
              Remaining Time
            </p>

            <h2 className="text-3xl font-bold text-red-600">
              {formatTime(timeLeft)}
            </h2>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-5">
          <h3 className="font-semibold mb-4 text-slate-700">Questions</h3>

          <div className="grid grid-cols-4 gap-3">
            {quiz?.questions.map((q, index) => {
              const answered = answers[q.id];

              return (
                <button
                  key={q.id}
                  onClick={() => setCurrent(index)}
                  className={`
                  h-12 rounded-lg font-semibold transition-all

                  ${
                    current === index
                      ? "bg-green-600 text-white"
                      : answered
                        ? "bg-green-100 text-green-700 border border-green-300"
                        : "bg-slate-100 text-slate-700"
                  }
                `}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-5 border-t">
          <button
            onClick={submitQuiz}
            disabled={submitted}
            className="
          w-full
          bg-green-600
          hover:bg-green-700
          text-white
          font-semibold
          py-4
          rounded-xl
          transition-all
          "
          >
            Submit Quiz
          </button>
        </div>
      </div>

      {/* RIGHT CONTENT */}

      <div className="flex-1 overflow-auto">
        {/* HEADER */}

        <div className="bg-white border-b px-10 py-5">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Question {current + 1}
              </h2>

              <p className="text-sm text-slate-500">
                Total Questions: {quiz?.questions.length}
              </p>
            </div>

            <div className="text-right">
              <p className="text-sm text-slate-500">Progress</p>

              <h3 className="font-bold">
                {answeredCount}/{quiz?.questions.length}
              </h3>
            </div>
          </div>

          <div className="w-full bg-slate-200 h-3 rounded-full mt-5">
            <div
              style={{
                width: `${progress}%`,
              }}
              className="
            bg-green-600
            h-3
            rounded-full
            transition-all
            "
            />
          </div>
        </div>

        {/* QUESTION */}

        <div className="max-w-5xl mx-auto p-10">
          <div className="bg-white rounded-2xl shadow-sm p-10">
            <div className="flex justify-between mb-6">
              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-semibold">
                Question {current + 1}
              </span>

              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold">
                {question?.marks} Marks
              </span>
            </div>

            <h2 className="text-2xl font-bold text-slate-800 leading-relaxed mb-10">
              {question?.text}
            </h2>

            <div className="space-y-4">
              {question?.options.map((option) => {
                const selected =
                  answers[question.id]?.selectedOptionId === option.id;

                return (
                  <label
                    key={option.id}
                    className={`
                  flex
                  items-center
                  gap-4
                  p-5
                  rounded-xl
                  border-2
                  cursor-pointer
                  transition-all

                  ${
                    selected
                      ? "border-green-600 bg-green-50"
                      : "border-slate-200 hover:border-green-300 hover:bg-slate-50"
                  }
                  `}
                  >
                    <input
                      type="radio"
                      name={question.id}
                      checked={selected}
                      onChange={() => chooseAnswer(question.id, option.id)}
                      className="w-5 h-5"
                    />

                    <span className="font-medium text-slate-700">
                      {option.text}
                    </span>
                  </label>
                );
              })}
            </div>

            {/* NAVIGATION */}

            <div className="flex justify-between mt-12">
              <button
                disabled={current === 0}
                onClick={() => setCurrent(current - 1)}
                className="
              px-8
              py-3
              rounded-xl
              bg-slate-200
              hover:bg-slate-300
              disabled:opacity-50
              "
              >
                Previous
              </button>

              {current < quiz!.questions.length - 1 ? (
                <button
                  onClick={() => setCurrent(current + 1)}
                  className="
                px-8
                py-3
                rounded-xl
                bg-green-600
                hover:bg-green-700
                text-white
                font-semibold
                "
                >
                  Next Question
                </button>
              ) : (
                <button
                  onClick={submitQuiz}
                  disabled={submitted}
                  className="
                px-8
                py-3
                rounded-xl
                bg-blue-600
                hover:bg-blue-700
                text-white
                font-semibold
                "
                >
                  Finish Exam
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}