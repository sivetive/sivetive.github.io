import './App.css'
import { useState } from 'react';

import StarryBackground from './components/StarryBackground/StarryBackground'
import {BrowserRouter, Routes, Route} from 'react-router';
import HomePage from './views/HomePage/HomePage';
import Navbar from './components/Navbar/Navbar';

function App() {

  const [selectedLanguage, setLanguage] = useState('en');


  return (
   <>
    <StarryBackground />
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route index path='/' element={<HomePage />} />
      </Routes>
    </BrowserRouter>
   </>
  )
}

export default App
