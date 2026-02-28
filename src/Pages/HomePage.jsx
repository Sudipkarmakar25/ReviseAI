import React, { useState, useCallback } from "react";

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

  // Execution states
  const [executionResult, setExecutionResult] = useState(null);
  const [running, setRunning] = useState(false);

  // ---------------- REVIEW ----------------
  const handleReview = useCallback(async () => {
    if (!code.trim()) {
      toast.error("Please write some code before reviewing.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("https://reviseai-backend-c2c2.onrender.com/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: code.trim(),
          language: language,
        }),
      });

      const data = await response.json();
      setReview(data);
      toast.success("Code review completed!");
    } catch (error) {
      toast.error("Failed to get code review.");
    } finally {
      setLoading(false);
    }
  }, [code, language]);

  // ---------------- RUN CODE ----------------
  const languageMap = {
    python: 71,
    java: 62,
    javascript: 63,
    typescript: 74,
    cpp: 54,
    c: 50,
    go: 60,
  };

  const handleRun = async () => {
    if (!code.trim()) {
      toast.error("Please write some code before running.");
      return;
    }

    setRunning(true);
    setExecutionResult(null);

    try {
      const response = await fetch(
        "https://ce.judge0.com/submissions?wait=true",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source_code: code,
            language_id: languageMap[language],
            stdin: "",
          }),
        }
      );

      const result = await response.json();

      setExecutionResult({
        output: result.stdout,
        error: result.stderr || result.compile_output,
        status: result.status?.description,
      });

      toast.success("Execution completed!");
    } catch (err) {
      toast.error("Execution failed.");
    } finally {
      setRunning(false);
    }
  };

  const clearReview = () => {
    setReview(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-blue-50">
      <Toaster />

      <Navbar />

      <div className="flex flex-1 mt-2">

        {/* LEFT SIDEBAR */}
        <div className="w-[12%] min-w-[100px]">
          <LanguagesSidebar language={language} setLanguage={setLanguage} />
        </div>

        {/* CENTER COLUMN */}
        <div className="w-[63%] flex flex-col mx-2">

          {/* CODE EDITOR */}
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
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
          </div>

          {/* TERMINAL BELOW EDITOR */}
          {executionResult && (
            <div className="mt-3 bg-blue-50 border border-blue-200 rounded-lg shadow-sm">

              {/* Header */}
              <div className="flex items-center justify-between px-4 py-2 bg-blue-100 border-b border-blue-200 rounded-t-lg">
                <h3 className="text-blue-900 font-semibold text-sm">
                  Execution Output ({executionResult.status})
                </h3>

                <button
                  onClick={() => setExecutionResult(null)}
                  className="text-red-500 hover:text-red-700 font-bold"
                >
                  ✕
                </button>
              </div>

              {/* Output Body */}
              <div className="max-h-48 overflow-y-auto p-4 font-mono text-sm text-blue-900 whitespace-pre-wrap">
                {executionResult.output ||
                  executionResult.error ||
                  "No output"}
              </div>
            </div>
          )}

        </div>

        {/* RIGHT REVIEW PANEL */}
        <div className="w-[25%] bg-white border border-gray-200 rounded-lg shadow-sm mr-2 p-4 overflow-y-auto">
          <ReviewOutput review={review} loading={loading} />
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default HomePage;