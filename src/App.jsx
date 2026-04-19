import * as React from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Menu from "./components/sections/Menu";
import Benefits from "./components/sections/Benefits";
import Testimonials from "./components/sections/Testimonials";
import CTA from "./components/sections/CTA";

function App() {
  return (
    <div className="min-h-screen bg-cream text-cocoa-900 overflow-x-hidden selection:bg-brick-200 selection:text-brick-900">
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <Benefits />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
