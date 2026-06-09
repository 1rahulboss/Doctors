import React, { Suspense, lazy, useEffect, useState } from 'react';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BottomtoTop from "./components/BottomtoTop";
import { Route, Routes } from 'react-router-dom';

// Keep lazy only for page components (code splitting)
const Home = lazy(()=> import("./pages/Home"));
const About = lazy(()=> import("./pages/About"));
const Download = lazy(()=> import("./pages/Download"));
const Docs = lazy(()=> import ("./pages/Docs"));
const Contact = lazy(()=> import("./pages/Contact"));
const Page404 = lazy(()=> import("./pages/Page404"));

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    localStorage.setItem('theme', JSON.stringify(theme));
  }, [theme]);

  return (
    <div
      className={
        theme
          ? "min-h-screen flex flex-col bg-white text-black"
          : "min-h-screen flex flex-col bg-black text-white"
      }
    >
      {/* Navbar, Footer, BottomtoTop are NOT lazy – they appear immediately */}
      <Navbar theme={theme} setTheme={setTheme} />

      <main className="flex-1">
        {/* Suspense ONLY for the page content */}
        <Suspense fallback={<div className="w-full h-screen bg-black text-white flex justify-center text-xl"><h1 className="mt-20">Loading page...</h1></div>}>
          <Routes>
            <Route path="/" element={<Home theme={theme} setTheme={setTheme} />} />
            <Route path="/about" element={<About theme={theme} setTheme={setTheme} />} />
            <Route path="/download" element={<Download theme={theme} setTheme={setTheme} />} />
            <Route path="/docs" element={<Docs theme={theme} setTheme={setTheme} />} />
            <Route path="/contact" element={<Contact theme={theme} setTheme={setTheme} />} />
            <Route path="*" element={<Page404 theme={theme} setTheme={setTheme} />} />
          </Routes>
        </Suspense>
      </main>

      <Footer theme={theme} />
      <BottomtoTop />
    </div>
  );
}

export default App;