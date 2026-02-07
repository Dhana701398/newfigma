import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import Services from "./Components/Services";
import Projects from "./Components/Projects";
import Career from "./Components/Career";

function App() {
  return (
    <BrowserRouter>
      {/* Fixed Navbar */}
      <Navbar />

    
      <div className="pt-[1px]">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Home />
                
                <Services />
                <About />
                <Projects />
                <Career />
              </>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
