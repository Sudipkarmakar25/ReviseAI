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

  const handleReview = useCallback(async () => {
    if (!code.trim()) {
      toast.error("Please write some code before reviewing.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("https://reviseai-backend-c2c2.onrender.com/api/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: code.trim(),
          language: language,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setReview(data);

      toast.success("Code review completed!");
    } catch (error) {
      console.error("Error while reviewing:", error);
      toast.error("Failed to get code review. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [code, language]);

  const clearReview = useCallback(() => {
    setReview("");
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-blue-50">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#363636",
            color: "#fff",
          },
        }}
      />

      <Navbar />

      <div className="flex flex-1 mt-2">
        <div className="w-[12%] min-w-[100px]">
          <LanguagesSidebar language={language} setLanguage={setLanguage} />
        </div>

        <div className="w-[63%] bg-white border border-gray-200 rounded-lg shadow-sm mx-2">
          <CodeEditor
            code={code}
            setCode={setCode}
            onReview={handleReview}
            onClear={clearReview}
            loading={loading}
            language={language}
          />
        </div>

        <div className="w-[25%] bg-white border border-gray-200 rounded-lg shadow-sm mr-2">
          <ReviewOutput review={review} loading={loading} />
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default HomePage;
