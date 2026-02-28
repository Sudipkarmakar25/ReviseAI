import React, { useRef, useEffect } from "react";
import { Play, Trash2, Copy, Download, Upload, Zap } from "lucide-react";

const CodeEditor = ({
  code,
  setCode,
  onReview,
  onRun,
  onClear,
  loading,
  running,
  language,
}) => {
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  // Load saved code
  useEffect(() => {
    const savedCode = localStorage.getItem("saved_code_snippet");
    if (savedCode) setCode(savedCode);
  }, [setCode]);

  useEffect(() => {
    localStorage.setItem("saved_code_snippet", code);
  }, [code]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
  };

  const handleClearCode = () => {
    setCode("");
    onClear();
    localStorage.removeItem("saved_code_snippet");
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCode(event.target.result);
      };
      reader.readAsText(file);
    }
    e.target.value = "";
  };

  const handleDownloadCode = () => {
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `code.${language}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-lg border border-gray-200">

      {/* HEADER */}
      <div className="flex items-center justify-between p-4 border-b bg-gray-50">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Code Editor</h2>
          <p className="text-sm text-gray-600">
            Write your {language} code
          </p>
        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-2 border rounded-lg bg-white"
          >
            <Upload className="w-4 h-4" />
          </button>

          <button
            onClick={handleDownloadCode}
            className="px-3 py-2 border rounded-lg bg-white"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            onClick={handleCopyCode}
            className="px-3 py-2 border rounded-lg bg-white"
          >
            <Copy className="w-4 h-4" />
          </button>

          <button
            onClick={handleClearCode}
            className="px-3 py-2 border rounded-lg bg-red-100 text-red-600"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          {/* RUN BUTTON */}
          <button
            onClick={onRun}
            disabled={running || !code.trim()}
            className="px-4 py-2 bg-green-600 text-white rounded-lg disabled:opacity-50"
          >
            {running ? "Running..." : (
              <>
                <Zap className="w-4 h-4 inline mr-1" />
                Run
              </>
            )}
          </button>

          {/* REVIEW BUTTON */}
          <button
            onClick={onReview}
            disabled={loading || !code.trim()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
          >
            {loading ? "Reviewing..." : (
              <>
                <Play className="w-4 h-4 inline mr-1" />
                Review
              </>
            )}
          </button>

        </div>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        className="hidden"
      />

      {/* TEXTAREA */}
      <div className="flex-1 p-4">
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full h-full min-h-[500px] p-4 border rounded-lg font-mono text-sm bg-gray-50 focus:outline-none"
          placeholder="Write your code here..."
          spellCheck="false"
        />
      </div>
    </div>
  );
};

export default CodeEditor;