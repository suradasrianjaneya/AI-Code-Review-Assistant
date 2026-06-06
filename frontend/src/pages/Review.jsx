import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { 
  Bug, 
  ShieldAlert, 
  Sparkles, 
  Activity, 
  Upload, 
  Trash2, 
  History, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  Code, 
  ArrowRight, 
  FileCode, 
  LogOut, 
  Terminal, 
  Layers,
  Check
} from "lucide-react";

function Review() {
    const location = useLocation();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    
    // Core states
    const [fixing, setFixing] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState("JavaScript");
    const [uploadedFile, setUploadedFile] = useState(null);
    const [code, setCode] = useState("");
    
    // UI states
    const [loading, setLoading] = useState(false);
    const [hasResults, setHasResults] = useState(false);
    const [activeTab, setActiveTab] = useState("bugs"); // bugs, security, optimizations
    const [terminalLogs, setTerminalLogs] = useState([]);
    const [copied, setCopied] = useState(false);
    const [showSuccessPopup, setShowSuccessPopup] = useState(false);
    const [popupMessage, setPopupMessage] = useState("");
    const [popupType, setPopupType] = useState("success");

    const triggerPopup = (message, type = "success") => {
        setPopupMessage(message);
        setPopupType(type);
        setShowSuccessPopup(true);
    };

    // AI analysis results
    const [analysis, setAnalysis] = useState({
        bugs: "",
        security: "",
        suggestions: "",
        performance: ""
    });

    // Handle token checks and logging out
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    // Helper to simulate terminal logs for a realistic analyzer feel
    const runTerminalSimulation = (callback) => {
        setTerminalLogs([]);
        const logs = [
            "Initializing review engine...",
            "Validating payload headers...",
            "Parsing abstract syntax tree (AST)...",
            "Consulting local security advisory database...",
            "Comparing design patterns to LLM optimization heuristics...",
            "Compiling final review feedback matrix..."
        ];
        
        let index = 0;
        const interval = setInterval(() => {
            if (index < logs.length) {
                setTerminalLogs(prev => [...prev, `[SYSTEM] ${logs[index]}`]);
                index++;
            } else {
                clearInterval(interval);
                callback();
            }
        }, 600);
        return interval;
    };

    const handleFixAndOptimize = async () => {
        setFixing(true);
        const token = localStorage.getItem("token");
        
        try {
            const response = await axios.post(
                "https://ai-code-review-assistant-o927.onrender.com/api/review/fix",
                { language: selectedLanguage, code },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (response.data && response.data.fixedCode) {
                setCode(response.data.fixedCode);
                triggerPopup("✨ Code repaired successfully! Optimized source is loaded into the input editor box.", "success");
            }
        } catch (error) {
            console.error("Auto-fix runtime error:", error);
            triggerPopup(error.response?.data?.message || "AI was unable to compile a fix automatically.", "error");
        } finally {
            setFixing(false);
        }
    };

    useEffect(() => {
        // If the user arrived here via clicking "View Full Report" in History
        if (location.state && location.state.review) {
            const historicalReview = location.state.review;
            
            setCode(historicalReview.code);
            setSelectedLanguage(historicalReview.language);
            setAnalysis({
                bugs: historicalReview.analysisResults.bugs,
                security: historicalReview.analysisResults.security,
                suggestions: historicalReview.analysisResults.suggestions,
                performance: historicalReview.analysisResults.performance,
            });
            setHasResults(true); // Open the analysis layout instantly
        }
    }, [location]);

    // Handler for processing file upload requests
    const handleFileUploadSubmit = async (e) => {
        if (e) e.preventDefault();
        if (!uploadedFile) return;

        setLoading(true);
        setHasResults(false);

        const token = localStorage.getItem("token");
        if (!token) {
            triggerPopup("Please log in to submit a code review.", "error");
            navigate("/login");
            setLoading(false);
            return;
        }

        const formData = new FormData();
        formData.append("codeFile", uploadedFile);

        const apiCall = async () => {
            try {
                const response = await axios.post(
                    "https://ai-code-review-assistant-o927.onrender.com/api/review/upload",
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "multipart/form-data",
                        },
                    }
                );

                if (response.data && response.data.review) {
                    const results = response.data.review.analysisResults;
                    setAnalysis({
                        bugs: results.bugs,
                        security: results.security,
                        suggestions: results.suggestions,
                        performance: results.performance,
                    });
                    
                    setCode(response.data.review.code);
                    setSelectedLanguage(response.data.review.language);
                    setHasResults(true);
                }
            } catch (error) {
                console.error("File upload review failure:", error);
                triggerPopup(error.response?.data?.message || "File parsing review failed.", "error");
            } finally {
                setLoading(false);
            }
        };

        runTerminalSimulation(apiCall);
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setHasResults(false);
        
        const token = localStorage.getItem("token");
        if (!token) {
            triggerPopup("Please log in to submit a code review.", "error");
            navigate("/login");
            setLoading(false);
            return;
        }

        const apiCall = async () => {
            try {
                const response = await axios.post(
                    "https://ai-code-review-assistant-o927.onrender.com/api/review", 
                    { language: selectedLanguage, code },
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                if (response.data && response.data.review) {
                    const results = response.data.review.analysisResults;
                    
                    setAnalysis({
                        bugs: results.bugs,
                        security: results.security,
                        suggestions: results.suggestions,
                        performance: results.performance
                    });

                    setHasResults(true);
                }
            } catch (error) {
                console.error("Analysis pipeline failed:", error);
                triggerPopup(error.response?.data?.message || "AI Analysis failed. Check backend server console.", "error");
            } finally {
                setLoading(false);
            }
        };

        runTerminalSimulation(apiCall);
    };

    // Calculate line numbers dynamically based on textarea code
    const lineNumbers = code.split("\n").map((_, i) => i + 1);

    // Dynamic neon accents for custom tab selects
    const getNeonTabStyles = (tabName) => {
        if (activeTab !== tabName) {
            return "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30";
        }
        switch (tabName) {
            case "bugs":
                return "border-emerald-500 text-emerald-400 bg-emerald-500/10 neon-glow-emerald";
            case "security":
                return "border-amber-500 text-amber-400 bg-amber-500/10 neon-glow-amber";
            case "optimizations":
                return "border-purple-500 text-purple-400 bg-purple-500/10 neon-glow-purple";
            default:
                return "";
        }
    };

    const handleCopyResults = () => {
        let textToCopy = "";
        if (activeTab === "bugs") textToCopy = analysis.bugs;
        else if (activeTab === "security") textToCopy = analysis.security;
        else if (activeTab === "optimizations") {
            textToCopy = `=== OPTIMIZATION SUGGESTIONS ===\n${analysis.suggestions}\n\n=== PERFORMANCE METRICS ===\n${analysis.performance}`;
        }
        navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-[#0B0F19] grid-bg text-slate-100 flex flex-col font-sans relative overflow-hidden">
            {/* Ambient Background Glows */}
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
                        onClick={() => navigate("/history")}
                        className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white glass-panel rounded-lg flex items-center gap-2 hover:bg-slate-800/50 hover:border-slate-700 transition-all cursor-pointer"
                    >
                        <History className="w-3.5 h-3.5 text-indigo-400" />
                        View History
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

            {/* Content Layout */}
            <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 flex flex-col gap-6 z-10">
                
                {/* Intro Status Bar */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/30 border border-slate-800/60 p-4 rounded-xl backdrop-blur-sm">
                    <div>
                        <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                            Review Workspace
                        </h2>
                        <p className="text-xs text-slate-400">
                            Upload a source file or paste your snippet directly to scan for issues and apply instant fixes.
                        </p>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs font-mono">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                            AI Engine Online
                        </div>
                    </div>
                </div>

                {/* Two-Column Grid */}
                <div className="grid lg:grid-cols-2 gap-8 items-stretch flex-1">
                    
                    {/* LEFT COLUMN: Input Form */}
                    <div className="flex flex-col gap-6 h-full">
                        
                        {/* File Upload Zone */}
                        <div className="glass-panel rounded-2xl p-5 flex flex-col gap-3 relative overflow-hidden transition-all duration-300 hover:border-slate-700/80">
                            <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                                <Layers className="w-4 h-4 text-indigo-400" />
                                Code Source Input
                            </h3>
                            
                            {/* File Upload Drag & Drop Area */}
                            <div 
                                onClick={() => fileInputRef.current?.click()}
                                className={`border border-dashed rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 ${
                                    uploadedFile 
                                    ? "border-emerald-500/40 bg-emerald-500/5" 
                                    : "border-slate-800 bg-slate-900/20 hover:bg-slate-900/40 hover:border-slate-700"
                                }`}
                            >
                                <input 
                                    type="file" 
                                    ref={fileInputRef}
                                    accept=".js,.jsx,.py,.java,.c,.cpp,.cc"
                                    onChange={(e) => setUploadedFile(e.target.files[0])}
                                    className="hidden"
                                />
                                
                                {uploadedFile ? (
                                    <div className="flex items-center gap-3 w-full">
                                        <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                                            <FileCode className="w-5 h-5 text-emerald-400" />
                                        </div>
                                        <div className="text-left flex-1 min-w-0">
                                            <p className="text-xs font-semibold text-emerald-300 truncate">
                                                {uploadedFile.name}
                                            </p>
                                            <p className="text-[10px] text-slate-400">
                                                Staged file ({(uploadedFile.size / 1024).toFixed(1)} KB)
                                            </p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleFileUploadSubmit();
                                                }}
                                                className="px-3 py-1.5 text-[10px] font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-md shadow-sm transition-all"
                                            >
                                                Analyze
                                            </button>
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setUploadedFile(null);
                                                    if (fileInputRef.current) fileInputRef.current.value = "";
                                                }}
                                                className="p-1.5 hover:bg-red-500/10 text-slate-400 hover:text-red-400 border border-slate-800 hover:border-red-950/30 rounded-md transition-all"
                                                title="Remove File"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <Upload className="w-6 h-6 text-slate-500 mb-2" />
                                        <p className="text-xs font-semibold text-slate-300">
                                            Drag & drop or click to upload
                                        </p>
                                        <p className="text-[10px] text-slate-500 mt-1">
                                            Accepts .js, .jsx, .py, .java, .c, .cpp, .cc
                                        </p>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Raw Code Input & Editor Editor */}
                        <form onSubmit={handleReviewSubmit} className="glass-panel rounded-2xl p-6 flex flex-col flex-1 h-full gap-4 relative">
                            
                            {/* Editor Header */}
                            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full bg-indigo-500"></div>
                                    <h3 className="text-xs font-semibold font-mono text-indigo-300">
                                        editor.src
                                    </h3>
                                </div>

                                <div className="flex items-center gap-3">
                                    <select 
                                        value={selectedLanguage}
                                        onChange={(e) => setSelectedLanguage(e.target.value)}
                                        className="bg-slate-950/80 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs rounded-lg px-3 py-1.5 font-medium cursor-pointer focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                    >
                                        <option value="C">C</option>
                                        <option value="C++">C++</option>
                                        <option value="Java">Java</option>
                                        <option value="Python">Python</option>
                                        <option value="JavaScript">JavaScript</option>
                                    </select>
                                </div>
                            </div>

                            {/* Custom Editor Container with Line Numbers */}
                            <div className="flex-1 flex bg-[#0d111b] border border-slate-800 rounded-xl overflow-hidden min-h-[300px] relative font-mono text-sm leading-relaxed">
                                
                                {/* Simulated Line Numbers Bar */}
                                <div className="bg-slate-950/40 text-slate-600 px-3 py-4 text-right select-none border-r border-slate-800/60 min-w-[3rem]">
                                    {lineNumbers.map((num) => (
                                        <div key={num} className="h-6 text-xs leading-6">
                                            {num}
                                        </div>
                                    ))}
                                    {code === "" && <div className="h-6 text-xs leading-6">1</div>}
                                </div>

                                {/* Text Area Input */}
                                <textarea
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                    placeholder="// Paste your code snippet here for a comprehensive AI evaluation..."
                                    className="flex-1 p-4 bg-transparent text-slate-100 font-mono text-sm leading-6 focus:outline-none resize-none overflow-y-auto w-full placeholder-slate-600"
                                    style={{ tabSize: 4 }}
                                />
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center justify-between border-t border-slate-850 pt-4 mt-2">
                                <button 
                                    type="button"
                                    onClick={() => { setCode(""); setHasResults(false); }}
                                    className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700 rounded-lg hover:bg-slate-900/50 transition-all cursor-pointer"
                                >
                                    Clear Input
                                </button>
                                
                                <button
                                    type="submit"
                                    disabled={!code.trim() || loading}
                                    className="px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow-lg shadow-indigo-600/20 flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] disabled:scale-100 disabled:opacity-40 hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 cursor-pointer"
                                >
                                    {loading ? (
                                        <>
                                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                            Scanning AST...
                                        </>
                                    ) : (
                                        <>
                                            Submit for Review
                                            <ArrowRight className="w-3.5 h-3.5" />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* RIGHT COLUMN: Results Dashboard */}
                    <div className="flex flex-col h-full">
                        
                        {/* LOADING / SCANNING STATE */}
                        {loading && (
                            <div className="glass-panel rounded-2xl p-6 flex flex-col justify-center items-center h-full min-h-[450px] relative overflow-hidden">
                                {/* Scanner Glow Line */}
                                <div className="absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-70 animate-scan"></div>
                                
                                <div className="w-16 h-16 rounded-full border border-dashed border-indigo-500/40 flex items-center justify-center mb-6 animate-spin">
                                    <RefreshCw className="w-8 h-8 text-indigo-400" />
                                </div>
                                
                                <h3 className="text-md font-bold text-slate-100 mb-1 animate-pulse">
                                    AI Code Scanner Active
                                </h3>
                                <p className="text-xs text-slate-400 max-w-sm text-center mb-8">
                                    Our LLM pipeline is parsing your logic structure to identify vulnerabilities, syntax bugs, and speed optimizations.
                                </p>

                                {/* Simulated Terminal Logs */}
                                <div className="w-full max-w-md bg-slate-950/80 border border-slate-800 rounded-xl p-4 font-mono text-[10px] text-indigo-300 text-left h-40 overflow-y-auto space-y-1.5 flex flex-col justify-end">
                                    <div className="text-slate-500 pb-1 border-b border-slate-900 mb-1 flex items-center gap-1.5">
                                        <Terminal className="w-3 h-3" />
                                        STDOUT SCANNER STREAM:
                                    </div>
                                    {terminalLogs.map((log, index) => (
                                        <div key={index} className="truncate">
                                            {log}
                                        </div>
                                    ))}
                                    <div className="flex items-center gap-1.5 text-emerald-400 mt-1 animate-pulse">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                                        Processing payload stream...
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* EMPTY STATE (Awaiting Submission) */}
                        {!loading && !hasResults && (
                            <div className="glass-panel rounded-2xl p-8 flex flex-col justify-center items-center text-center h-full min-h-[450px] bg-slate-900/10">
                                
                                {/* Floating Brain Orb */}
                                <div className="relative mb-8">
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-indigo-500/10 rounded-full blur-xl animate-pulse"></div>
                                    <div className="w-16 h-16 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-center relative z-10 shadow-xl">
                                        <Sparkles className="w-8 h-8 text-indigo-400" />
                                    </div>
                                </div>

                                <h3 className="text-md font-bold text-slate-100 mb-2">
                                    Awaiting Code Submission
                                </h3>
                                <p className="text-xs text-slate-400 max-w-sm mb-8">
                                    Enter your snippet in the code editor, select your programming language, and tap submit to generate an AI review report.
                                </p>

                                {/* High-tech Features Grid */}
                                <div className="grid grid-cols-3 gap-3 w-full max-w-md">
                                    <div className="p-3 bg-slate-950/40 border border-slate-800/80 rounded-xl flex flex-col items-center">
                                        <Bug className="w-4 h-4 text-emerald-400 mb-1.5" />
                                        <p className="text-[10px] font-bold text-slate-200">Bug Fixes</p>
                                        <p className="text-[8px] text-slate-500 mt-0.5">Syntax check</p>
                                    </div>
                                    <div className="p-3 bg-slate-950/40 border border-slate-800/80 rounded-xl flex flex-col items-center">
                                        <ShieldAlert className="w-4 h-4 text-amber-400 mb-1.5" />
                                        <p className="text-[10px] font-bold text-slate-200">Security</p>
                                        <p className="text-[8px] text-slate-500 mt-0.5">API vulnerabilities</p>
                                    </div>
                                    <div className="p-3 bg-slate-950/40 border border-slate-800/80 rounded-xl flex flex-col items-center">
                                        <Activity className="w-4 h-4 text-purple-400 mb-1.5" />
                                        <p className="text-[10px] font-bold text-slate-200">Speed</p>
                                        <p className="text-[8px] text-slate-500 mt-0.5">Big O bounds</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* FULL RESULTS PANEL */}
                        {!loading && hasResults && (
                            <div className="glass-panel rounded-2xl flex flex-col h-full overflow-hidden">
                                
                                {/* Tabs Switch Container */}
                                <div className="flex border-b border-slate-800/80 bg-slate-950/30 overflow-x-auto p-1.5 gap-1.5">
                                    
                                    {/* Bug Fixes Tab */}
                                    <button
                                        type="button"
                                        onClick={() => setActiveTab("bugs")}
                                        className={`flex-1 min-w-[90px] py-2 px-3 text-xs font-semibold rounded-lg border flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${getNeonTabStyles("bugs")}`}
                                    >
                                        <Bug className="w-3.5 h-3.5" />
                                        Bug Fixes
                                    </button>

                                    {/* Security Tab */}
                                    <button
                                        type="button"
                                        onClick={() => setActiveTab("security")}
                                        className={`flex-1 min-w-[90px] py-2 px-3 text-xs font-semibold rounded-lg border flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${getNeonTabStyles("security")}`}
                                    >
                                        <ShieldAlert className="w-3.5 h-3.5" />
                                        Security
                                    </button>

                                    {/* AI Optimizations Tab */}
                                    <button
                                        type="button"
                                        onClick={() => setActiveTab("optimizations")}
                                        className={`flex-1 min-w-[120px] py-2 px-3 text-xs font-semibold rounded-lg border flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${getNeonTabStyles("optimizations")}`}
                                    >
                                        <Sparkles className="w-3.5 h-3.5" />
                                        AI Optimizations
                                    </button>
                                </div>

                                {/* Dynamic Tab Content Panels */}
                                <div className="p-6 flex-1 overflow-y-auto space-y-4">
                                    
                                    {/* BUG FIXES PANEL */}
                                    {activeTab === "bugs" && (
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between">
                                                <h3 className="text-sm font-semibold text-emerald-400 flex items-center gap-2">
                                                    <Bug className="w-4 h-4" />
                                                    Found Bugs &amp; Logic Defects
                                                </h3>
                                                <button
                                                    onClick={handleCopyResults}
                                                    className="px-2.5 py-1 text-[10px] text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700 bg-slate-950/20 rounded flex items-center gap-1.5 transition-all"
                                                >
                                                    {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Layers className="w-3 h-3" />}
                                                    {copied ? "Copied" : "Copy Log"}
                                                </button>
                                            </div>
                                            <div className="p-4 bg-slate-950/50 border border-emerald-500/20 neon-glow-emerald rounded-xl text-slate-300 text-xs font-mono whitespace-pre-wrap leading-relaxed">
                                                {analysis.bugs || "No bugs or syntax issues detected in this snippet. Excellent!"}
                                            </div>
                                        </div>
                                    )}

                                    {/* SECURITY PANEL */}
                                    {activeTab === "security" && (
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between">
                                                <h3 className="text-sm font-semibold text-amber-400 flex items-center gap-2">
                                                    <ShieldAlert className="w-4 h-4" />
                                                    Security Vulnerabilities
                                                </h3>
                                                <button
                                                    onClick={handleCopyResults}
                                                    className="px-2.5 py-1 text-[10px] text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700 bg-slate-950/20 rounded flex items-center gap-1.5 transition-all"
                                                >
                                                    {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Layers className="w-3 h-3" />}
                                                    {copied ? "Copied" : "Copy Log"}
                                                </button>
                                            </div>
                                            <div className="p-4 bg-slate-950/50 border border-amber-500/20 neon-glow-amber rounded-xl text-slate-300 text-xs font-mono whitespace-pre-wrap leading-relaxed">
                                                {analysis.security || "No high or medium security vulnerabilities identified. Good job!"}
                                            </div>
                                        </div>
                                    )}

                                    {/* AI OPTIMIZATIONS PANEL (Combines Suggestions and Performance) */}
                                    {activeTab === "optimizations" && (
                                        <div className="space-y-5">
                                            <div className="flex items-center justify-between">
                                                <h3 className="text-sm font-semibold text-purple-400 flex items-center gap-2">
                                                    <Sparkles className="w-4 h-4" />
                                                    AI Optimization Matrix
                                                </h3>
                                                <button
                                                    onClick={handleCopyResults}
                                                    className="px-2.5 py-1 text-[10px] text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700 bg-slate-950/20 rounded flex items-center gap-1.5 transition-all"
                                                >
                                                    {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Layers className="w-3 h-3" />}
                                                    {copied ? "Copied" : "Copy All"}
                                                </button>
                                            </div>

                                            {/* Sub section A: Fix Suggestions */}
                                            <div className="border border-purple-500/25 bg-purple-500/5 neon-glow-purple p-4 rounded-xl space-y-2">
                                                <h4 className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                                                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                                                    Refactoring Heuristics
                                                </h4>
                                                <div className="text-slate-300 text-xs font-mono whitespace-pre-wrap leading-relaxed bg-slate-950/30 p-3 rounded-lg border border-slate-800/60">
                                                    {analysis.suggestions || "No refactoring improvements recommended."}
                                                </div>
                                            </div>

                                            {/* Sub section B: Performance Metrics */}
                                            <div className="border border-purple-500/25 bg-purple-500/5 neon-glow-purple p-4 rounded-xl space-y-2">
                                                <h4 className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                                                    <Activity className="w-3.5 h-3.5 text-purple-400" />
                                                    Performance &amp; Time Complexity
                                                </h4>
                                                <div className="text-slate-300 text-xs font-mono whitespace-pre-wrap leading-relaxed bg-slate-950/30 p-3 rounded-lg border border-slate-800/60">
                                                    {analysis.performance || "No performance concerns identified."}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Bottom Action Bar */}
                                <div className="bg-slate-950/60 p-4 border-t border-slate-800/80 rounded-b-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                                    <div className="flex items-center gap-2 text-[10px] text-slate-400">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                                        Review complete. Apply code fixes directly.
                                    </div>
                                    
                                    <button
                                        type="button"
                                        onClick={handleFixAndOptimize}
                                        disabled={fixing || !code.trim()}
                                        className="w-full sm:w-auto px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:from-slate-800 disabled:to-slate-950 disabled:text-slate-600 rounded-lg shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                                    >
                                        {fixing ? (
                                            <>
                                                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                                Refactoring Editor Code...
                                            </>
                                        ) : (
                                            <>
                                                <span>✨ Apply AI Optimization Fix</span>
                                            </>
                                        )}
                                    </button>
                                </div>

                            </div>
                        )}

                    </div>

                </div>

            </main>

            {/* Custom Pop-up Modal */}
            {showSuccessPopup && (
                <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-[100] animate-fade-in p-4">
                    <div className="glass-panel max-w-sm w-full p-6 rounded-2xl border border-slate-850 bg-slate-900/90 shadow-2xl flex flex-col items-center text-center">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
                            popupType === "success" 
                            ? "bg-emerald-500/10 border border-emerald-500/25 text-emerald-400" 
                            : "bg-red-500/10 border border-red-500/25 text-red-400"
                        }`}>
                            {popupType === "success" ? <CheckCircle2 className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
                        </div>
                        <h3 className="text-md font-bold text-slate-100 mb-2">
                            {popupType === "success" ? "Success Notification" : "Analysis Alert"}
                        </h3>
                        <p className="text-xs text-slate-300 leading-relaxed mb-6 whitespace-pre-wrap">
                            {popupMessage}
                        </p>
                        <button
                            type="button"
                            onClick={() => setShowSuccessPopup(false)}
                            className="w-full py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer shadow-lg shadow-indigo-600/10"
                        >
                            Dismiss
                        </button>
                    </div>
                </div>
            )}

            {/* Footer Credits */}
            <footer className="w-full text-center py-4 border-t border-slate-900/60 mt-8 text-[10px] text-slate-600 font-mono tracking-wider">
                &copy; 2026 AI CODE ASSISTANT // EXPERIMENTAL AST COGNITIVE EVALUATION SUITE
            </footer>
        </div>
    );
}

export default Review;