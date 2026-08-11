import React from "react";
import { ModeProvider } from "./context/ModeContext";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ModeProvider>
          <div className="min-h-screen w-full bg-paper text-ink font-body relative overflow-x-hidden transition-colors duration-500">
            <div className="bg-mesh" aria-hidden="true">
              <span
                className="w-72 h-72 md:w-96 md:h-96 -top-20 -left-20 animate-blob"
                style={{ background: "#2158D6" }}
              />
              <span
                className="w-72 h-72 md:w-96 md:h-96 top-1/3 -right-24 animate-blob"
                style={{ background: "#C97A1F", animationDelay: "3s" }}
              />
              <span
                className="w-64 h-64 md:w-80 md:h-80 bottom-0 left-1/4 animate-blob"
                style={{ background: "#B8860B", animationDelay: "6s" }}
              />
            </div>
            <div className="relative z-10">
              <Navbar />
              <Hero />
              <Skills />
              <Experience />
              <Achievements />
              <Projects />
              <Education />
              <Contact />
              <Footer />
            </div>
          </div>
        </ModeProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
