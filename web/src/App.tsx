import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { QuantumLabProvider } from './context/QuantumLabContext';
import { AuthProvider } from './context/AuthContext';
import { QuantumLabCanvas } from './components/three/QuantumLabCanvas';
import { Navbar } from './components/layout/Navbar';
import { HomePage } from './pages/HomePage';
import { SimulatorPage } from './pages/SimulatorPage';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { ConceptsPage } from './pages/ConceptsPage';
import { LoginPage } from './pages/LoginPage';

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/simulator" element={<SimulatorPage />} />
        <Route path="/architecture" element={<ArchitecturePage />} />
        <Route path="/concepts" element={<ConceptsPage />} />
        <Route path="/login" element={<LoginPage initialMode="login" />} />
        <Route path="/signup" element={<LoginPage initialMode="signup" />} />
      </Routes>
    </AnimatePresence>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <QuantumLabProvider>
          <div className="relative min-h-screen bg-[#05070f] text-slate-100">
            <QuantumLabCanvas />
            <Navbar />
            <main className="relative z-10">
              <AnimatedRoutes />
            </main>
          </div>
        </QuantumLabProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
