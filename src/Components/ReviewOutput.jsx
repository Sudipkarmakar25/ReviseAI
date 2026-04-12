import React, { useState, useEffect } from "react";
import { 
  AlertTriangle, 
  Lightbulb, 
  Code2, 
  Copy, 
  ThumbsUp, 
  ThumbsDown,
  Sparkles,
  Zap,
  ChevronRight,
  Loader2 // Added for a spinning effect
} from "lucide-react";

const ReviewOutput = ({ review, loading, isRefining, hasAdvanced, onUpgrade }) => {
  const [feedback, setFeedback] = useState({});
  const [statusIdx, setStatusIdx] = useState(0);

  // Status messages for the Deep Scan phase
  const statusMessages = [
    "Reading the code...",
    "Parsing AST structure...",
    "Checking vulnerabilities...",
    "Analyzing complexity (O-notation)...",
    "Generating AI response...",
    "Finalizing refinement..."
  ];

  // Logic to cycle through status messages when isRefining is true
  useEffect(() => {
    let interval;
    if (isRefining && !hasAdvanced) {
      interval = setInterval(() => {
        setStatusIdx((prev) => (prev + 1) % statusMessages.length);
      }, 3500); // Change message every 3.5 seconds
    } else {
      setStatusIdx(0);
    }
    return () => clearInterval(interval);
  }, [isRefining, hasAdvanced]);

  const handleCopySnippet = (snippet) => {
    navigator.clipboard.writeText(snippet).then(() => {
      alert("Code snippet copied to clipboard!");
    });
  };

  const handleFeedback = (type, section) => {
    setFeedback(prev => ({ ...prev, [section]: type }));
  };

  if (loading) {
    return (
      <div className="h-full bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col">
        {/* ... (Your existing loading UI) */}
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white text-center">
            <h2 className="text-2xl font-bold text-gray-800">AI Analysis</h2>
        </div>
        <div className="flex-1 flex items-center justify-center p-8 text-center">
            <div>
              <div className="w-20 h-20 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto mb-6"></div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Analyzing Code</h3>
              <p className="text-gray-500 text-sm max-w-xs mx-auto">Performing initial fast scan...</p>
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col relative overflow-hidden">
      
      {/* HEADER SECTION */}
      <div className="border-b border-gray-200 sticky top-0 bg-white/90 backdrop-blur-md z-20">
        <div className="p-5 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-800 tracking-tight">Review Results</h2>
            
            {/* DYNAMIC DEEP SCAN INDICATOR */}
            {isRefining && !hasAdvanced ? (
              <div className="flex items-center gap-2 mt-1.5">
                <Loader2 size={12} className="text-blue-600 animate-spin" />
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest transition-all duration-500">
                  {statusMessages[statusIdx]}
                </span>
              </div>
            ) : (
              <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mt-1">
                {hasAdvanced ? "Advanced scan complete" : "Standard scan complete"}
              </p>
            )}
          </div>

          {/* UPGRADE ACTION */}
          {hasAdvanced && (
            <button
              onClick={onUpgrade}
              className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-[10px] font-black uppercase tracking-tighter rounded-lg shadow-lg transform active:scale-95 transition-all animate-bounce"
            >
              <Zap size={12} fill="currentColor" />
              Check the Deep Scan
            </button>
          )}
        </div>
      </div>

      {/* CONTENT SCROLL AREA */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        
        {!review && (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="p-4 bg-gray-50 rounded-full mb-4">
              <Code2 className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-sm font-semibold text-gray-600">Waiting for Code</h3>
            <p className="text-xs text-gray-400 mt-1 max-w-[180px]">
              Paste your code in the editor and click "Review" to begin.
            </p>
          </div>
        )}

        {/* ISSUES CARD */}
        {review?.issues?.length > 0 && (
          <div className="bg-white border border-red-100 rounded-xl overflow-hidden shadow-sm">
            <div className="p-3 bg-red-50/50 border-b border-red-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <span className="text-xs font-bold text-red-900 uppercase tracking-wide">Critical Issues</span>
              </div>
              <div className="flex gap-1">
                <button onClick={() => handleFeedback('like', 'issues')} className={`p-1 rounded ${feedback.issues === 'like' ? 'text-green-600' : 'text-gray-400'}`}><ThumbsUp size={12} /></button>
                <button onClick={() => handleFeedback('dislike', 'issues')} className={`p-1 rounded ${feedback.issues === 'dislike' ? 'text-red-600' : 'text-gray-400'}`}><ThumbsDown size={12} /></button>
              </div>
            </div>
            <div className="p-3 space-y-2">
              {review.issues.map((issue, idx) => (
                <div key={idx} className="flex gap-2 text-xs text-gray-700 items-start">
                  <ChevronRight size={14} className="text-red-400 mt-0.5 shrink-0" />
                  <p className="leading-relaxed font-medium">{issue}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUGGESTIONS CARD */}
        {review?.suggestions?.length > 0 && (
          <div className="bg-white border border-blue-100 rounded-xl overflow-hidden shadow-sm">
            <div className="p-3 bg-blue-50/50 border-b border-blue-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold text-blue-900 uppercase tracking-wide">Optimizations</span>
              </div>
              <div className="flex gap-1">
                <button onClick={() => handleFeedback('like', 'suggestions')} className={`p-1 rounded ${feedback.suggestions === 'like' ? 'text-green-600' : 'text-gray-400'}`}><ThumbsUp size={12} /></button>
                <button onClick={() => handleFeedback('dislike', 'suggestions')} className={`p-1 rounded ${feedback.suggestions === 'dislike' ? 'text-red-600' : 'text-gray-400'}`}><ThumbsDown size={12} /></button>
              </div>
            </div>
            <div className="p-3 space-y-2">
              {review.suggestions.map((sug, idx) => (
                <div key={idx} className="flex gap-2 text-xs text-gray-700 items-start">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 shrink-0" />
                  <p className="leading-relaxed">{sug}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REFACTOR SNIPPET */}
        {review?.refactorSnippet && (
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-green-600" />
                <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">Refactored Code</span>
              </div>
              <button 
                onClick={() => handleCopySnippet(review.refactorSnippet)}
                className="text-[10px] flex items-center gap-1 font-black text-blue-600 hover:text-blue-800 transition-colors uppercase tracking-widest"
              >
                <Copy size={12} />
                Copy
              </button>
            </div>
            <div className="relative group">
              <pre className="bg-gray-900 text-gray-300 p-4 rounded-xl font-mono text-[11px] leading-relaxed whitespace-pre-wrap break-words border border-gray-800 shadow-2xl max-h-[400px] overflow-y-auto">
                {review.refactorSnippet}
              </pre>
            </div>
          </div>
        )}

        {/* PERFECT STATE */}
        {review && !review.issues?.length && !review.suggestions?.length && (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <Sparkles className="w-12 h-12 text-yellow-400 mb-3 animate-pulse" />
            <h3 className="text-sm font-bold text-gray-800">Clean Code! 🎉</h3>
            <p className="text-[11px] text-gray-500 mt-1">Our AI found zero issues. Your code is production-ready!</p>
          </div>
        )}
      </div>

      {/* FOOTER STATS */}
      {review && (
        <div className="p-3 bg-gray-50 border-t border-gray-100 flex justify-center">
          <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">
            {hasAdvanced ? "Refined by Deep Thinking Engine" : "Processed by Fast Engine"}
          </span>
        </div>
      )}
    </div>
  );
};

export default ReviewOutput;