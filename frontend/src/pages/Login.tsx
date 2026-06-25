import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { backendUrl } from "../conf/backendUrl";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({
    reg_id: "",
    password: "",
    role: "STUDENT",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    axios.defaults.withCredentials = true;

    try {
      const res = await axios.post(`${backendUrl}/api/auth/login`, formData);

      if (res.data.success) {
        toast.success(res.data.message);
        navigate(
          res.data.role === "STUDENT"
            ? "/student/dashboard"
            : "/teacher/dashboard",
        );
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Login failed");
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-green-200 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-600">School Login</h1>

          <p className="text-gray-500 mt-2">Login with your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-black">
              ID
            </label>

            <input
              type="text"
              name="reg_id"
              placeholder="Enter your name"
              value={formData.reg_id}
              onChange={handleChange}
              className="w-full border-2 border-green-500 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-black">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border-2 border-green-500 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Role */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={formData.role === "TEACHER"}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  role: e.target.checked ? "TEACHER" : "STUDENT",
                })
              }
              className="w-5 h-5 accent-green-600"
            />

            <p>I'm in staff</p>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition duration-300"
          >
            {
              loading ? (
                <div className="flex items-center justify-center gap-3">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <p className="text-white">Wait</p>
                </div>
              ) : (
                "LOGIN"
              )
            }
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          © 2026 School Management System
        </div>
      </div>
    </div>
  );
}
