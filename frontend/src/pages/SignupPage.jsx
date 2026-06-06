import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api/client";

const roleOptions = ["HR", "ACCOUNTS", "HYDERABAD", "ADMIN"];

function SignupPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    role: "HR",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("auth/register/", formData);
      const loginResponse = await api.post("auth/login/", {
        email: formData.email,
        password: formData.password,
      });
      localStorage.setItem("accessToken", loginResponse.data.access);
      navigate("/dashboard");
    } catch (err) {
      const responseData = err.response?.data;
      const detail =
        responseData?.detail ||
        responseData?.email?.[0] ||
        responseData?.password?.[0] ||
        responseData?.role?.[0] ||
        "Signup failed. Please check your inputs.";
      setError(detail);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white/90 backdrop-blur rounded-2xl shadow-lg border border-slate-200 p-7">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Create Your Account</h1>
        <p className="text-sm text-slate-500 mb-6">Sign up to start managing recruitment workflows.</p>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="first_name"
            placeholder="First Name"
            className="rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            value={formData.first_name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="last_name"
            placeholder="Last Name"
            className="rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            value={formData.last_name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            className="rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <select
            name="role"
            className="rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            value={formData.role}
            onChange={handleChange}
            required
          >
            {roleOptions.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            value={formData.password}
            onChange={handleChange}
            required
          />
          {error ? <p className="md:col-span-2 text-sm text-red-600">{error}</p> : null}
          <button
            type="submit"
            disabled={loading}
            className="md:col-span-2 rounded-md bg-blue-600 text-white py-2 font-medium hover:bg-blue-700 disabled:opacity-70 transition"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>
        <p className="mt-5 text-sm text-slate-600 text-center">
          Already have account?{" "}
          <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default SignupPage;
