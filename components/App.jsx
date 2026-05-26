"use client";

import { useState, useEffect } from 'react';
import Nav from './Nav';
import Footer from './Footer';
import HomePage from './Home';
import ServiciosPage from './Servicios';
import CotizadorPage from './Cotizador';
import NosotrosPage from './Nosotros';
import GaleriaPage from './Galeria';
import ContactoPage from './Contacto';
import AsesoriaPage from './Asesoria';

export default function App() {
  const [page, setPage] = useState('home');
  const [fading, setFading] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ab-page');
      if (saved) setPage(saved);
    } catch {}
  }, []);

  const go = (to) => {
    if (to === page) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    setFading(true);
    setTimeout(() => {
      setPage(to);
      try { localStorage.setItem('ab-page', to); } catch {}
      window.scrollTo(0, 0);
      setFading(false);
    }, 260);
  };

  // Expose navigate globally so any component can use it
  useEffect(() => { window.abNavigate = go; }, [page]);

  const PAGES = {
    home: HomePage,
    servicios: ServiciosPage,
    cotizador: CotizadorPage,
    nosotros: NosotrosPage,
    galeria: GaleriaPage,
    contacto: ContactoPage,
    asesoria: AsesoriaPage,
  };

  const PageComp = PAGES[page] || PAGES.home;

  return (
    <div style={{ minHeight: '100vh', background: '#1c2b1c', fontFamily: 'Outfit, sans-serif' }}>
      <Nav current={page} go={go} />
      <div style={{
        paddingTop: 70,
        opacity:    fading ? 0 : 1,
        transform:  fading ? 'translateY(10px)' : 'translateY(0)',
        transition: 'opacity .26s ease, transform .26s ease',
      }}>
        <PageComp navigate={go} />
      </div>
      <Footer go={go} />
    </div>
  );
}
