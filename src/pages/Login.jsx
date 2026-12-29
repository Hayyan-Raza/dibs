import { useState } from "react";
import { Mail, LockKeyhole, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import { Link } from "react-router-dom";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    if (email.trim() === "") {
      setError("Please enter your email address.");
      return;
    }

     if (password.trim() === "") {
      setError("Please enter your password.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    login({ email, password });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-7 sm:p-10">
        <div className="p-7 sm:p-10 flex flex-col justify-center">
          <div className="mb-7">
            <h2 className="text-3xl font-bold text-zinc-900">Welcome Back</h2>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-zinc-700 mb-2"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg py-3 pl-10 pr-4 outline-none focus:border-[#9BBF00] focus:ring-2 focus:ring-[#CCFF00]/30 transition"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-zinc-700 mb-2"
              >
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg py-3 pl-10 pr-12 outline-none focus:border-[#9BBF00] focus:ring-2 focus:ring-[#CCFF00]/30 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-zinc-900"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <div className="flex justify-end mt-2">
                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-zinc-700 hover:text-[#789500] hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

               {error && (
              <div className="text-sm text-red-500 mt-2">
                {error}
              </div>
            )}
            </div>

            <button
              type="submit"
              className="w-full bg-[#CCFF00] text-zinc-900 font-semibold py-3 cursor-pointer rounded-lg hover:bg-[#b8e600] transition flex items-center justify-center gap-2"
            >
              Sign In
              <ArrowRight size={19} />
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-sm text-gray-400">Or continue with</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="border-gray-400 border cursor-pointer rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-gray-50 transition"
            >
              <FcGoogle size={20} />
              <span className="text-sm">Google</span>
            </button>

            <button
              type="button"
              className="border-gray-400 border cursor-pointer rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-gray-50 transition"
            >
              <FaFacebook size={18} />
              <span className="text-sm">Facebook</span>
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-7">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-zinc-900 hover:text-[#789500] transition"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
