import React, { useState } from 'react';
import Navigation from './components/Navigation';
import HeroScreen from './screens/HeroScreen';
import OverviewScreen from './screens/OverviewScreen';
import MoodScreen from './screens/MoodScreen';
import ConfiguratorScreen from './screens/ConfiguratorScreen';
import MemoryScreen from './screens/MemoryScreen';
import SmartScreen from './screens/SmartScreen';
import EcoScreen from './screens/EcoScreen';
import ShowroomScreen from './screens/ShowroomScreen';
import CheckoutScreen from './screens/CheckoutScreen';

function App() {
  const [currentScreen, setCurrentScreen] = useState('hero');

  const handleNavigate = (screen) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderScreen = () => {
    switch(currentScreen) {
      case 'hero': return <HeroScreen onNext={handleNavigate} />;
      case 'overview': return <OverviewScreen onNext={handleNavigate} />;
      case 'mood': return <MoodScreen onNext={handleNavigate} />;
      case 'configurator': return <ConfiguratorScreen onNext={handleNavigate} />;
      case 'memory': return <MemoryScreen onNext={handleNavigate} />;
      case 'smart': return <SmartScreen onNext={handleNavigate} />;
      case 'eco': return <EcoScreen onNext={handleNavigate} />;
      case 'showroom': return <ShowroomScreen onNext={handleNavigate} />;
      case 'checkout': return <CheckoutScreen onNext={handleNavigate} />;
      default: return <HeroScreen onNext={handleNavigate} />;
    }
  };

  return (
    <div className="app-container">
      <Navigation onNavigate={handleNavigate} currentScreen={currentScreen} />
      <main style={{ paddingTop: '80px' }}>
        {renderScreen()}
      </main>
    </div>
  );
}

export default App;
