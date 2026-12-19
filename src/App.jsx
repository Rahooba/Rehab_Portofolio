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
            <Navbar />
            <main>
              <Hero />
              <Skills />
              <Experience />
              <Achievements />
              <Projects />
              <Education />
              <Contact />
            </main>
            <Footer />
          </div>
        </ModeProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
