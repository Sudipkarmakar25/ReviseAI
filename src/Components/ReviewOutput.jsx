import React, { useState } from "react";
import { 
  AlertTriangle, 
  Lightbulb, 
  Code2, 
  Copy, 
  ThumbsUp, 
  ThumbsDown,
  Sparkles
} from "lucide-react";

const ReviewOutput = ({ review, loading }) => {
  const [feedback, setFeedback] = useState({});

  const handleCopySnippet = (snippet) => {
    navigator.clipboard.writeText(snippet).then(() => {
      alert("Code snippet copied to clipboard!");
    });
  };

  const handleFeedback = (type, section) => {
    setFeedback(prev => ({
      ...prev,
      [section]: type
    }));
    console.log(`Feedback: ${type} for ${section}`);
  };

  if (loading) {
    return (
      <div className="h-full bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
          <h2 className="text-2xl font-bold text-gray-800">AI Analysis</h2>
          <p className="text-sm text-gray-600 mt-1">Reviewing your code...</p>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="relative mb-8">
              <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
              <Sparkles className="w-8 h-8 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Analyzing Code</h3>
            <p className="text-gray-600 max-w-sm">
              Our AI is carefully reviewing your code for issues, optimizations, and improvements...
            </p>
            <div className="mt-4 flex justify-center space-x-2">
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.2}s` }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col">

      {/* Header */}
      <div className="border-b border-gray-200">
        <div className="p-6 bg-gradient-to-r from-gray-50 to-white">
          <h2 className="text-2xl font-bold text-gray-800">AI Analysis</h2>
          <p className="text-sm text-gray-600 mt-1">
            Detailed code review and suggestions
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">

        {!review && (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <Code2 className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              No Review Yet
            </h3>
            <p className="text-gray-500 max-w-sm">
              Write some code and click "Review Code" to get AI-powered analysis and suggestions.
            </p>
          </div>
        )}

        {/* Issues */}
        {review?.issues?.length > 0 && (
          <div className="bg-gradient-to-br from-red-50 to-orange-50 border border-red-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-red-800">Issues Found</h3>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => handleFeedback('like', 'issues')}
                  className={`p-2 rounded-lg transition-all ${
                    feedback.issues === 'like'
                      ? 'bg-green-100 text-green-600'
                      : 'text-gray-400 hover:text-green-600 hover:bg-green-50'
                  }`}
                >
                  <ThumbsUp className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleFeedback('dislike', 'issues')}
                  className={`p-2 rounded-lg transition-all ${
                    feedback.issues === 'dislike'
                      ? 'bg-red-100 text-red-600'
                      : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                  }`}
                >
                  <ThumbsDown className="w-4 h-4" />
                </button>
              </div>
            </div>
            <ul className="space-y-3">
              {review.issues.map((issue, idx) => (
                <li key={idx} className="flex items-start gap-3 p-3 bg-white/50 rounded-lg border border-red-100">
                  <span className="flex-shrink-0 w-2 h-2 bg-red-500 rounded-full mt-2"></span>
                  <span className="text-gray-700 leading-relaxed">{issue}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Suggestions */}
        {review?.suggestions?.length > 0 && (
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Lightbulb className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-blue-800">Improvement Suggestions</h3>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => handleFeedback('like', 'suggestions')}
                  className={`p-2 rounded-lg transition-all ${
                    feedback.suggestions === 'like'
                      ? 'bg-green-100 text-green-600'
                      : 'text-gray-400 hover:text-green-600 hover:bg-green-50'
                  }`}
                >
                  <ThumbsUp className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleFeedback('dislike', 'suggestions')}
                  className={`p-2 rounded-lg transition-all ${
                    feedback.suggestions === 'dislike'
                      ? 'bg-red-100 text-red-600'
                      : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                  }`}
                >
                  <ThumbsDown className="w-4 h-4" />
                </button>
              </div>
            </div>
            <ul className="space-y-3">
              {review.suggestions.map((suggestion, idx) => (
                <li key={idx} className="flex items-start gap-3 p-3 bg-white/50 rounded-lg border border-blue-100">
                  <span className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2"></span>
                  <span className="text-gray-700 leading-relaxed">{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Refactor Snippet */}
        {review?.refactorSnippet && (
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Code2 className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-green-800">Refactored Code</h3>
              </div>
              <button
                onClick={() => handleCopySnippet(review.refactorSnippet)}
                className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
              >
                <Copy className="w-4 h-4" />
                Copy
              </button>
            </div>
           <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl font-mono text-sm 
                whitespace-pre-wrap break-words border border-gray-700 overflow-x-auto">
  {review.refactorSnippet}
</pre>

          </div>
        )}

        {review && !review.issues?.length && !review.suggestions?.length && !review.refactorSnippet && (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <Sparkles className="w-16 h-16 text-green-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              Perfect Code! 🎉
            </h3>
            <p className="text-gray-500 max-w-sm">
              No issues found. Your code looks great! Keep it up.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default ReviewOutput;
