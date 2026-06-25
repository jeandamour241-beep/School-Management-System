// src/pages/Login.tsx

import axios from "axios";
import { useState } from "react";
import { backendUrl } from "../../conf/backendUrl";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function LoginAdmin() {
  const [formData, setFormData] = useState({
    reg_id: "",
    password: "",
    role: "ADMIN"
  });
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

    axios.defaults.withCredentials = true;

    try {
      const res = await axios.post(`${backendUrl}/api/auth/login`, formData);

      if (res.data.success) {
        toast.success(res.data.message);

        navigate('/admin/dashboard');
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Login failed");
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-green-200 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-700">School Admin Login</h1>

          <p className="text-gray-500 mt-2">Admin Login with your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-black">
              Name
            </label>

            <input
              type="text"
              name="reg_id"
              placeholder="Enter your name"
              value={formData.reg_id}
              onChange={handleChange}
              className="w-full border-2 border-green-600 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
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
              className="w-full border-2 border-green-600 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3 rounded-xl transition duration-300"
          >
            LOGIN
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          © 2026 School Management System
        </div>
      </div>
    </div>
  );
}
