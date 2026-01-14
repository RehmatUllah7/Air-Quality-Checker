import React from 'react';

interface LandingScreenProps {
  onSniff: () => void;
}

const LandingScreen: React.FC<LandingScreenProps> = ({ onSniff }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-30 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://d64gsuwffb70l.cloudfront.net/68ae413069575bb18c789192_1756250458697_42e785fd.webp)'
        }}
      />
      
      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full opacity-60 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="text-center z-10 px-4">
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 tracking-tight">
          Air Quality
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
            Checker
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Advanced AI-powered atmospheric analysis technology
        </p>

        {/* Main Button */}
        <button
          onClick={onSniff}
          className="group relative px-12 py-6 text-2xl md:text-3xl font-bold text-white bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full hover:from-cyan-400 hover:to-purple-400 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-cyan-500/25"
        >
          <span className="relative z-10">🌬️ Sniff My Air!</span>
          
          {/* Glow Effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
        </button>
        
        <p className="text-sm text-gray-400 mt-6">
          * Results may contain traces of humor
        </p>
      </div>
    </div>
  );
};

export default LandingScreen;