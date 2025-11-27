import React, { useRef, useEffect } from "react";
import { Play, Trash2, Copy, Download, Upload, Settings } from "lucide-react";

const CodeEditor = ({ code, setCode, onReview, onClear, loading, language }) => {
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  
  useEffect(() => {
    const savedCode = localStorage.getItem("saved_code_snippet");
    if (savedCode) {
      setCode(savedCode);
    }
  }, [setCode]);

  useEffect(() => {
    localStorage.setItem("saved_code_snippet", code);
  }, [code]);

  // Language configurations
  const languageConfigs = {
    python: { placeholder: "# Write your Python code here...\ndef hello_world():\n    print('Hello, World!')" },
    java: { placeholder: "// Write your Java code here...\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, World!\");\n    }\n}" },
    javascript: { placeholder: "// Write your JavaScript code here...\nfunction helloWorld() {\n    console.log('Hello, World!');\n}" },
    typescript: { placeholder: "// Write your TypeScript code here...\nfunction helloWorld(): void {\n    console.log('Hello, World!');\n}" },
    cpp: { placeholder: "// Write your C++ code here...\n#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello, World!\" << endl;\n    return 0;\n}" },
    c: { placeholder: "// Write your C code here...\n#include <stdio.h>\n\nint main() {\n    printf(\"Hello, World!\\n\");\n    return 0;\n}" },
    go: { placeholder: "// Write your Go code here...\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"Hello, World!\")\n}" }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      
      const newCode = code.substring(0, start) + '    ' + code.substring(end);
      setCode(newCode);
      
      setTimeout(() => {
        e.target.selectionStart = e.target.selectionEnd = start + 4;
      }, 0);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code).then(() => {
      alert("Code copied to clipboard!");
    });
  };

  const handleClearCode = () => {
    if (code.trim() && !loading) {
      if (window.confirm("Are you sure you want to clear the code?")) {
        setCode("");
        onClear();
        localStorage.removeItem("saved_code_snippet"); // NEW: clear saved code
      }
    }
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
    e.target.value = '';
  };

  const handleDownloadCode = () => {
    const extensionMap = {
      python: 'py',
      java: 'java',
      javascript: 'js',
      typescript: 'ts',
      cpp: 'cpp',
      c: 'c',
      go: 'go'
    };
    
    const extension = extensionMap[language] || 'txt';
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code.${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [code]);

  return (
    <div className="h-full flex flex-col bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Code Editor</h2>
            <p className="text-sm text-gray-600 mt-1">
              Write or paste your {language} code for AI analysis
            </p>
          </div>
          <div className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium capitalize">
            {language}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={loading}
              className="
                flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 
                rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-300
                disabled:opacity-50 disabled:cursor-not-allowed shadow-sm
              "
            >
              <Upload className="w-4 h-4" />
              Import
            </button>
            
            <button
              onClick={handleDownloadCode}
              disabled={!code.trim() || loading}
              className="
                flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 
                rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-300
                disabled:opacity-50 disabled:cursor-not-allowed shadow-sm
              "
            >
              <Download className="w-4 h-4" />
              Export
            </button>

            <button
              onClick={handleCopyCode}
              disabled={!code.trim() || loading}
              className="
                flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 
                rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-300
                disabled:opacity-50 disabled:cursor-not-allowed shadow-sm
              "
            >
              <Copy className="w-4 h-4" />
              Copy
            </button>

            <button
              onClick={handleClearCode}
              disabled={!code.trim() || loading}
              className="
                flex items-center gap-2 px-4 py-2 text-red-600 bg-white border border-red-200 
                rounded-lg hover:bg-red-50 hover:border-red-300 transition-all duration-300
                disabled:opacity-50 disabled:cursor-not-allowed shadow-sm
              "
            >
              <Trash2 className="w-4 h-4" />
              Clear
            </button>
          </div>

          <button
            onClick={onReview}
            disabled={loading || !code.trim()}
            className={`
              flex items-center gap-3 px-6 py-3 rounded-xl font-semibold text-white shadow-lg
              transition-all duration-300 transform hover:scale-105 hover:shadow-xl
              disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
              ${
                loading 
                ? "bg-gradient-to-r from-gray-400 to-gray-500" 
                : "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              }
            `}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Review Code
              </>
            )}
          </button>
        </div>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept=".py,.java,.js,.ts,.cpp,.c,.go,.txt"
        className="hidden"
      />

      <div className="flex-1 p-6">
        <div className="relative h-full">
          <textarea
            ref={textareaRef}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={languageConfigs[language]?.placeholder || "Write your code here..."}
            className="
              w-full h-full min-h-[500px] p-6 border border-gray-300 rounded-2xl
              bg-gray-50 font-mono text-sm resize-none focus:outline-none
              focus:ring-4 focus:ring-blue-100 focus:border-blue-400
              transition-all duration-300 leading-relaxed
              placeholder-gray-400
            "
            spellCheck="false"
          />
          
          <div className="absolute bottom-4 right-4 flex items-center gap-4 text-xs text-gray-500">
            <span>Lines: {code.split('\n').length}</span>
            <span>Chars: {code.length}</span>
            <span>Tab: 4 spaces</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;
