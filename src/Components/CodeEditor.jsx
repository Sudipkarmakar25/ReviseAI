import React, { useRef, useEffect, useState, useCallback } from "react";
import { 
  Play, 
  Trash2, 
  Copy, 
  Download, 
  Upload, 
  Zap,
  Settings,
  Maximize2,
  Minimize2,
  CheckCircle2,
  AlertCircle,
  History,
  Code2,
  Sparkles,
  Save,
  RotateCcw,
  Search,
  FileCode,
  ChevronDown,
  Eye,
  Split,
  GripVertical,
  Terminal,
  Braces,
  Bug
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CodeEditor = ({
  code,
  setCode,
  onReview,
  onRun,
  onClear,
  loading,
  running,
  language,
  isRefining,
  pollingProgress
}) => {
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const lineNumbersRef = useRef(null);
  const editorContainerRef = useRef(null);
  
  // UI States
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [fontSize, setFontSize] = useState(15);
  const [wordWrap, setWordWrap] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [lineCount, setLineCount] = useState(1);
  const [cursorPosition, setCursorPosition] = useState({ line: 1, column: 1 });
  const [isSaved, setIsSaved] = useState(false);
  const [autoSaveEnabled, setAutoSaveEnabled] = useState(true);
  const [theme, setTheme] = useState("dark"); // dark, light
  const [editorHeight, setEditorHeight] = useState(600); // Default height 600px

  // Load saved code and preferences
  useEffect(() => {
    const savedCode = localStorage.getItem(`saved_code_${language}`);
    const preferences = JSON.parse(localStorage.getItem("editor_preferences") || "{}");
    
    if (savedCode) {
      setCode(savedCode);
      addToHistory(savedCode);
    }
    
    if (preferences.fontSize) setFontSize(preferences.fontSize);
    if (preferences.showLineNumbers !== undefined) setShowLineNumbers(preferences.showLineNumbers);
    if (preferences.wordWrap !== undefined) setWordWrap(preferences.wordWrap);
    if (preferences.autoSaveEnabled !== undefined) setAutoSaveEnabled(preferences.autoSaveEnabled);
    if (preferences.theme) setTheme(preferences.theme);
    if (preferences.editorHeight) setEditorHeight(preferences.editorHeight);
  }, [language, setCode]);

  // Auto-save functionality
  useEffect(() => {
    if (autoSaveEnabled && code) {
      const saveTimeout = setTimeout(() => {
        localStorage.setItem(`saved_code_${language}`, code);
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2000);
      }, 1000);
      
      return () => clearTimeout(saveTimeout);
    }
  }, [code, language, autoSaveEnabled]);

  // Save preferences
  useEffect(() => {
    const preferences = {
      fontSize,
      showLineNumbers,
      wordWrap,
      autoSaveEnabled,
      theme,
      editorHeight
    };
    localStorage.setItem("editor_preferences", JSON.stringify(preferences));
  }, [fontSize, showLineNumbers, wordWrap, autoSaveEnabled, theme, editorHeight]);

  // Update line count
  useEffect(() => {
    const lines = code.split('\n').length;
    setLineCount(lines);
  }, [code]);

  // Sync line numbers scroll
  useEffect(() => {
    const textarea = textareaRef.current;
    const lineNumbers = lineNumbersRef.current;
    
    if (textarea && lineNumbers) {
      const syncScroll = () => {
        lineNumbers.scrollTop = textarea.scrollTop;
      };
      
      textarea.addEventListener('scroll', syncScroll);
      return () => textarea.removeEventListener('scroll', syncScroll);
    }
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl/Cmd + S: Save
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
      // Ctrl/Cmd + Z: Undo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
      }
      // Ctrl/Cmd + Shift + Z: Redo
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'z') {
        e.preventDefault();
        handleRedo();
      }
      // Ctrl/Cmd + F: Search
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        setShowSearch(!showSearch);
      }
      // Ctrl/Cmd + /: Comment line
      if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault();
        toggleComment();
      }
      // F11: Fullscreen
      if (e.key === 'F11') {
        e.preventDefault();
        toggleFullscreen();
      }
      // Escape: Close search/settings
      if (e.key === 'Escape') {
        setShowSearch(false);
        setShowSettings(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [code, showSearch, isFullscreen]);

  // History management
  const addToHistory = (newCode) => {
    if (history[history.length - 1] !== newCode) {
      setHistory(prev => [...prev.slice(0, historyIndex + 1), newCode]);
      setHistoryIndex(prev => prev + 1);
    }
  };

  const handleCodeChange = (newCode) => {
    setCode(newCode);
    addToHistory(newCode);
    
    // Update cursor position
    const textarea = textareaRef.current;
    if (textarea) {
      const cursorPos = textarea.selectionStart;
      const lines = newCode.substr(0, cursorPos).split('\n');
      setCursorPosition({
        line: lines.length,
        column: lines[lines.length - 1].length + 1
      });
    }
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(prev => prev - 1);
      setCode(history[historyIndex - 1]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(prev => prev + 1);
      setCode(history[historyIndex + 1]);
    }
  };

  const handleSave = () => {
    localStorage.setItem(`saved_code_${language}`, code);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleCopyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleClearCode = () => {
    if (code && !confirm('Are you sure you want to clear all code?')) return;
    setCode("");
    setHistory([]);
    setHistoryIndex(-1);
    onClear();
    localStorage.removeItem(`saved_code_${language}`);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newCode = event.target.result;
        setCode(newCode);
        addToHistory(newCode);
      };
      reader.readAsText(file);
    }
    e.target.value = "";
  };

  const handleDownloadCode = () => {
    const extensions = {
      python: 'py', javascript: 'js', typescript: 'ts',
      java: 'java', cpp: 'cpp', c: 'c', go: 'go',
      rust: 'rs', ruby: 'rb'
    };
    const ext = extensions[language] || 'txt';
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `code.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      editorContainerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const toggleComment = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = code.substring(start, end);
    
    const commentSyntax = {
      python: '#', javascript: '//', typescript: '//',
      java: '//', cpp: '//', c: '//', go: '//',
      rust: '//', ruby: '#'
    };
    
    const syntax = commentSyntax[language] || '//';
    const lines = selectedText.split('\n');
    const commented = lines.map(line => syntax + ' ' + line).join('\n');
    
    const newCode = code.substring(0, start) + commented + code.substring(end);
    setCode(newCode);
    addToHistory(newCode);
  };

  const getLanguageColor = () => {
    const colors = {
      python: 'from-blue-400 to-yellow-400',
      javascript: 'from-yellow-400 to-yellow-500',
      typescript: 'from-blue-500 to-blue-600',
      java: 'from-red-500 to-orange-500',
      cpp: 'from-blue-600 to-blue-700',
      go: 'from-cyan-400 to-blue-400',
      rust: 'from-orange-600 to-red-600',
      ruby: 'from-red-500 to-red-600'
    };
    return colors[language] || 'from-gray-400 to-gray-500';
  };

  // Generate line numbers
  const renderLineNumbers = () => {
    const numbers = [];
    for (let i = 1; i <= Math.max(lineCount, 25); i++) {
      numbers.push(
        <div key={i} className="text-right pr-4 text-gray-500 select-none text-sm font-mono">
          {i}
        </div>
      );
    }
    return numbers;
  };

  // Theme-based styles
  const themeStyles = {
    dark: {
      header: 'bg-gray-900 border-gray-800',
      editor: 'bg-gray-900 text-gray-100',
      lineNumbers: 'bg-gray-900 border-gray-800 text-gray-500',
      footer: 'bg-gray-900 border-gray-800 text-gray-400',
      watermark: 'text-gray-700',
      button: 'bg-gray-800 hover:bg-gray-700 text-gray-300',
      input: 'bg-gray-800 border-gray-700 text-gray-100',
    },
    light: {
      header: 'bg-gray-50 border-gray-200',
      editor: 'bg-gray-50 text-gray-900',
      lineNumbers: 'bg-gray-100 border-gray-200 text-gray-500',
      footer: 'bg-gray-50 border-gray-200 text-gray-500',
      watermark: 'text-gray-300',
      button: 'bg-white hover:bg-gray-100 text-gray-700',
      input: 'bg-white border-gray-200 text-gray-900',
    }
  };

  const currentTheme = themeStyles[theme];

  return (
    <div 
      ref={editorContainerRef}
      className={`h-full flex flex-col rounded-lg border overflow-hidden ${
        theme === 'dark' ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'
      } ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}
      style={{ minHeight: isFullscreen ? '100vh' : `${editorHeight}px` }}
    >
      
      {/* HEADER */}
      <div className={`flex items-center justify-between px-5 py-4 border-b ${currentTheme.header}`}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${getLanguageColor()} flex items-center justify-center shadow-lg`}>
              <Braces className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-100 flex items-center gap-2">
                Code Editor
                <span className="text-xs font-medium text-gray-400 px-3 py-1 bg-gray-800 rounded-md border border-gray-700">
                  {language.toUpperCase()}
                </span>
              </h2>
              <div className="flex items-center gap-3 text-xs text-gray-400 mt-0.5">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  Ln {cursorPosition.line}, Col {cursorPosition.column}
                </span>
                <span className="text-gray-600">•</span>
                <span className="flex items-center gap-1">
                  <FileCode className="w-3 h-3" />
                  {lineCount} lines
                </span>
                {isSaved && (
                  <motion.span 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-green-400 flex items-center gap-1 bg-green-900/30 px-2 py-0.5 rounded"
                  >
                    <CheckCircle2 className="w-3 h-3" /> Saved
                  </motion.span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Refining Progress */}
          {isRefining && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-3 mr-3 bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-700"
            >
              <div className="w-28 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${pollingProgress}%` }}
                />
              </div>
              <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
              <span className="text-xs text-gray-300">Refining...</span>
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className={`flex items-center gap-1 rounded-lg border p-1.5 ${
            theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <button
              onClick={() => fileInputRef.current?.click()}
              className={`p-2 rounded transition-all relative group ${currentTheme.button}`}
              title="Upload File"
            >
              <Upload className="w-4 h-4" />
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs bg-gray-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                Upload
              </span>
            </button>

            <button
              onClick={handleDownloadCode}
              className={`p-2 rounded transition-all relative group ${currentTheme.button}`}
              title="Download File"
            >
              <Download className="w-4 h-4" />
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs bg-gray-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                Download
              </span>
            </button>

            <button
              onClick={handleCopyCode}
              className={`p-2 rounded transition-all relative group ${currentTheme.button}`}
              title="Copy Code"
            >
              {copySuccess ? (
                <CheckCircle2 className="w-4 h-4 text-green-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs bg-gray-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                Copy
              </span>
            </button>

            <button
              onClick={handleUndo}
              disabled={historyIndex <= 0}
              className={`p-2 rounded transition-all relative group ${currentTheme.button} disabled:opacity-30`}
              title="Undo (Ctrl+Z)"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs bg-gray-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                Undo
              </span>
            </button>

            <div className="relative">
              <button
                onClick={() => setShowSettings(!showSettings)}
                className={`p-2 rounded transition-all ${currentTheme.button}`}
                title="Settings"
              >
                <Settings className="w-4 h-4" />
              </button>
              
              <AnimatePresence>
                {showSettings && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-full mt-2 w-72 bg-gray-800 rounded-lg shadow-xl border border-gray-700 p-4 z-50"
                  >
                    <h3 className="font-semibold text-gray-100 mb-4">Editor Settings</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm text-gray-300 block mb-2">
                          Font Size: {fontSize}px
                        </label>
                        <input
                          type="range"
                          min="10"
                          max="20"
                          value={fontSize}
                          onChange={(e) => setFontSize(Number(e.target.value))}
                          className="w-full accent-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="text-sm text-gray-300 block mb-2">
                          Editor Height: {editorHeight}px
                        </label>
                        <input
                          type="range"
                          min="400"
                          max="1000"
                          step="50"
                          value={editorHeight}
                          onChange={(e) => setEditorHeight(Number(e.target.value))}
                          className="w-full accent-blue-500"
                        />
                      </div>
                      
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={showLineNumbers}
                          onChange={(e) => setShowLineNumbers(e.target.checked)}
                          className="rounded accent-blue-500"
                        />
                        <span className="text-sm text-gray-300">Show line numbers</span>
                      </label>
                      
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={wordWrap}
                          onChange={(e) => setWordWrap(e.target.checked)}
                          className="rounded accent-blue-500"
                        />
                        <span className="text-sm text-gray-300">Word wrap</span>
                      </label>
                      
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={autoSaveEnabled}
                          onChange={(e) => setAutoSaveEnabled(e.target.checked)}
                          className="rounded accent-blue-500"
                        />
                        <span className="text-sm text-gray-300">Auto-save</span>
                      </label>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={toggleFullscreen}
              className={`p-2 rounded transition-all relative group ${currentTheme.button}`}
              title="Fullscreen (F11)"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>

          <div className="w-px h-6 bg-gray-700 mx-2" />

          <button
            onClick={handleClearCode}
            className="px-4 py-2 bg-red-900/30 hover:bg-red-900/50 text-red-400 rounded-lg transition-colors flex items-center gap-2 border border-red-900/50"
          >
            <Trash2 className="w-4 h-4" />
            <span className="text-sm font-medium">Clear</span>
          </button>

          <button
            onClick={onRun}
            disabled={running || !code.trim()}
            className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg shadow-green-900/20 font-medium"
          >
            {running ? (
              <>
                <motion.div
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                Running...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                Run
              </>
            )}
          </button>

          <button
            onClick={onReview}
            disabled={loading || !code.trim()}
            className="px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg shadow-blue-900/20 font-medium"
          >
            {loading ? (
              <>
                <motion.div
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                Reviewing...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Review
              </>
            )}
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <AnimatePresence>
        {showSearch && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-b border-gray-800 bg-gray-900 px-5 py-3 flex items-center gap-3"
          >
            <Search className="w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search in code... (Press ESC to close)"
              className="flex-1 bg-transparent border-none focus:outline-none text-sm text-gray-100 placeholder-gray-500"
              autoFocus
            />
            <button
              onClick={() => setShowSearch(false)}
              className="text-gray-500 hover:text-gray-300 transition-colors"
            >
              <AlertCircle className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        className="hidden"
        accept=".py,.js,.ts,.java,.cpp,.c,.go,.rs,.rb,.txt"
      />

      {/* Editor Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {showLineNumbers && (
          <div
            ref={lineNumbersRef}
            className={`py-5 overflow-hidden border-r ${currentTheme.lineNumbers}`}
            style={{ fontSize: `${fontSize}px`, lineHeight: '1.6' }}
          >
            <div className="opacity-50">
              {renderLineNumbers()}
            </div>
          </div>
        )}
        
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={code}
            onChange={(e) => handleCodeChange(e.target.value)}
            className={`w-full h-full px-5 py-5 font-mono focus:outline-none resize-none ${
              wordWrap ? 'whitespace-pre-wrap' : 'whitespace-pre'
            } ${currentTheme.editor}`}
            style={{ 
              fontSize: `${fontSize}px`, 
              lineHeight: '1.6',
              fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', 'Consolas', monospace"
            }}
            placeholder={`Write your ${language} code here...`}
            spellCheck="false"
            wrap={wordWrap ? 'soft' : 'off'}
          />
          
          {/* Enhanced Watermark when empty */}
          {!code && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="text-center">
                <motion.div
                  animate={{ 
                    y: [0, -10, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Terminal className="w-20 h-20 mx-auto mb-4 text-gray-700 opacity-40" />
                </motion.div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">Start Coding</h3>
                <p className="text-gray-600 text-sm max-w-md mx-auto">
                  Write your {language} code here or upload a file to get started
                </p>
                <div className="flex items-center justify-center gap-3 mt-4 text-xs text-gray-600">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    Ctrl+S to save
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                    Ctrl+F to search
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                    Ctrl+/ to comment
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className={`px-5 py-2.5 border-t flex items-center justify-between text-xs ${currentTheme.footer}`}>
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${autoSaveEnabled ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`} />
            {autoSaveEnabled ? 'Auto-save on' : 'Auto-save off'}
          </span>
          <span className="flex items-center gap-1">
            <Bug className="w-3 h-3" />
            UTF-8
          </span>
          <span className="flex items-center gap-1">
            <Code2 className="w-3 h-3" />
            {language}
          </span>
          {history.length > 0 && (
            <span className="text-gray-500">
              History: {historyIndex + 1}/{history.length}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <kbd className="px-2 py-0.5 bg-gray-800 rounded text-gray-400 text-xs">Ctrl+S</kbd>
            <span className="text-gray-500">Save</span>
          </span>
          <span className="text-gray-600">•</span>
          <span className="flex items-center gap-1">
            <kbd className="px-2 py-0.5 bg-gray-800 rounded text-gray-400 text-xs">Ctrl+F</kbd>
            <span className="text-gray-500">Search</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;