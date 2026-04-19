import './App.css';
import './style.css';
import Navbar from './components/Navbar';
import AboutUs from './pages/AboutUs';
import { useEffect, useState } from 'react';
import Entrance from './components/Entrance';

function App() {
  const [showAnimation, setShowAnimation] = useState(true);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return (
        localStorage.getItem('theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      );
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark-mode', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="App">
      {showAnimation && (
        <Entrance onFinish={() => setShowAnimation(false)} />
      )}

      <div style={{ display: showAnimation ? "none" : "block" }}>
        <Navbar theme={theme} onThemeToggle={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))} />
        <AboutUs />
        
      </div>
    </div>
  );
}

export default App;