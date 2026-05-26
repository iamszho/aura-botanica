{
const { useState, useEffect } = React;
const C = { bg:'#1c2b1c', deep:'#0f1a0f', mid:'#2d4a2d', accent:'#4a7c59', light:'#a8d5a2', cream:'#f0e6d3', beige:'#e8dbc8', gray:'#6a7a6a' };
const F = 'Outfit, sans-serif';

const LINKS = [
  ['home','Inicio'],['servicios','Servicios'],['cotizador','Cotizador'],
  ['nosotros','Nosotros'],['galeria','Galería'],['asesoria','Asesoría'],
];

function Nav({ current, go }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const nav = (id) => { go(id); setOpen(false); };

  const logoSVG = (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <path d="M13 3C8.5 3 4 7.5 4 13c0 3.2 1.5 6 4 7.8l1.2-3.2C8 16.4 7 14.8 7 13c0-3.3 2.5-6.5 6-6.5s6 3.2 6 6.5c0 1.8-.7 3.4-1.8 4.6l1.2 3.2C20.7 19 22 16.3 22 13c0-5.5-4-10-9-10z" fill="#a8d5a2"/>
      <path d="M13 9v9M10 15l3 3 3-3" stroke="#4a7c59" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  return (
    <nav style={{
      position:'fixed', top:0, left:0, right:0, zIndex:200,
      background: scrolled ? 'rgba(15,26,15,0.97)' : C.deep,
      backdropFilter: 'blur(16px)',
      borderBottom: `1px solid rgba(45,74,45,${scrolled?'0.7':'0.4'})`,
      transition: 'background .3s, border-color .3s',
      fontFamily: F,
    }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px', height:70, display:'flex', alignItems:'center', justifyContent:'space-between' }}>

        {/* Logo */}
        <button onClick={() => nav('home')} style={{ background:'none', border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap:10 }}>
          {logoSVG}
          <span style={{ fontSize:16, fontWeight:700, color:C.light, letterSpacing:'0.1em' }}>AURA BOTANICA</span>
        </button>

        {/* Desktop links */}
        <div className="ab-nav-links" style={{ display:'flex', gap:26, alignItems:'center' }}>
          {LINKS.map(([id,label]) => (
            <button key={id} className="ab-nav-link" onClick={() => nav(id)} style={{
              background:'none', cursor:'pointer',
              border:'none', borderBottom: current===id ? `1.5px solid ${C.light}` : '1.5px solid transparent',
              fontFamily:F, fontSize:14, fontWeight:500,
              color: current===id ? C.light : C.beige,
              paddingBottom:2, letterSpacing:'0.01em',
            }}>{label}</button>
          ))}
        </div>

        {/* CTA + Hamburger */}
        <div style={{ display:'flex', gap:12, alignItems:'center' }}>
          <button className="ab-btn-p ab-nav-cta" onClick={() => nav('cotizador')} style={{
            background:C.accent, color:C.cream, border:'none',
            borderRadius:24, padding:'10px 22px',
            fontSize:14, fontWeight:600,
          }}>Cotizar gratis</button>

          <button className="ab-ham" onClick={() => setOpen(o => !o)} style={{
            background:'none', border:`1px solid rgba(74,124,89,0.4)`, borderRadius:8,
            color:C.cream, padding:'6px 10px', fontSize:18, lineHeight:1,
            display:'flex', alignItems:'center',
          }}>{open ? '✕' : '☰'}</button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background:C.deep, borderTop:`1px solid rgba(45,74,45,0.4)`, padding:'8px 24px 20px' }}>
          {LINKS.map(([id,label]) => (
            <button key={id} onClick={() => nav(id)} style={{
              display:'block', width:'100%', textAlign:'left',
              background:'none', border:'none', borderBottom:`1px solid rgba(45,74,45,0.25)`,
              fontFamily:F, fontSize:16, fontWeight:500,
              color: current===id ? C.light : C.beige,
              padding:'13px 0', cursor:'pointer',
            }}>{label}</button>
          ))}
          <button onClick={() => nav('cotizador')} style={{
            display:'block', width:'100%', marginTop:14,
            background:C.accent, color:C.cream, border:'none', borderRadius:24,
            padding:'13px', fontSize:15, fontWeight:700, textAlign:'center',
          }}>Cotizar gratis →</button>
        </div>
      )}
    </nav>
  );
}

window.Nav = Nav;
}
