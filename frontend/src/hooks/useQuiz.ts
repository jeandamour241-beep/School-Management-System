import { useEffect, useState } from "react";

import { getQuizzes } from "../services/teacher/quizService";

export default function useQuiz() {
  const [quizzes, setQuizzes] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuiz();
  }, []);

  async function fetchQuiz() {
    try {
      const data = await getQuizzes();

      setQuizzes(data.quizzes);
    } finally {
      setLoading(false);
    }
  }

  return {
    quizzes,
    loading,
    fetchQuiz,
  };
}
