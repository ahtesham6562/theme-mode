import React from 'react'
import { useTheme } from '../Context/ThemeContext'

const Home = () => {
  const { darkMode } = useTheme();

  return (
    <div
      className={`p-6 h-full ${darkMode ? 'bg-white text-black h-full' : 'bg-gray-900 text-white h-full'}`}
    >
      <h2 className="text-2xl">Welcome to the home page</h2>
      <p>This section also changes theme</p>
    </div>
  );
};

export default Home;
