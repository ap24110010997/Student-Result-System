import React, { useState } from "react";
import axios from "axios";
import { GraduationCap, Eye, EyeOff, AlertCircle, Sparkles } from "lucide-react";
import Button from "./ui/Button";
import Input from "./ui/Input";
import API_BASE_URL from "../api";

function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const login = async (event) => {
    event?.preventDefault();

    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (!trimmedUsername || !trimmedPassword) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await axios.post(
        `${API_BASE_URL}/api/auth/login`,
        { username: trimmedUsername, password: trimmedPassword }
      );

      //  Save user
      setUser(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));

    } catch (err) {
      const message =
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Unable to sign in. Please make sure the server is running.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-shell min-h-screen flex items-center justify-center px-4 py-10">
      <div className="login-reference-bg" aria-hidden="true"></div>

      <div className="relative z-10 w-full max-w-md">
        <div className="login-card group rounded-2xl p-8 animate-scale-in">
          <div className="text-center mb-8">
            <div className="login-logo inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <div className="login-kicker mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              Portal access
            </div>
            <h1 className="login-title mb-2">
              Student Result Portal
            </h1>
            <p className="login-subtitle text-sm">
              Sign in to access your academic dashboard
            </p>
          </div>

          <form className="space-y-6" onSubmit={login}>
            <div>
              <Input
                label="Username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                error={error && !username ? "Username is required" : ""}
                disabled={loading}
              />
            </div>

            <div>
              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={error && !password ? "Password is required" : ""}
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="login-eye-button absolute right-3 top-8 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-2 p-3 bg-error-50 border border-error-200 rounded-lg animate-slide-down">
                <AlertCircle className="w-4 h-4 text-error-600 flex-shrink-0" />
                <p className="text-sm text-error-800">{error}</p>
              </div>
            )}

            {/* Login Button */}
            <Button
              type="submit"
              loading={loading}
              disabled={loading}
              className="login-submit w-full btn-lg"
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="login-demo mt-6 rounded-xl p-4">
            <p className="text-xs font-semibold mb-2">
              Demo Accounts:
            </p>
            <div className="space-y-1 text-xs">
              <div><strong>Admin:</strong> admin / admin123</div>
              <div><strong>Student:</strong> student / student123</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
