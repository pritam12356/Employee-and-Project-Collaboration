import { useState } from "react";
import useAuth from "../../hooks/useAuth";

import logo from "../../assets/logo.svg";
import pass from "../../assets/password.svg";

function LoginForm() {
  const { handleLogin } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const submitLogin = async () => {
    if (!email.trim() || !password) {
      alert("Please fill all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      alert("Please enter a valid email address");
      return;
    }

    try {
      setIsLoading(true);

      await handleLogin({
        email: email.trim(),
        password,
      });
    } catch (error) {
      console.error("Login Error:", error);

      alert(
        error.response?.data?.message ||
          "Login failed. Please check your credentials."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full md:w-1/2 min-h-screen flex items-center justify-center bg-white px-6 sm:px-8 md:px-10 lg:px-16 py-10">
      <div className="w-full max-w-[420px]">

        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <img
            src={logo}
            alt="Logo"
            className="w-7 sm:w-8 h-auto mb-6"
          />

          <h1 className="text-3xl sm:text-4xl font-bold text-[#1F1F1F] text-center">
            Welcome Back!!
          </h1>
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            name="login_email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-12 border border-gray-300 rounded-lg px-4 outline-none focus:border-[#5B4CF0] transition"
          />
        </div>

        {/* Password */}
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              name="login_password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !isLoading) {
                  submitLogin();
                }
              }}
              className="w-full h-12 border border-gray-300 rounded-lg px-4 pr-12 outline-none focus:border-[#5B4CF0] transition"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-4 top-1/2 -translate-y-1/2"
            >
              <img
                src={pass}
                alt="Toggle Password"
                className="w-5 h-5"
              />
            </button>
          </div>
        </div>

        {/* Forgot Password */}
        <div className="flex justify-end mb-7">
          <button
            type="button"
            className="text-xs sm:text-sm text-[#7C3AED] hover:underline"
          >
            Forgot Password?
          </button>
        </div>

        {/* Login Button */}
        <button
          type="button"
          onClick={submitLogin}
          disabled={isLoading}
          className="w-full h-12 rounded-lg bg-[#6C3EF4] hover:bg-[#5B4CF0] text-white font-medium transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isLoading ? "Logging in..." : "Login"}
        </button>

      </div>
    </div>
  );
}

export default LoginForm;