export default function QuestionBuilder({ questions, setQuestions }: any) {
  function addQuestion() {
    setQuestions([
      ...questions,

      {
        text: "",

        type: "MCQ",

        options: [
          {
            text: "",
            isCorrect: false,
          },
        ],
      },
    ]);
  }

  function updateQuestion(index: number, value: string) {
    const updated = [...questions];

    updated[index].text = value;

    setQuestions(updated);
  }

  function updateOption(
    qIndex: number,

    oIndex: number,

    value: string,
  ) {
    const updated = [...questions];

    updated[qIndex].options[oIndex].text = value;

    setQuestions(updated);
  }

  return (
    <div>
      <button
        type="button"
        onClick={addQuestion}
        className="
bg-green-700
text-white
px-4
py-2
rounded
mb-4
"
      >
        Add Question
      </button>

      {questions.map((q: any, i: number) => (
        <div
          key={i}
          className="
border
p-4
rounded
mb-4
"
        >
          <input
            value={q.text}
            onChange={(e) =>
              updateQuestion(
                i,

                e.target.value,
              )
            }
            placeholder="Question"
            className="
border
w-full
p-2
mb-3
rounded
"
          />

          {q.options.map(
            (
              option: any,

              idx: number,
            ) => (
              <input
                key={idx}
                value={option.text}
                onChange={(e) =>
                  updateOption(
                    i,

                    idx,

                    e.target.value,
                  )
                }
                placeholder="Option"
                className="
border
w-full
p-2
mb-2
rounded
"
              />
            ),
          )}
        </div>
      ))}
    </div>
  );
}
