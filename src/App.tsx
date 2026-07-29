import './App.css'
import { useEffect, useState } from 'react';

import StarryBackground from './components/StarryBackground/StarryBackground'
import {Routes, Route, useLocation} from 'react-router';
import HomePage from './views/HomePage/HomePage';
import Navbar from './components/Navbar/Navbar';

function App() {

  const location = useLocation();
  const [selectedLanguage, setLanguage] = useState('en');
  const [navbarTop, setNavbarTop] = useState(0);
  
  const isHomePage = location.pathname === '/';
  return (
   <>
    <StarryBackground />
    <Navbar isHomePage={isHomePage} topPosition={navbarTop}/>
      <Routes>
        <Route index path='/' element={<HomePage onHeaderPositionChange={setNavbarTop}/>} />
      </Routes>
   </>
  )
}

export default App
