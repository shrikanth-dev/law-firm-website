import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import About from "./pages/About";
import PracticeAreas from "./pages/PracticeAreas/PracticeAreas";



import Navbar from './components/Navbar/Navbar'
//import './App.css'

function App() {

  return (
    <Router>
      <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/practice-area" element={<PracticeAreas />} />
        </Routes>

    </Router>
  )
}

export default App
