import React, {useState, useEffect} from 'react';
import {View} from 'react-native';

import SplashScreen from './components/SplashScreen';
import HomeScreen from './components/HomeScreen';
import GameScreen from './components/GameScreen';

export default function App() {

  const [screen, setScreen] = useState('splash');

  useEffect(() => {
    const timer = setTimeout(() => {
      setScreen('home');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (screen === 'splash') {
    return <SplashScreen />;
  }

  if (screen === 'home') {
    return (
      <HomeScreen
        onStart={() => setScreen('game')}
      />
    );
  }

  return (
    <GameScreen
      onBack={() => setScreen('home')}
    />
  );
}