import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Code, Mail, Lock, User, UserPlus, RefreshCw } from "lucide-react";

function SignUp() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!name || !email || !password) {
      setErrorMessage("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "https://ai-code-review-assistant-o927.onrender.com/api/auth/signup",
        {
          name,
          email,
          password,
        }
      );

      setSuccessMessage(response.data.message || "Registration successful!");
      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      console.error("SignUp Error:", error);
      setErrorMessage(
        error.response?.data?.message ||
        "Registration failed. Please check your network connection."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] grid-bg flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans">
      {/* Glow Effects */}
      <div className="absolute top-[20%] left-[20%] w-[35%] h-[35%] rounded-full bg-indigo-900/10 blur-[120px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-[20%] right-[20%] w-[35%] h-[35%] rounded-full bg-purple-950/15 blur-[120px] pointer-events-none animate-pulse-slow"></div>

      <div className="w-full max-w-md glass-panel rounded-2xl p-8 shadow-2xl relative z-10">
        
        {/* Logo Zone */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 mb-3">
            <Code className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent uppercase tracking-wider">
            AI Code Assistant
          </h2>
          <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase mt-0.5">
            Ast Evaluation Suite
          </p>
        </div>

        <h3 className="text-lg font-semibold text-slate-100 text-center mb-1">Create Account</h3>
        <p className="text-xs text-slate-400 text-center mb-6">Register to get started with automated code reviews</p>

        {/* Dynamic Alerts */}
        {errorMessage && (
          <div className="mb-6 p-3 bg-red-500/10 text-red-400 text-xs font-semibold rounded-xl border border-red-500/20 animate-pulse">
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div className="mb-6 p-3 bg-emerald-500/10 text-emerald-400 text-xs font-semibold rounded-xl border border-emerald-500/20 animate-pulse">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 font-mono">
              FULL NAME
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500">
                <User className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 focus:border-indigo-500 text-slate-200 text-sm rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all placeholder-slate-600"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 font-mono">
              EMAIL ADDRESS
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 focus:border-indigo-500 text-slate-200 text-sm rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all placeholder-slate-600"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 font-mono">
              PASSWORD
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 focus:border-indigo-500 text-slate-200 text-sm rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all placeholder-slate-600"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] disabled:scale-100 disabled:opacity-40 hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 cursor-pointer"
          >
            {loading ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                Creating Account...
              </>
            ) : (
              <>
                <UserPlus className="w-3.5 h-3.5" />
                Register
              </>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-slate-400 mt-8">
          Already have an account?{" "}
          <button 
            type="button" 
            onClick={() => navigate("/login")} 
            className="text-indigo-400 font-semibold hover:text-indigo-300 hover:underline transition-all cursor-pointer"
          >
            Log in
          </button>
        </p>
      </div>
    </div>
  );
}

export default SignUp;