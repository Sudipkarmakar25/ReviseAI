import React from "react";
import { Code2, Heart, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" }
  ];

  const socialLinks = [
    {
      icon: <Github className="w-5 h-5" />,
      href: "https://github.com",
      label: "GitHub"
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      href: "https://linkedin.com",
      label: "LinkedIn"
    },
    {
      icon: <Mail className="w-5 h-5" />,
      href: "mailto:sudipk166@gmail.com",
      label: "Email"
    }
  ];

  return (
    <footer className="w-full bg-gradient-to-r from-gray-900 to-gray-800 text-white mt-auto">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                ReviseAI
              </span>
            </div>
            <p className="text-gray-300 leading-relaxed max-w-md mb-6">
              An intelligent code review assistant that helps developers write cleaner, 
              safer, and more optimized code using advanced AI analysis.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    p-3 bg-gray-700 rounded-xl text-gray-300 
                    hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 
                    hover:text-white hover:shadow-lg
                    transition-all duration-300 transform hover:scale-110
                  "
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.path}
                    className="
                      text-gray-300 hover:text-white transition-colors duration-300
                      hover:translate-x-1 transform inline-block
                    "
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Technology</h3>
            <ul className="space-y-2 text-gray-300">
              <li>React.js</li>
              <li>Spring Boot</li>
              <li>PostgreSQL</li>
              <li>OpenAI API</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-2 text-gray-300 mb-4 md:mb-0">
            <span>© {currentYear} ReviseAI. All rights reserved.</span>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-gray-300">
            <a href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>

          <div className="flex items-center gap-2 text-gray-300 mt-4 md:mt-0">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>by Sudip</span>
          </div>
        </div>
      </div>

      {/* Gradient Accent */}
      <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500"></div>
    </footer>
  );
};

export default Footer;