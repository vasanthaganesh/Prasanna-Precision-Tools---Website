import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import About from './components/About';
import Mission from './components/Mission';
import Services from './components/Services';
import Precision from './components/Precision';
import Products from './components/Products';
import KeyProducts from './components/KeyProducts';
import Exports from './components/Exports';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Mission />
        <Services />
        <Precision />
        <Products />
        <KeyProducts />
        <Exports />
        {/* Other sections will be added here */}
      </main>

      <Footer />
    </div>
  );
}

export default App;
