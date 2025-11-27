import React from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Phone, MessageCircle, MapPin, User } from "lucide-react";

const Contact = () => {
  const navigate = useNavigate();

  const contactMethods = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      value: "sudipk166@gmail.com",
      description: "Send me an email anytime"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      value: "+91 8837484660",
      description: "Mon to Fri, 9AM to 6PM"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Chat",
      value: "Available 24/7",
      description: "Instant support"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 px-6 py-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-12">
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
            <h1 className="text-4xl font-bold text-gray-800">Contact</h1>
            <p className="text-gray-600 mt-1">Here are my details</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/20">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-6">
                Contact Information
              </h2>

              <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                Want to connect? Below you’ll find all my primary contact and location details.
              </p>

              <div className="space-y-6">
                {contactMethods.map((method, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-r from-white to-blue-50 shadow-lg border border-blue-100"
                  >
                    <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
                      {method.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 text-lg">{method.title}</h3>
                      <p className="text-gray-700 font-medium mt-1">{method.value}</p>
                      <p className="text-gray-600 text-sm mt-1">{method.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Profile Card Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/20">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              Developer Details
            </h2>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-50 to-purple-50 border border-purple-200 shadow-xl space-y-6">

              {/* Profile Icon */}
              <div className="flex justify-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                  <User className="w-10 h-10 text-white" />
                </div>
              </div>

              {/* Name */}
              <h3 className="text-3xl font-bold text-center text-gray-800">
                Sudip Karmakar
              </h3>

              {/* Role */}
              <p className="text-center text-lg text-gray-700 font-medium">
                Computer Science Engineer
              </p>

              {/* Location */}
              <div className="flex items-center justify-center gap-3 text-gray-700 text-lg">
                <MapPin className="w-6 h-6 text-blue-600" />
                <span className="font-medium">
                  Santirbazar, South Tripura — 799144
                </span>
              </div>

              {/* Wide Divider */}
              <div className="w-full h-[2px] bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 rounded-full"></div>

              <p className="text-gray-700 text-center leading-relaxed">
                Feel free to contact me through any method listed here.  
                I’m always open to discussing new ideas, opportunities, and collaborations.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
