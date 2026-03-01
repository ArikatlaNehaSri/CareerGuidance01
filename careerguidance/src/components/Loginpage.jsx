import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ----------------------
  // BACKEND LOGIN
  // ----------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: username,  // username input treated as email
        password,
      }),
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem("loggedInUser", JSON.stringify(data.user));
      alert("Login Successful!");

      navigate(
        data.user.role === "student"
          ? "/student-dashboard"
          : "/counsellor-dashboard"
      );
    } else {
      alert("Invalid Credentials!");
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex flex-1">

        {/* LEFT PANEL */}
        <div className="flex-1 bg-orange-400 text-yellow-100 p-10 overflow-y-auto max-h-screen">
          {/* ... all your original content stays unchanged ... */}
        </div>

        {/* RIGHT PANEL */}
        <div className="w-full md:w-96 bg-gray-100 p-10 flex flex-col justify-center">
          <h1 className="text-2xl text-gray-800 mb-5 text-center">Login</h1>

          <form className="flex flex-col" onSubmit={handleSubmit}>
            <label className="mb-1 text-gray-600">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              className="mb-4 p-2 border border-gray-300 rounded"
            />

            <label className="mb-1 text-gray-600">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="mb-4 p-2 border border-gray-300 rounded"
            />

            <button type="submit"
              className="bg-blue-500 text-white p-2 rounded hover:bg-blue-700">
              Login
            </button>

            <p className="text-center mt-3 text-gray-600">
              Don't have an account?
              <span className="text-blue-500"> Sign Up </span>
            </p>
          </form>
        </div>
      </div>

      <footer className="bg-gray-800 text-white text-center p-4 text-sm">
        &copy; {new Date().getFullYear()} Career Guidance. All rights reserved.
      </footer>
    </div>
  );
}
