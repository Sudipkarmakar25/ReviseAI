import React from "react";
import { useNavigate } from "react-router-dom";
import { Code, Shield, Zap, Users } from "lucide-react";

const About = () => {
  const navigate = useNavigate();
 console.log("sudip")
  const features = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Multi-Language Support",
      description: "Supports Python, Java, C++, JavaScript, TypeScript, Go, and more with language-specific analysis."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Security Focused",
      description: "Identifies potential security vulnerabilities and suggests secure coding practices."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Performance Optimization",
      description: "Analyzes time and space complexity, suggests performance improvements and optimizations."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Beginner Friendly",
      description: "Provides educational feedback to help developers learn and improve their coding skills."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-6 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate("/")}
            className="
              flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-xl shadow-lg
              hover:bg-blue-50 transition-all duration-300 font-semibold
              border border-blue-200 hover:shadow-xl
            "
          >
            <span>←</span>
            Back to Editor
          </button>
          <div className="text-right">
            <h1 className="text-4xl font-bold text-gray-800">ReviseAI</h1>
            <p className="text-gray-600 mt-1">Intelligent Code Review Assistant</p>
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-12 mb-12 border border-white/20">
          <div className="text-center mb-8">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              About ReviseAI
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
              ReviseAI is an advanced code review assistant that leverages artificial intelligence 
              to help developers write cleaner, safer, and more optimized code in real-time.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="text-blue-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* How It Works */}
          <div className="mt-16">
            <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
              How It Works
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { step: "1", title: "Write Code", desc: "Write or paste your code in the supported editor" },
                { step: "2", title: "AI Analysis", desc: "Our AI analyzes your code for issues and improvements" },
                { step: "3", title: "Get Feedback", desc: "Receive detailed, actionable feedback instantly" }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 shadow-lg">
                    {item.step}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h4>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-center mt-16 pt-8 border-t border-gray-200">
            <p className="text-gray-700 text-lg">
              Built with modern technologies including React, Spring Boot, and advanced AI models.
            </p>
            <p className="text-gray-600 mt-4 flex items-center justify-center gap-2">
              Crafted with <span className="text-red-500">❤️</span> by Sudip
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;