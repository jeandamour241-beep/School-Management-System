import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { backendUrl } from "../../../conf/backendUrl";

export default function StudentSolution() {
  const { studentQuizId } = useParams();

  const [data, setData] = useState<any>(null);

  useEffect(() => {
    loadSolution();
  }, []);

  const loadSolution = async () => {
    const res = await axios.get(
      `${backendUrl}/api/student/results/solution/${studentQuizId}`,
      {
        withCredentials: true,
      },
    );

    setData(res.data.result);
  };

  if (!data) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  const totalMarks = data.quiz.questions.reduce(
    (sum: number, q: any) => sum + q.marks,
    0,
  );

  const percent = Math.round((data.score / totalMarks) * 100);

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      {/* HEADER */}

      <div
        className="
        bg-white
        rounded-2xl
        shadow
        p-8
        mb-8
        "
      >
        <h1 className="text-3xl font-bold mb-4">{data.quiz.title}</h1>

        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-green-50 rounded-xl p-4">
            <p className="text-gray-500 text-sm">Score</p>

            <h2 className="text-2xl font-bold text-green-700">
              {data.score}/{totalMarks}
            </h2>
          </div>

          <div className="bg-blue-50 rounded-xl p-4">
            <p className="text-gray-500 text-sm">Percentage</p>

            <h2 className="text-2xl font-bold text-blue-700">{percent}%</h2>
          </div>

          <div className="bg-purple-50 rounded-xl p-4">
            <p className="text-gray-500 text-sm">Time Taken</p>

            <h2 className="text-2xl font-bold text-purple-700">
              {data.timeTaken}s
            </h2>
          </div>

          <div
            className={`
            rounded-xl
            p-4
            ${percent >= 50 ? "bg-green-100" : "bg-red-100"}
          `}
          >
            <p className="text-gray-500 text-sm">Result</p>

            <h2
              className={`
              text-2xl
              font-bold
              ${percent >= 50 ? "text-green-700" : "text-red-700"}
            `}
            >
              {percent >= 50 ? "PASSED" : "FAILED"}
            </h2>
          </div>
        </div>
      </div>

      {/* QUESTIONS */}

      <div className="space-y-6">
        {data.quiz.questions.map((question: any, index: number) => {
          const studentAnswer = data.answers.find(
            (a: any) => a.questionId === question.id,
          );

          return (
            <div
              key={question.id}
              className="
                bg-white
                rounded-2xl
                shadow
                p-8
                "
            >
              <div className="flex justify-between mb-6">
                <h2 className="font-bold text-xl">
                  Q{index + 1}. {question.text}
                </h2>

                <span
                  className="
                    bg-green-100
                    text-green-700
                    px-3
                    py-1
                    rounded-full
                    text-sm
                    "
                >
                  {question.marks} Marks
                </span>
              </div>

              <div className="space-y-3">
                {question.options.map((option: any, optionIndex: number) => {
                  const selected =
                    studentAnswer?.selectedOptionId === option.id;

                  const correct = option.isCorrect;

                  return (
                    <div
                      key={option.id}
                      className={`
                          border
                          rounded-xl
                          p-4
                          flex
                          justify-between
                          items-center

                          ${
                            correct
                              ? "bg-green-50 border-green-500"
                              : selected
                                ? "bg-red-50 border-red-500"
                                : ""
                          }
                        `}
                    >
                      <div>
                        <span className="font-bold mr-3">
                          {String.fromCharCode(65 + optionIndex)}.
                        </span>

                        {option.text}
                      </div>

                      <div className="flex gap-2">
                        {selected && correct && (
                          <span
                            className="
                                  bg-green-600
                                  text-white
                                  px-3
                                  py-1
                                  rounded-full
                                  text-sm
                                  "
                          >
                            Correct
                          </span>
                        )}

                        {selected && !correct && (
                          <span
                            className="
                                  bg-red-600
                                  text-white
                                  px-3
                                  py-1
                                  rounded-full
                                  text-sm
                                  "
                          >
                            Wrong
                          </span>
                        )}

                        {!selected && correct && (
                          <span
                            className="
                                  bg-green-100
                                  text-green-700
                                  px-3
                                  py-1
                                  rounded-full
                                  text-sm
                                  "
                          >
                            Correct Answer
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
