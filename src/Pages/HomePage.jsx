import React, { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Navbar from "../Components/Navbar";
import LanguagesSidebar from "../Components/LanguagesSidebar";
import CodeEditor from "../Components/CodeEditor";
import ReviewOutput from "../Components/ReviewOutput";
import Footer from "../Components/Footer";

import { Toaster, toast } from "react-hot-toast";

function HomePage() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(false);

  // --- Advanced Analysis States ---
  const [isRefining, setIsRefining] = useState(false);
  const [advancedBuffer, setAdvancedBuffer] = useState(null);
  const pollingIntervalRef = useRef(null);
  const firstResponseRef = useRef(null); // To compare changes

  // Execution states
  const [executionResult, setExecutionResult] = useState(null);
  const [running, setRunning] = useState(false);
  const [stdin, setStdin] = useState("");
  const [showStdinInput, setShowStdinInput] = useState(false);

  const abortControllerRef = useRef(null);
  const isMountedRef = useRef(true);

  // Cleanup on unmount
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      stopPolling();
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const stopPolling = useCallback(() => {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
    setIsRefining(false);
  }, []);

  // ---------------- REVIEW LOGIC (With Polling) ----------------
  const handleReview = useCallback(async () => {
    if (!code.trim()) {
      toast.error("Please write some code before reviewing.");
      return;
    }

    // Abort and Reset
    if (abortControllerRef.current) abortControllerRef.current.abort();
    abortControllerRef.current = new AbortController();
    
    stopPolling();
    setReview(null);
    setAdvancedBuffer(null);
    firstResponseRef.current = null;
    setLoading(true);

    try {
      const response = await fetch("https://reviseai-backend-c2c2.onrender.com/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: code.trim(),
          language: language,
        }),
        signal: abortControllerRef.current.signal,
      });

      if (!isMountedRef.current) return;

      const fastData = await response.json();
      
      setReview(fastData);
      setLoading(false);
      toast.success("Initial review completed!");

      // --- START POLLING LOGIC ---
      // If backend already marked it as final (Cache Hit), don't poll
      if (fastData.isFinal) {
        toast.success("Optimized analysis loaded!", { icon: "🚀" });
        return;
      }

      firstResponseRef.current = fastData;
      setIsRefining(true);
      const startTime = Date.now();

      // Wait 7 seconds before first poll to give Gemini/Judge time
      setTimeout(() => {
        if (!isMountedRef.current || !firstResponseRef.current) return;

        pollingIntervalRef.current = setInterval(async () => {
          const elapsedTime = Date.now() - startTime;

          // Timeout after 30 seconds
          if (elapsedTime > 30000) {
            stopPolling();
            console.log("Deep analysis polling timed out.");
            return;
          }

          try {
            const statusRes = await fetch("https://reviseai-backend-c2c2.onrender.com/api/review/status", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                code: code.trim(),
                language: language,
              }),
            });

            if (statusRes.status === 200) {
              const advancedData = await statusRes.json();
              
              const baseline = JSON.stringify(firstResponseRef.current);
              const incoming = JSON.stringify(advancedData);

              // 1. If same as baseline, it's a Cache Hit or still processing
              if (incoming === baseline) {
                // If it's the very first poll and matches, it was a cache hit we didn't catch
                stopPolling(); 
                return;
              }

              // 2. If different, we have the upgrade ready
              if (incoming !== baseline) {
                setAdvancedBuffer(advancedData);
                toast("Advanced Analysis Ready!", { icon: "🧠" });
                stopPolling();
              }
            }
          } catch (pollErr) {
            console.error("Polling error:", pollErr);
          }
        }, 3000); // Poll every 3 seconds
      }, 7000);

    } catch (error) {
      if (error.name === 'AbortError') return;
      console.error("Review error:", error);
      if (isMountedRef.current) {
        setLoading(false);
        setIsRefining(false);
      }
    }
  }, [code, language, stopPolling]);

  // Handle Upgrade Button Click
  const handleUpgrade = useCallback(() => {
    if (advancedBuffer) {
      setReview(advancedBuffer);
      setAdvancedBuffer(null);
      toast.success("Applied Advanced Analysis!", { icon: "⚡" });
    }
  }, [advancedBuffer]);

  // ---------------- RUN CODE (Judge0) ----------------
  const languageMap = {
    python: 71, java: 62, javascript: 63, typescript: 74, cpp: 54, c: 50, go: 60, rust: 73, ruby: 72,
  };

  const handleRun = async () => {
    if (!code.trim()) {
      toast.error("Please write some code first.");
      return;
    }
    setRunning(true);
    setExecutionResult(null);

    try {
      const response = await fetch("https://ce.judge0.com/submissions?wait=true", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source_code: code,
          language_id: languageMap[language] || 71,
          stdin: stdin,
        }),
      });
      const result = await response.json();
      setExecutionResult({
        output: result.stdout,
        error: result.stderr || result.compile_output,
        status: result.status?.description,
        time: result.time,
        memory: result.memory,
      });
      toast.success("Execution completed!");
    } catch (err) {
      toast.error("Execution failed.");
    } finally {
      setRunning(false);
    }
  };

  const clearReview = useCallback(() => {
    stopPolling();
    setReview(null);
    setAdvancedBuffer(null);
    firstResponseRef.current = null;
    toast.success("Review cleared");
  }, [stopPolling]);

  const clearTerminal = useCallback(() => {
    setExecutionResult(null);
    setStdin("");
    setShowStdinInput(false);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-blue-50">
      <Toaster position="top-center" />
      <Navbar />

      <div className="flex flex-1 mt-2">
        <motion.div className="w-[12%] min-w-[120px]" initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
          <LanguagesSidebar language={language} setLanguage={setLanguage} />
        </motion.div>

        <div className="w-[63%] flex flex-col mx-2">
          <motion.div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            <CodeEditor
              code={code}
              setCode={setCode}
              onReview={handleReview}
              onRun={handleRun}
              onClear={clearReview}
              loading={loading}
              running={running}
              language={language}
            />
          </motion.div>

          {/* TERMINAL SECTION */}
          <AnimatePresence>
            {executionResult && (
              <motion.div className="mt-3 bg-gray-900 border border-gray-700 rounded-lg shadow-lg overflow-hidden" initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
                <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
                  <div className="flex items-center gap-3">
                    <h3 className="text-gray-100 font-semibold text-sm">Terminal Output</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${executionResult.status?.includes('Accepted') ? 'bg-green-900/50 text-green-400 border border-green-700' : 'bg-yellow-900/50 text-yellow-400 border border-yellow-700'}`}>
                      {executionResult.status}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={clearTerminal} className="text-gray-400 hover:text-gray-200 text-sm px-2 py-1 hover:bg-gray-700 rounded transition-colors">Clear</button>
                    <button onClick={() => setExecutionResult(null)} className="text-gray-400 hover:text-red-400 font-bold px-2 py-1 hover:bg-gray-700 rounded transition-colors">✕</button>
                  </div>
                </div>
                <div className="max-h-56 overflow-y-auto p-4 font-mono text-sm text-gray-100 whitespace-pre-wrap">
                  {executionResult.output || executionResult.error || "No output"}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Stdin Input logic remains same */}
        </div>

        {/* RIGHT PANEL - Passed Polling Props */}
        <motion.div 
          className="w-[25%] bg-white border border-gray-200 rounded-lg shadow-sm mr-2 p-4 overflow-y-auto"
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <ReviewOutput 
            review={review} 
            loading={loading} 
            isRefining={isRefining}
            hasAdvanced={!!advancedBuffer}
            onUpgrade={handleUpgrade}
          />
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}

export default HomePage;