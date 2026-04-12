import React from "react";
import { Check, Sparkles, Code2 } from "lucide-react";

import pythonIcon from "../assets/Python-PNG-Image.png";
import javaIcon from "../assets/Java image.png";
import cIcon from "../assets/C image.png";
import cppIcon from "../assets/C++ image.png";
import jsIcon from "../assets/Javascript image.png";
import tsIcon from "../assets/ts image.png";
import goIcon from "../assets/go image.png";
import kotlinIcon from "../assets/Kotlin Image.webp";

const LanguagesSidebar = ({ language, setLanguage }) => {
  const languages = [
    { 
      id: "python", 
      icon: pythonIcon, 
      label: "Python",
      color: "from-blue-600 to-blue-400"
    },
    { 
      id: "java", 
      icon: javaIcon, 
      label: "Java",
      color: "from-orange-600 to-red-500"
    },
    { 
      id: "javascript", 
      icon: jsIcon, 
      label: "JavaScript",
      color: "from-yellow-500 to-yellow-400"
    },
    { 
      id: "typescript", 
      icon: tsIcon, 
      label: "TypeScript",
      color: "from-blue-700 to-blue-500"
    },
    { 
      id: "cpp", 
      icon: cppIcon, 
      label: "C++",
      color: "from-indigo-600 to-purple-500"
    },
    { 
      id: "c", 
      icon: cIcon, 
      label: "C",
      color: "from-gray-700 to-gray-500"
    },
    { 
      id: "go", 
      icon: goIcon, 
      label: "Go",
      color: "from-cyan-600 to-teal-500"
    },
    {
      id: "kotlin",
      icon: kotlinIcon,
      label: "Kotlin",
      color: "from-purple-600 to-pink-500"
    }
  ];

  return (
    <aside className="h-full bg-gray-50/80 backdrop-blur-md border-r border-gray-200 flex flex-col shadow-sm">
      
      {/* Sidebar Header */}
      <div className="p-6 border-b border-gray-200 bg-white/40">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-100">
            <Code2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900 leading-tight">Language</h2>
            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Workspace</p>
          </div>
        </div>
      </div>

      {/* Scrollable Language List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
        {languages.map((lang) => {
          const isActive = language === lang.id;
          
          return (
            <button
              key={lang.id}
              onClick={() => setLanguage(lang.id)}
              className={`
                relative w-full group flex items-center gap-4 p-3.5 rounded-2xl transition-all duration-200
                ${isActive 
                  ? "bg-white shadow-md ring-1 ring-gray-200 translate-x-1" 
                  : "hover:bg-white/50 hover:translate-x-1"
                }
              `}
            >
              {/* Icon Container */}
              <div className={`
                flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300
                ${isActive 
                  ? `bg-gradient-to-br ${lang.color} shadow-lg shadow-gray-200` 
                  : "bg-white border border-gray-100 shadow-sm group-hover:border-gray-300"
                }
              `}>
                <img
                  src={lang.icon}
                  alt={lang.label}
                  className={`w-7 h-7 object-contain transition-transform duration-300 
                    ${isActive ? "brightness-110 scale-105" : "grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-110"}
                  `}
                />
              </div>

              {/* Text Info - Increased Font Sizes here */}
              <div className="flex-1 text-left min-w-0">
                <p className={`text-sm font-bold transition-colors ${isActive ? "text-gray-900" : "text-gray-700"}`}>
                  {lang.label}
                </p>
                <p className={`text-[11px] font-medium transition-colors ${isActive ? "text-gray-500" : "text-gray-400"}`}>
                  {lang.description}
                </p>
              </div>

              {/* Selection Dot */}
              {isActive && (
                <div className="flex-shrink-0">
                  <div className="h-2 w-2 rounded-full bg-indigo-600 shadow-[0_0_8px_rgba(79,70,229,0.6)]"></div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="p-5 border-t border-gray-200 bg-white/20">
        <div className="flex items-center justify-center gap-2.5 px-3 py-2.5 rounded-xl bg-indigo-600 shadow-lg shadow-indigo-100">
          <Sparkles className="w-4 h-4 text-white animate-pulse" />
          <span className="text-xs font-bold text-white uppercase tracking-tight">AI Active</span>
        </div>
      </div>
    </aside>
  );
};

export default LanguagesSidebar;