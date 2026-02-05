import { useEffect } from 'react';
import { useAppStore } from './store/useAppStore';
import HomeScreen from './screens/HomeScreen';
import LessonScreen from './screens/LessonScreen';
import CelebrationScreen from './screens/CelebrationScreen';
import ProfileScreen from './screens/ProfileScreen';
import BottomNav from './components/layout/BottomNav';

function App() {
  const { currentScreen, updateStreak } = useAppStore();

  // Check and update streak on app load
  useEffect(() => {
    updateStreak();
  }, [updateStreak]);

  return (
    <div className="font-sans">
      {currentScreen === 'home' && <HomeScreen />}
      {currentScreen === 'lesson' && <LessonScreen />}
      {currentScreen === 'celebration' && <CelebrationScreen />}
      {currentScreen === 'profile' && <ProfileScreen />}
      <BottomNav />
    </div>
  );
}

export default App;
