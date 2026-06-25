import { useState } from "react";
import { createQuiz } from "../../../services/teacher/quizService";

type Option = {
  text: string;
  isCorrect: boolean;
};

type Question = {
  text: string;

  type: "MULTIPLE_CHOICE" | "TRUE_FALSE" | "SHORT_ANSWER";

  marks: number;

  options: Option[];
};

export default function CreateQuiz() {
  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [duration, setDuration] = useState("");

  const [maxAttempts, setMaxAttempts] = useState("1");

  const [classId, setClassId] = useState("");

  const [questions, setQuestions] = useState<Question[]>([
    {
      text: "",

      type: "MULTIPLE_CHOICE",

      marks: 1,

      options: [
        {
          text: "",

          isCorrect: false,
        },
      ],
    },
  ]);

  function addQuestion() {
    setQuestions([
      ...questions,

      {
        text: "",

        type: "MULTIPLE_CHOICE",

        marks: 1,

        options: [
          {
            text: "",

            isCorrect: false,
          },
        ],
      },
    ]);
  }

  function addOption(qIndex: number) {
    const updated = [...questions];

    updated[qIndex].options.push({
      text: "",

      isCorrect: false,
    });

    setQuestions(updated);
  }

  function updateQuestion<K extends keyof Question>(
    qIndex: number,

    field: K,

    value: Question[K],
  ) {
    const updated = [...questions];
    updated[qIndex][field] = value;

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

  async function submit() {
    try {
      await createQuiz({
        title,

        description,

        classId,

        duration: Number(duration),
        
        maxAttempts: Number(maxAttempts),

        questions,
      });

      alert("Quiz created");

      setTitle("");

      setDescription("");

      setDuration("");

      setQuestions([
        {
          text: "",

          type: "MULTIPLE_CHOICE",

          marks: 1,

          options: [
            {
              text: "",

              isCorrect: false,
            },
          ],
        },
      ]);
    } catch {
      alert("Error");
    }
  }

  return (
    <div
      className="

max-w-5xl
mx-auto

bg-white

p-8

rounded-xl

shadow

"
    >
      <h1
        className="

text-3xl

font-bold

mb-8

"
      >
        Create Quiz
      </h1>

      {/* QUIZ INFO */}

      <div
        className="

grid

md:grid-cols-2

gap-4

mb-8

"
      >
        <input
          placeholder="Quiz title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="

border

p-3

rounded

"
        />

        <input
          placeholder="Class ID"
          value={classId}
          onChange={(e) => setClassId(e.target.value)}
          className="

border

p-3

rounded

"
        />

        <input
          type="number"
          placeholder="Duration (mins)"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="

border

p-3

rounded

"
        />
        <input
          type="number"
          placeholder="Max attempts"
          value={maxAttempts}
          onChange={(e) => setMaxAttempts(e.target.value)}
          className="

border

p-3

rounded

"
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="

border

p-3

rounded

col-span-2

"
        />
      </div>

      {questions.map(
        (
          q,

          qIndex,
        ) => (
          <div
            key={qIndex}
            className="

border

rounded-xl

p-6

mb-8

bg-gray-50

"
          >
            <h2
              className="

font-bold

mb-4

"
            >
              Question
              {qIndex + 1}
            </h2>

            <input
              placeholder="Question"
              value={q.text}
              onChange={(e) =>
                updateQuestion(
                  qIndex,

                  "text",

                  e.target.value,
                )
              }
              className="

w-full

border

p-3

rounded

mb-4

"
            />

            <select
              value={q.type}
              onChange={(e) =>
                updateQuestion(
                  qIndex,

                  "type",

                  e.target.value as
                    | "MULTIPLE_CHOICE"
                    | "TRUE_FALSE"
                    | "SHORT_ANSWER",
                )
              }
              className="

border

p-3

rounded

mb-4

"
            >
              <option>MULTIPLE_CHOICE</option>

              <option>TRUE_FALSE</option>

              <option>SHORT_ANSWER</option>
            </select>

            <input
              type="number"
              placeholder="Marks"
              value={q.marks}
              onChange={(e) =>
                updateQuestion(
                  qIndex,

                  "marks",

                  Number(e.target.value),
                )
              }
              className="

border

p-3

rounded

mb-4

ml-2

"
            />

            {q.options.map(
              (
                option,

                oIndex,
              ) => (
                <div
                  key={oIndex}
                  className="

flex

items-center

gap-3

mb-3

"
                >
                  <input
                    type="radio"
                    name={`correct-${qIndex}`}
                    checked={option.isCorrect}
                    onChange={() => {
                      const updated = [...questions];

                      updated[qIndex].options = updated[qIndex].options.map(
                        (
                          o,

                          idx,
                        ) => ({
                          ...o,

                          isCorrect: idx === oIndex,
                        }),
                      );

                      setQuestions(updated);
                    }}
                  />

                  <span>{String.fromCharCode(65 + oIndex)}.</span>

                  <input
                    value={option.text}
                    onChange={(e) =>
                      updateOption(
                        qIndex,

                        oIndex,

                        e.target.value,
                      )
                    }
                    placeholder="Option"
                    className="

flex-1

border

p-2

rounded

"
                  />
                </div>
              ),
            )}

            <button
              type="button"
              onClick={() => addOption(qIndex)}
              className="

bg-gray-200

px-4

py-2

rounded

"
            >
              + Add Option
            </button>
          </div>
        ),
      )}

      <button
        onClick={addQuestion}
        className="

bg-blue-600

text-white

px-5

py-3

rounded

mr-4

"
      >
        + Add Question
      </button>

      <button
        onClick={submit}
        className="

bg-green-700

text-white

px-6

py-3

rounded

"
      >
        Create Quiz
      </button>
    </div>
  );
}
