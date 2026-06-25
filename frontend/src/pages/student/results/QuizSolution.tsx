import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { backendUrl } from "../../../conf/backendUrl";

export default function QuizSolution() {
  const { id } = useParams();

  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    loadSolution();
  }, []);

  const loadSolution = async () => {
    const res = await axios.get(`${backendUrl}/api/student/results/${id}`, {
      withCredentials: true,
    });

    setResult(res.data.result);
  };

  if (!result) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Quiz Solutions</h1>

      <div className="space-y-6">
        {result.quiz.questions.map((question: any, index: number) => {
          const answer = result.answers.find(
            (a: any) => a.questionId === question.id,
          );

          const correctOption = question.options.find((o: any) => o.isCorrect);

          const isCorrect = answer?.selectedOptionId === correctOption?.id;

          return (
            <div
              key={question.id}
              className="
                bg-white
                rounded-xl
                shadow
                p-6
                "
            >
              <div className="flex justify-between mb-4">
                <h2 className="font-bold">
                  Q{index + 1}. {question.text}
                </h2>

                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    isCorrect
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {isCorrect ? "Correct" : "Wrong"}
                </span>
              </div>

              <p className="mb-2">
                <strong>Your Answer:</strong>{" "}
                {answer?.selectedOption?.text || answer?.textAnswer || "-"}
              </p>

              <p className="text-green-700">
                <strong>Correct Answer:</strong> {correctOption?.text}
              </p>

              <p className="mt-2 text-gray-500">
                Marks:
                {question.marks}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
