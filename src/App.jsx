import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Scene3D from "./components/Scene3D";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";

import Home from "./pages/Home";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <CustomCursor />
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <div className="min-h-screen text-white relative overflow-x-hidden selection:bg-orange-500/20 selection:text-orange-100">

        
        {/* Background looping space video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="fixed inset-0 w-screen h-screen object-cover -z-20 opacity-[0.18] pointer-events-none"
        >
          <source src="/cosmos.mp4" type="video/mp4" />
        </video>

        {/* Three.js 3D background */}
        <Scene3D />

        {/* Main navigation */}
        <Navbar />

        {/* Landing Page Content */}
        <main className="relative z-10">
          
          {/* Sections stacked vertically */}
          <section id="home">
            <Home />
          </section>
          
          <section id="about">
            <About />
          </section>
          
          <section id="work">
            <Portfolio />
          </section>
          
          <section id="contact">
            <Contact />
          </section>

        </main>

      {/* Footer */}
      <Footer />
    </div>
  </>
  );
}

export default App;
