import React, { useState, useEffect } from "react";

interface ResultScreenProps {
  onReset: () => void;
}

const funnySubtitles = ["Too spicy for lungs 🌶️"];

const ResultScreen: React.FC<ResultScreenProps> = ({ onReset }) => {
  const [subtitle, setSubtitle] = useState("");

  useEffect(() => {
    setSubtitle(
      funnySubtitles[Math.floor(Math.random() * funnySubtitles.length)]
    );
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-red-400 rounded-full opacity-40 animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${1 + Math.random()}s`,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="text-center z-10 px-4 max-w-4xl">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl text-gray-300 mb-4">
            Air Quality Index:
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Smells like...
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400 mt-2">
              biryani!
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-red-500/20">
          <p className="text-xl md:text-2xl text-red-300 font-medium">
            {subtitle}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={onReset}
            className="group relative px-8 py-4 text-xl font-bold text-white bg-gradient-to-r from-red-500 to-orange-500 rounded-full hover:from-red-400 hover:to-orange-400 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-red-500/25"
          >
            <span className="relative z-10">🌬️ Sniff Again!</span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-red-500 to-orange-500 blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
          </button>

          <p className="text-gray-400 text-sm">
            * Results may vary based on your imagination
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;
