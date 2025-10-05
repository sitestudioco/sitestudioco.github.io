import { useState } from "react";
import "./App.css";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import HowWeWork from "./Components/HowWeWork";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-[#28293e] min-h-screen">
      <Navbar />
      <Hero/>
      <About/>
      <HowWeWork/>
    </div>
  );
}

export default App;
