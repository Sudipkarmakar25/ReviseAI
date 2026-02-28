import React from "react";
import { Check, Sparkles } from "lucide-react";

import pythonIcon from "../assets/Python-PNG-Image.png";
import javaIcon from "../assets/Java image.png";
import cIcon from "../assets/C image.png";
import cppIcon from "../assets/C++ image.png";
import jsIcon from "../assets/Javascript image.png";
import tsIcon from "../assets/ts image.png";
import goIcon from "../assets/go image.png";
import kotlinIcon from "../assets/Kotlin Image.webp"

const LanguagesSidebar = ({ language, setLanguage }) => {
  const languages = [
    { 
      id: "python", 
      icon: pythonIcon, 
      label: "Python",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      id: "java", 
      icon: javaIcon, 
      label: "Java",
      color: "from-red-500 to-orange-500"
    },
    { 
      id: "javascript", 
      icon: jsIcon, 
      label: "Js",
      color: "from-yellow-400 to-yellow-600"
    },
    { 
      id: "typescript", 
      icon: tsIcon, 
      label: "Ts",
      color: "from-blue-600 to-blue-800"
    },
    { 
      id: "cpp", 
      icon: cppIcon, 
      label: "C++",
      color: "from-pink-500 to-purple-600"
    },
    { 
      id: "c", 
      icon: cIcon, 
      label: "C",
      color: "from-gray-600 to-gray-800"
    },
    { 
      id: "go", 
      icon: goIcon, 
      label: "Go",
      color: "from-cyan-500 to-teal-600"
    },
    {
      id:"Kotlin",
      label:"Kotlin",
      icon:kotlinIcon
    }
  ];

  return (
    <div className="sidebar h-screen bg-white/80 backdrop-blur-sm border-r border-gray-200 shadow-sm overflow-y-auto">

      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-lg">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <h2 className="text-lg font-bold text-gray-800">Languages</h2>
        </div>
    
      </div>

      {/* Language List */}
      <div className="p-4 space-y-3">
        {languages.map((lang) => (
          <button
            key={lang.id}
            onClick={() => setLanguage(lang.id)}
            className={`
              relative w-full p-4 rounded-2xl text-left transition-all duration-300 group
              ${language === lang.id
                ? "bg-gradient-to-r shadow-lg scale-[1.02]"
                : "bg-white hover:bg-gray-50 hover:shadow-md border border-gray-100"
              }
              ${language === lang.id ? lang.color : ""}
            `}
          >
            {/* Selection Indicator */}
            {language === lang.id && (
              <div className="absolute -top-1 -right-1 p-1 bg-white rounded-full shadow-lg">
                <div className={`p-1 rounded-full bg-gradient-to-r ${lang.color}`}>
                  <Check className="w-3 h-3 text-white" />
                </div>
              </div>
            )}

            <div className="flex items-center gap-3">
              {/* Language Icon */}
              <div className={`
                relative flex-shrink-0 p-2 rounded-xl shadow-md transition-all duration-300
                ${language === lang.id 
                  ? "bg-white/20" 
                  : "bg-gradient-to-br from-gray-50 to-white border border-gray-200"
                }
              `}>
                <img
                  src={lang.icon}
                  alt={lang.label}
                  className="w-8 h-8 object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* Language Info */}
              <div className="flex-1 min-w-0">
                <h3 className={`
                  font-semibold text-sm transition-colors duration-300
                  ${language === lang.id ? "text-white" : "text-gray-800"}
                `}>
                  {lang.label}
                </h3>
                <p className={`
                  text-xs transition-colors duration-300 mt-1
                  ${language === lang.id ? "text-white/90" : "text-gray-600"}
                `}>
                  {lang.description}
                </p>
              </div>
            </div>

            {/* Hover Effect Border */}
            <div className={`
              absolute inset-0 rounded-2xl border-2 pointer-events-none transition-all duration-300
              ${language === lang.id 
                ? "border-white/30" 
                : "border-transparent group-hover:border-gray-200"
              }
            `}></div>
          </button>
        ))}
      </div>


    </div>
  );
};

export default LanguagesSidebar;