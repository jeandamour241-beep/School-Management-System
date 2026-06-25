import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { backendUrl } from "../../../conf/backendUrl";

export default function QuizResult() {
  const { quizId } = useParams();

  const [results, setResults] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({});

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    const res = await axios.get(
      `${backendUrl}/api/teacher/results/quiz/${quizId}`,
      {
        withCredentials: true,
      },
    );

    setResults(res.data.results);

    setStats({
      totalMarks: res.data.totalMarks,
      average: res.data.average,
      highest: res.data.highest,
      lowest: res.data.lowest,
      passRate: res.data.passRate,
    });
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Quiz Performance Report</h1>

      {/* Statistics */}

      <div className="grid md:grid-cols-5 gap-4 mb-8">
        <div className="bg-green-600 text-white rounded-xl p-5">
          <p>Total Marks</p>
          <h2 className="text-2xl font-bold">{stats.totalMarks}</h2>
        </div>

        <div className="bg-blue-600 text-white rounded-xl p-5">
          <p>Average</p>
          <h2 className="text-2xl font-bold">{stats.average}</h2>
        </div>

        <div className="bg-purple-600 text-white rounded-xl p-5">
          <p>Highest</p>
          <h2 className="text-2xl font-bold">{stats.highest}</h2>
        </div>

        <div className="bg-red-600 text-white rounded-xl p-5">
          <p>Lowest</p>
          <h2 className="text-2xl font-bold">{stats.lowest}</h2>
        </div>

        <div className="bg-orange-600 text-white rounded-xl p-5">
          <p>Pass Rate</p>
          <h2 className="text-2xl font-bold">{stats.passRate}%</h2>
        </div>
      </div>

      {/* Results Table */}

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-green-700 text-white">
              <th className="p-4 text-left">Student</th>

              <th className="p-4 text-left">Score</th>

              <th className="p-4 text-left">Percentage</th>

              <th className="p-4 text-left">Attempts</th>

              <th className="p-4 text-left">Time</th>

              <th className="p-4 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {results.map((result, index) => {
              const percent = Math.round(
                (result.score / stats.totalMarks) * 100,
              );

              return (
                <tr
                  key={result.id}
                  className={index % 2 === 0 ? "bg-green-50" : "bg-white"}
                >
                  <td className="p-4">{result.student.name}</td>

                  <td className="p-4 font-semibold">
                    {result.score}/{stats.totalMarks}
                  </td>

                  <td className="p-4">{percent}%</td>

                  <td className="p-4">{result.attempts}</td>

                  <td className="p-4">
                    {result.timeTaken
                      ? `${Math.floor(result.timeTaken / 60)}m ${
                          result.timeTaken % 60
                        }s`
                      : "-"}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        percent >= 50
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {percent >= 50 ? "PASSED" : "FAILED"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
