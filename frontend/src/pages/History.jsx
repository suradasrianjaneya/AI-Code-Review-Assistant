import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Code, History as HistoryIcon, ArrowLeft, Terminal, FolderCode, ExternalLink, RefreshCw, LogOut } from "lucide-react";

function History() {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    const fetchHistory = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await axios.get("https://ai-code-review-assistant-o927.onrender.com/api/reviews/history", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setReviews(response.data.history || []);
      } catch (err) {
        console.error("Failed to load history:", err);
        setError(err.response?.data?.message || "Could not retrieve your review history.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#0B0F19] grid-bg text-slate-100 flex flex-col font-sans relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/10 blur-[150px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-950/15 blur-[150px] pointer-events-none animate-pulse-slow"></div>

      {/* Navigation Header */}
      <header className="w-full glass-panel border-x-0 border-t-0 border-b border-slate-800/80 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Code className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-md font-bold tracking-wider bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent uppercase">
              AI Code Assistant
            </h1>
            <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">
              Code Quality Analyzer
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/review")}
            className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white glass-panel rounded-lg flex items-center gap-2 hover:bg-slate-800/50 hover:border-slate-700 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-indigo-400" />
            Back to Workspace
          </button>
          <button
            onClick={handleLogout}
            className="p-2 text-slate-400 hover:text-red-400 border border-slate-800 hover:border-red-900/30 bg-slate-900/30 rounded-lg hover:bg-red-950/20 transition-all cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 md:p-8 flex flex-col gap-6 z-10">
        
        {/* Title Zone */}
        <div className="flex justify-between items-center border-b border-slate-850 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2.5">
              <HistoryIcon className="w-5 h-5 text-indigo-400" />
              Review History
            </h2>
            <p className="text-xs text-slate-400">
              A chronological log of your previously submitted code snippets and metrics reports
            </p>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col justify-center items-center py-20 gap-4">
            <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin" />
            <p className="text-xs text-slate-400 font-mono animate-pulse">Loading history logs...</p>
          </div>
        )}

        {/* Error Banner */}
        {error && (
          <div className="p-4 bg-red-500/10 text-red-400 rounded-xl border border-red-500/20 text-xs font-semibold">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && reviews.length === 0 && (
          <div className="glass-panel text-center py-16 rounded-2xl flex flex-col items-center gap-3">
            <FolderCode className="w-10 h-10 text-slate-500" />
            <p className="text-sm font-semibold text-slate-300">No previous reviews logged</p>
            <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
              When you submit code snippets or upload files in the workspace, the results will log here automatically.
            </p>
            <button
              onClick={() => navigate("/review")}
              className="mt-2 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              Analyze Your First Snippet
            </button>
          </div>
        )}

        {/* Grid List */}
        {!loading && reviews.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2">
            {reviews.map((review) => (
              <div 
                key={review._id} 
                className="glass-panel hover:border-slate-700/80 p-5 rounded-2xl transition-all duration-300 flex flex-col justify-between group bg-slate-900/10"
              >
                <div>
                  {/* Card Header info */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 text-[10px] font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/25 rounded-md font-mono">
                      {review.language}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  
                  {/* Code preview block */}
                  <div className="relative mb-4 group-hover:border-slate-800 transition-all rounded-xl overflow-hidden border border-slate-900 bg-slate-950/70">
                    <div className="bg-slate-950/40 px-3 py-1.5 border-b border-slate-900 flex justify-between items-center text-[8px] font-mono text-slate-500">
                      <span>PREVIEW.TXT</span>
                      <Terminal className="w-2.5 h-2.5" />
                    </div>
                    <pre className="p-3 font-mono text-[10px] text-slate-400 overflow-hidden text-ellipsis h-24 select-none leading-relaxed">
                      {review.code.substring(0, 180)}{review.code.length > 180 ? "..." : ""}
                    </pre>
                  </div>
                </div>

                {/* View Link */}
                <div className="flex justify-end pt-3 border-t border-slate-850">
                  <button 
                    onClick={() => navigate("/review", { state: { review } })}
                    className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-all cursor-pointer"
                  >
                    Load Report
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </main>

      {/* Footer Credits */}
      <footer className="w-full text-center py-4 border-t border-slate-900/60 mt-8 text-[10px] text-slate-600 font-mono tracking-wider">
        &copy; 2026 AI CODE ASSISTANT // EXPERIMENTAL AST COGNITIVE EVALUATION SUITE
      </footer>
    </div>
  );
}

export default History;