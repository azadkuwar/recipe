import { useState } from 'react'
import { Routes, Route } from "react-router";
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './components/navbar'
import Home from './pages/home'
import RecipeDetail from './pages/RecipeDetail';
import NotFound from  './pages/NotFound';


function App() {
  const [count, setCount] = useState(0)

  return (
   <div  className="min-h-screen bg-background text-text font-sans">
     <Navbar/>
    <Routes>

      <Route path="/" element={<Home />} />
      <Route path="/recipe" element={<RecipeDetail/>} />
      <Route path="*" element={<NotFound />} />
      



    </Routes>
   </div>
  )
}

export default App
