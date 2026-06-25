import axios from "axios";

const API = "http://localhost:3000/api/quiz";

axios.defaults.withCredentials = true;

export const getQuizzes = async () => {
  const res = await axios.get(`${API}/list`);

  return res.data;
};

export const createQuiz = (data: any) =>
  axios.post(
    "http://localhost:3000/api/quiz/add",

    data,

    {
      withCredentials: true,
    },
  );

export const deleteQuiz = async (id: string) => {
  return axios.delete(`${API}/delete/${id}`);
};

export const toggleQuiz = async (id: string) => {
  return axios.post(`${API}/toggle/${id}`);
};

export const getResults = async (id: string) => {
  return axios.get(`${API}/results/${id}`);
};
