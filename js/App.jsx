{
const { useState, useEffect } = React;

function App() {
  const [page, setPage] = useState(() => {
    try { return localStorage.getItem('ab-page') || 'home'; } catch { return 'home'; }
  });
  const [fading, setFading] = useState(false);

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
    home:      window.HomePage,
    servicios: window.ServiciosPage,
    cotizador: window.CotizadorPage,
    nosotros:  window.NosotrosPage,
    galeria:   window.GaleriaPage,
    contacto:  window.ContactoPage,
    asesoria:  window.AsesoriaPage,
  };

  const Nav     = window.Nav;
  const Footer  = window.Footer;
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

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
}
