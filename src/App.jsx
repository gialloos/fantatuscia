import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import LaLega from './pages/LaLega';
import Contatti from './pages/Contatti';
import Iscrizioni from './pages/Iscrizioni';
import IscrizioniMinori from './pages/IscrizioniMinori';
import PrivacyPolicy from './pages/PrivacyPolicy';
import CookiePolicy from './pages/CookiePolicy';
import './styles/globals.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/la-lega" element={<LaLega />} />
          <Route path="/contatti" element={<Contatti />} />
          <Route path="/iscrizioni" element={<Iscrizioni />} />
          <Route path="/iscrizioni-minori" element={<IscrizioniMinori />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;