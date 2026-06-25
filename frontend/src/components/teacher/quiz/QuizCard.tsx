import { FaTrash, FaEdit, FaChartBar } from "react-icons/fa";

export default function QuizCard({ quiz, deleteFn, toggleFn }: any) {
  return (
    <div
      className="
bg-white
rounded-xl
shadow
p-5
space-y-4
"
    >
      <h2
        className="
font-bold
text-xl
"
      >
        {quiz.title}
      </h2>

      <p>{quiz.description}</p>

      <div>
        Status:
        <span
          className={`
ml-2
px-2
rounded

${quiz.isAvailable ? "bg-green-200" : "bg-red-200"}

`}
        >
          {quiz.isAvailable ? "Available" : "Closed"}
        </span>
      </div>

      <div
        className="
flex gap-3
"
      >
        <button>
          <FaEdit />
        </button>

        <button onClick={() => toggleFn(quiz.id)}>Toggle</button>

        <button onClick={() => deleteFn(quiz.id)}>
          <FaTrash />
        </button>

        <button>
          <FaChartBar />
        </button>
      </div>
    </div>
  );
}
