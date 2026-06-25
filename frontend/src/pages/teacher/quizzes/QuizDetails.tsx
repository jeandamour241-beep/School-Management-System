import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Clock, CheckCircle, BookOpen, Award } from "lucide-react";
import { backendUrl } from "../../../conf/backendUrl";

interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
}

interface Question {
  id: string;
  text: string;
  marks: number;
  options: Option[];
}

interface Quiz {
  id: string;
  title: string;
  description: string;
  duration: number;
  passingScore: number;
  class: {
    name: string;
    group: string;
  };
  questions: Question[];
}

const QuizDetails = () => {
  const { id } = useParams();

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuiz();
  }, []);

  const fetchQuiz = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/quiz/list/${id}`, {
        withCredentials: true,
      });

      setQuiz(res.data.quiz);
    } catch {
      console.log("error");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-green-600"></div>
    </div>;
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}

      <div className="bg-white rounded-2xl shadow p-6 mb-8">
        <h1 className="text-3xl font-bold">{quiz?.title}</h1>

        <p className="text-gray-500 mt-2">{quiz?.description}</p>

        <div className="flex gap-6 mt-6 flex-wrap">
          <div className="flex items-center gap-2">
            <BookOpen size={18} />
            Class:
            <b>
              {quiz?.class.name}({quiz?.class.group})
            </b>
          </div>

          <div className="flex items-center gap-2">
            <Clock size={18} />
            {quiz?.duration} mins
          </div>

          <div className="flex items-center gap-2">
            <Award size={18} />
            Pass:
            {quiz?.passingScore}%
          </div>

          <div>
            Questions:
            <b>{quiz?.questions.length}</b>
          </div>
        </div>
      </div>

      {/* Questions */}

      <div className="space-y-6">
        {quiz?.questions.map((question, index) => (
          <div key={question.id} className="bg-white rounded-2xl shadow p-6">
            <div className="flex justify-between">
              <h2 className="font-semibold text-lg">
                {index + 1}.{question.text}
              </h2>

              <span className="bg-blue-100 px-3 py-1 rounded-full text-sm">
                {question.marks} marks
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {question.options.map((option, idx) => (
                <div
                  key={option.id}
                  className={`border rounded-xl p-4 flex items-center justify-between

${option.isCorrect ? "bg-green-50 border-green-500" : "bg-gray-50"}
`}
                >
                  <div>
                    {String.fromCharCode(65 + idx)}. {option.text}
                  </div>

                  {option.isCorrect && (
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle size={18} />
                      Correct
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizDetails;