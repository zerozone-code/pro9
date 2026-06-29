import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import InfoSection from "./components/InfoSection";
import SocialAndFooter from "./components/SocialAndFooter";

const App = () => {
  return (
    <div className="overflow-x-hidden min-h-screen relative">
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/30 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute top-[40%] left-[-10%] w-[50%] h-[50%] bg-cyan-600/20 blur-[160px] rounded-full pointer-events-none" />
      <Navbar />

      <Hero />

      <InfoSection />
      <SocialAndFooter />
    </div>
  );
};

export default App;
