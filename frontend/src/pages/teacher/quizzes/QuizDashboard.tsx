import useQuiz from "../../../hooks/useQuiz";

import QuizCard from "../../../components/teacher/quiz/QuizCard";

export default function () {
  const { quizzes, loading } = useQuiz();

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div
        className="
grid
md:grid-cols-4
gap-4
mb-6
"
      >
        <div>Total Quiz</div>

        <div>Published</div>

        <div>Closed</div>

        <div>Submissions</div>
      </div>

      <div
        className="
grid
md:grid-cols-3
gap-5
"
      >
        {quizzes.map((quiz: any) => (
          <QuizCard key={quiz.id} quiz={quiz} />
        ))}
      </div>
    </div>
  );
}
