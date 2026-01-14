import React, { useState, useEffect } from 'react';

interface ScanningScreenProps {
  onComplete: () => void;
}

const scanningSteps = [
  "Sniffing your microphone… ",
  "Measuring fart frequency… ",
  "Calibrating biryani particles in atmosphere… ",
  "Scanning neighbor's barbecue smoke… ",
  "Analyzing cow gossip levels… ",
  "Running final lung test on potato server… "
];

const ScanningScreen: React.FC<ScanningScreenProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < scanningSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(stepInterval);
          setTimeout(onComplete, 1000);
          return prev;
        }
      });
    }, 1500);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev < 100) {
          return prev + 2;
        }
        return prev;
      });
    }, 100);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center relative overflow-hidden">
      {/* Radar Scanner */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className="w-96 h-96 opacity-20 animate-spin"
          style={{
            backgroundImage: 'url(https://d64gsuwffb70l.cloudfront.net/68ae413069575bb18c789192_1756250462853_772916dc.webp)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            animationDuration: '4s'
          }}
        />
      </div>

      {/* Main Content */}
      <div className="text-center z-10 px-4 max-w-2xl">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">
            SCANNING
          </span>
        </h2>

        {/* Progress Bar */}
        <div className="w-full bg-gray-700 rounded-full h-3 mb-8 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-green-400 to-cyan-400 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Scanning Steps */}
        <div className="space-y-4 mb-8">
          {scanningSteps.map((step, index) => (
            <div
              key={index}
              className={`text-lg md:text-xl transition-all duration-500 ${
                index <= currentStep 
                  ? 'text-green-400 opacity-100 transform translate-x-0' 
                  : 'text-gray-500 opacity-50 transform translate-x-4'
              }`}
            >
              {index === currentStep && (
                <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse" />
              )}
              {step}
              {index < currentStep && <span className="ml-2 text-green-400">✓</span>}
            </div>
          ))}
        </div>

        <p className="text-gray-400 text-sm animate-pulse">
          Please remain still while we analyze your atmospheric conditions...
        </p>
      </div>
    </div>
  );
};

export default ScanningScreen;