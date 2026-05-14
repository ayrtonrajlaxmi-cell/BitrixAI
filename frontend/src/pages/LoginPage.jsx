import {
  useState
} from "react";

import api from "../api/axios";

import {
  useAuth
} from "../context/AuthContext";

import {
  useNavigate
} from "react-router-dom";

export default function LoginPage() {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const { login } =
    useAuth();

  const navigate =
    useNavigate();

  async function handleLogin(e) {

    e.preventDefault();

    try {

      const response =
        await api.post(
          "/auth/login",
          {
            email,
            password
          }
        );

      login(
        response.data.token,
        response.data.user
      );

      navigate("/dashboard");

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Login failed"
      );

    }

  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow-md w-96"
      >

        <h1 className="text-2xl font-bold mb-6">

          AI CRM Login

        </h1>

        {error && (

          <p className="text-red-500 mb-4">

            {error}

          </p>

        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full border p-3 rounded mb-4"
        />

        <button
          className="w-full bg-black text-white p-3 rounded"
        >

          Login

        </button>

      </form>

    </div>

  );

}