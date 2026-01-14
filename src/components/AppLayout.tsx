import React, { useState } from 'react';
import LandingScreen from './LandingScreen';
import ScanningScreen from './ScanningScreen';
import ResultScreen from './ResultScreen';

type AppState = 'landing' | 'scanning' | 'result';

const AppLayout: React.FC = () => {
  const [currentState, setCurrentState] = useState<AppState>('landing');

  const handleSniff = () => {
    setCurrentState('scanning');
  };

  const handleScanComplete = () => {
    setCurrentState('result');
  };

  const handleReset = () => {
    setCurrentState('landing');
  };

  const renderCurrentScreen = () => {
    switch (currentState) {
      case 'landing':
        return <LandingScreen onSniff={handleSniff} />;
      case 'scanning':
        return <ScanningScreen onComplete={handleScanComplete} />;
      case 'result':
        return <ResultScreen onReset={handleReset} />;
      default:
        return <LandingScreen onSniff={handleSniff} />;
    }
  };

  return (
    <div className="font-sans antialiased">
      {renderCurrentScreen()}
    </div>
  );
};

export default AppLayout;