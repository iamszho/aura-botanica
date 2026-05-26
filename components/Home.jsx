import { useState, useEffect, useRef } from 'react';
const C = { bg:'#1c2b1c', deep:'#0f1a0f', mid:'#2d4a2d', accent:'#4a7c59', light:'#a8d5a2', cream:'#f0e6d3', beige:'#e8dbc8', gray:'#6a7a6a' };
const F = 'Outfit, sans-serif';

export function FadeIn({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.12 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ opacity: vis?1:0, transform: vis?'translateY(0)':'translateY(22px)', transition:`opacity .55s ease ${delay}ms, transform .55s ease ${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

const IMG = {
  hero:    'https://hips.hearstapps.com/hmg-prod/images/nicole-king-699150-unsplash-1538486497.jpg',
  jardines:'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=700&h=500&auto=format&fit=crop&q=80',
  huertos: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=700&h=500&auto=format&fit=crop&q=80',
  composta:'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=700&h=500&auto=format&fit=crop&q=80',
  poda:    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&h=500&auto=format&fit=crop&q=80',
  benefits:'https://images.homify.com/v1438194588/p/photo/image/781299/P1020967.jpg',
};

function ImgBox({ src, style = {} }) {
  return (
    <div style={{ background: C.mid, overflow:'hidden', ...style }}>
      <img src={src} alt="" style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
        onError={e => e.target.style.display='none'} />
    </div>
  );
}

/* ── HERO ─────────────────────────────────────────────── */
function HeroSection({ navigate }) {
  return (
    <section style={{ background:C.deep, minHeight:'calc(100vh - 70px)', display:'flex', alignItems:'center', overflow:'hidden' }}>
      <div className="ab-hero-grid" style={{ maxWidth:1280, margin:'0 auto', padding:'60px 32px', display:'flex', gap:56, alignItems:'center', width:'100%' }}>

        {/* Text */}
        <div style={{ flex:'0 0 52%' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(74,124,89,.14)', border:'1px solid rgba(74,124,89,.4)', borderRadius:24, padding:'6px 18px', marginBottom:30 }}>
            <span style={{ fontSize:14 }}>🌿</span>
            <span style={{ fontSize:13, fontWeight:500, color:C.light, letterSpacing:'.04em' }}>Sustentable · Orgánico · Metepec &amp; Toluca</span>
          </div>
          <h1 style={{ fontSize:74, fontWeight:800, color:C.cream, lineHeight:1.04, marginBottom:6, letterSpacing:'-0.02em' }}>Jardines que</h1>
          <h1 style={{ fontSize:74, fontWeight:800, color:C.light, lineHeight:1.04, marginBottom:26, letterSpacing:'-0.02em' }}>respiran vida.</h1>
          <p style={{ fontSize:17, color:C.beige, lineHeight:1.75, marginBottom:38, maxWidth:460, opacity:.88 }}>
            Diseñamos y mantenemos jardines con composta orgánica y técnicas ecológicas. Sin químicos, sin desperdicio — solo naturaleza en su mejor versión.
          </p>
          <div style={{ display:'flex', gap:14, marginBottom:26, flexWrap:'wrap' }}>
            <button className="ab-btn-p" onClick={() => navigate('servicios')} style={{ background:C.accent, color:C.cream, border:'none', borderRadius:30, padding:'14px 34px', fontSize:16, fontWeight:600 }}>Ver servicios</button>
            <button className="ab-btn-o" onClick={() => navigate('cotizador')} style={{ background:'transparent', color:C.light, border:`1.5px solid ${C.accent}`, borderRadius:30, padding:'14px 34px', fontSize:16, fontWeight:600 }}>Cotizar ahora →</button>
          </div>
          <div style={{ display:'flex', gap:22, flexWrap:'wrap' }}>
            {['✓ Sin químicos','✓ Composta propia','✓ Garantía de calidad'].map(t => (
              <span key={t} style={{ fontSize:13, color:C.accent, fontWeight:600 }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="ab-hero-img" style={{ flex:1, position:'relative', borderRadius:20, overflow:'hidden', height:560 }}>
          <ImgBox src={IMG.hero} style={{ width:'100%', height:'100%', borderRadius:20 }} />
          <div style={{ position:'absolute', inset:0, borderRadius:20 }}/>
          <div style={{ position:'absolute', bottom:28, left:24, background:'rgba(15,26,15,.92)', border:'1px solid rgba(168,213,162,.25)', borderRadius:14, padding:'16px 22px', backdropFilter:'blur(10px)' }}>
            <div style={{ fontSize:30, fontWeight:800, color:C.light }}>30+</div>
            <div style={{ fontSize:13, color:C.beige }}>Clientes satisfechos</div>
          </div>
          <div style={{ position:'absolute', top:28, right:24, background:'rgba(74,124,89,.92)', borderRadius:12, padding:'12px 18px', backdropFilter:'blur(10px)' }}>
            <div style={{ fontSize:13, fontWeight:700, color:C.cream }}>100% Orgánico</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── SERVICES STRIP ───────────────────────────────────── */
function StripSection({ navigate }) {
  const svcs = ['🌿 Diseño de Jardines','🥦 Huertos Domésticos','♻️ Composta Orgánica','✂️ Poda & Mantenimiento','💧 Sistemas de Riego','💬 Asesoría Online'];
  return (
    <div style={{ background:C.mid, borderTop:`1px solid rgba(74,124,89,.3)`, borderBottom:`1px solid rgba(74,124,89,.3)`, overflowX:'auto' }}>
      <div style={{ display:'flex', gap:10, padding:'18px 32px', width:'max-content' }}>
        {svcs.map(s => (
          <button key={s} className="ab-chip" onClick={() => navigate('servicios')} style={{ background:'rgba(15,26,15,.5)', color:C.beige, border:`1px solid rgba(74,124,89,.4)`, borderRadius:22, padding:'9px 22px', fontSize:14, fontWeight:500, whiteSpace:'nowrap' }}>{s}</button>
        ))}
      </div>
    </div>
  );
}

/* ── STATS ────────────────────────────────────────────── */
function StatsSection() {
  const stats = [
    { val:'30+', label:'Clientes satisfechos', sub:'en Metepec y Toluca' },
    { val:'100%', label:'Orgánico y natural', sub:'sin fertilizantes químicos' },
    { val:'200kg', label:'Composta generada', sub:'de residuos reutilizados' },
    { val:'ODS', label:'Objetivos 11, 12 & 13', sub:'desarrollo sostenible' },
  ];
  return (
    <section style={{ background:C.bg, padding:'84px 0' }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px' }}>
        <FadeIn><div style={{ textAlign:'center', marginBottom:52 }}>
          <h2 style={{ fontSize:42, fontWeight:700, color:C.cream, marginBottom:14 }}>¿Por qué Aura Botanica?</h2>
          <p style={{ fontSize:16, color:C.gray, maxWidth:460, margin:'0 auto' }}>Comprometidos con el medio ambiente y con la satisfacción de nuestros clientes.</p>
        </div></FadeIn>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:20 }}>
          {stats.map((s,i) => (
            <FadeIn key={s.val} delay={i*80}>
              <div className="ab-card" style={{ background:C.mid, border:`1px solid rgba(74,124,89,.3)`, borderRadius:18, padding:'34px 28px' }}>
                <div style={{ fontSize:46, fontWeight:800, color:C.light, marginBottom:8 }}>{s.val}</div>
                <div style={{ fontSize:17, fontWeight:600, color:C.cream, marginBottom:6 }}>{s.label}</div>
                <div style={{ fontSize:13, color:C.gray }}>{s.sub}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── SERVICES PREVIEW ─────────────────────────────────── */
function ServicesPreview({ navigate }) {
  const cards = [
    { icon:'🌿', name:'Diseño de Jardines', desc:'Espacios verdes únicos para tu hogar, negocio o escuela.', price:'desde $1,800', img:IMG.jardines },
    { icon:'🥦', name:'Huertos Domésticos', desc:'Tu propio huerto en casa con técnicas ecológicas y sostenibles.', price:'desde $1,200', img:IMG.huertos },
    { icon:'♻️', name:'Composta Orgánica', desc:'Transformamos tus residuos de cocina en nutrientes naturales.', price:'desde $800', img:IMG.composta },
    { icon:'✂️', name:'Poda & Mantenimiento', desc:'Visitas periódicas para mantener tu jardín en perfectas condiciones.', price:'desde $600', img:IMG.poda },
  ];
  return (
    <section style={{ background:C.deep, padding:'84px 0' }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:44 }}>
          <FadeIn><h2 style={{ fontSize:42, fontWeight:700, color:C.cream }}>Nuestros Servicios</h2></FadeIn>
          <button className="ab-link" onClick={() => navigate('servicios')} style={{ background:'none', border:'none', fontSize:15, color:C.accent, fontWeight:600, cursor:'pointer' }}>Ver todos →</button>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(270px,1fr))', gap:20 }}>
          {cards.map((s,i) => (
            <FadeIn key={s.name} delay={i*70}>
              <div className="ab-card" onClick={() => navigate('servicios')} style={{ background:C.mid, borderRadius:18, overflow:'hidden', border:`1px solid rgba(74,124,89,.25)`, cursor:'pointer' }}>
                <div className="ab-img-wrap" style={{ height:190, overflow:'hidden' }}>
                  <ImgBox src={s.img} style={{ width:'100%', height:'100%' }} />
                </div>
                <div style={{ padding:'22px 22px 26px' }}>
                  <div style={{ fontSize:19, fontWeight:700, color:C.cream, marginBottom:8 }}>{s.icon} {s.name}</div>
                  <p style={{ fontSize:14, color:C.gray, lineHeight:1.65, marginBottom:16 }}>{s.desc}</p>
                  <div style={{ fontSize:16, fontWeight:700, color:C.light }}>{s.price}</div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── BENEFITS ─────────────────────────────────────────── */
function BenefitsSection({ navigate }) {
  const items = [
    ['♻️','Composta de residuos orgánicos','Transformamos desperdicios en nutrientes'],
    ['💧','Riego eficiente','Ahorramos hasta 40% de agua'],
    ['🚫','Cero agroquímicos','Solo productos 100% naturales'],
  ];
  return (
    <section style={{ background:C.bg, padding:'84px 0' }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px' }}>
        <div className="ab-two-col" style={{ display:'flex', gap:64, alignItems:'center', flexWrap:'wrap' }}>
          <FadeIn style={{ flex:'0 0 44%', minWidth:280 }}>
            <div className="ab-img-wrap" style={{ borderRadius:20, overflow:'hidden', height:460 }}>
              <ImgBox src={IMG.benefits} style={{ width:'100%', height:'100%' }} />
            </div>
          </FadeIn>
          <FadeIn delay={120} style={{ flex:1, minWidth:280 }}>
            <div style={{ fontSize:12, fontWeight:700, color:C.accent, letterSpacing:'.1em', textTransform:'uppercase', marginBottom:14 }}>Nuestra filosofía</div>
            <h2 style={{ fontSize:38, fontWeight:700, color:C.cream, lineHeight:1.22, marginBottom:20 }}>Sustentabilidad<br/>en cada visita</h2>
            <p style={{ fontSize:16, color:C.beige, lineHeight:1.8, marginBottom:32, opacity:.88 }}>
              Reutilizamos residuos orgánicos de tu cocina para crear composta natural, reduciendo el impacto ambiental y nutriendo la tierra de forma responsable.
            </p>
            <div style={{ display:'flex', flexDirection:'column', gap:18, marginBottom:36 }}>
              {items.map(([icon,title,sub]) => (
                <div key={title} style={{ display:'flex', gap:16, alignItems:'flex-start' }}>
                  <div style={{ width:42, height:42, borderRadius:11, background:'rgba(74,124,89,.2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, flexShrink:0 }}>{icon}</div>
                  <div>
                    <div style={{ fontSize:15, fontWeight:600, color:C.cream, marginBottom:3 }}>{title}</div>
                    <div style={{ fontSize:13, color:C.gray }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <button className="ab-btn-o" onClick={() => navigate('nosotros')} style={{ background:'none', border:`1.5px solid ${C.accent}`, color:C.light, borderRadius:24, padding:'12px 28px', fontSize:15, fontWeight:600 }}>
              Conocer nuestra historia →
            </button>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ── CALC CTA ─────────────────────────────────────────── */
function CalcCTA({ navigate }) {
  return (
    <section style={{ background:C.mid, padding:'60px 0', borderTop:`1px solid rgba(74,124,89,.3)`, borderBottom:`1px solid rgba(74,124,89,.3)` }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px', display:'flex', justifyContent:'space-between', alignItems:'center', gap:32, flexWrap:'wrap' }}>
        <div>
          <h2 style={{ fontSize:34, fontWeight:700, color:C.cream, marginBottom:10 }}>¿Cuánto costaría tu jardín?</h2>
          <p style={{ fontSize:16, color:C.gray }}>Usa nuestro cotizador interactivo y obtén un estimado en segundos.</p>
        </div>
        <button className="ab-btn-p" onClick={() => navigate('cotizador')} style={{ background:C.accent, color:C.cream, border:'none', borderRadius:30, padding:'16px 38px', fontSize:16, fontWeight:700, whiteSpace:'nowrap' }}>
          Calcular precio →
        </button>
      </div>
    </section>
  );
}

/* ── GALLERY PREVIEW ──────────────────────────────────── */
function GalleryPreview({ navigate }) {
  const imgs = [
    'https://content.elmueble.com/medio/2025/07/11/jardin-con-camino-00590199_c65beb64_250711133431_900x900.webp',
    'https://aviporto.com/blog/wp-content/uploads/2019/01/8118707916_db1af5b031_b.jpg',
    'https://i.pinimg.com/736x/c6/bc/b6/c6bcb6670a3aadf154ea375df5c06c32.jpg',
    'https://i.vevor.net/wp-content/uploads/2025/06/Eco-friendly-Flower-Garden-Ideas.png!webp',
  ];
  return (
    <section style={{ background:C.deep, padding:'84px 0' }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:36 }}>
          <FadeIn><h2 style={{ fontSize:42, fontWeight:700, color:C.cream }}>Nuestros proyectos</h2></FadeIn>
          <button className="ab-link" onClick={() => navigate('galeria')} style={{ background:'none', border:'none', fontSize:15, color:C.accent, fontWeight:600, cursor:'pointer' }}>Ver galería →</button>
        </div>
        <div className="ab-gal-grid" style={{ display:'grid', gridTemplateColumns:'1.8fr 1fr 1fr', gridTemplateRows:'260px', gap:12 }}>
          {imgs.map((src,i) => (
            <div key={i} className="ab-img-wrap" onClick={() => navigate('galeria')} style={{ borderRadius:14, overflow:'hidden', cursor:'pointer', background:C.mid, gridColumn: i===0?'1/2':'auto', gridRow:'1/2' }}>
              <img src={src} alt={`Proyecto ${i+1}`} style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e => e.target.style.display='none'}/>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── IMPACT STRIP ─────────────────────────────────────── */
function ImpactStrip() {
  return (
    <section style={{ background:C.accent, padding:'46px 0' }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px', display:'flex', gap:24, justifyContent:'space-around', flexWrap:'wrap' }}>
        {[['♻ 200kg','Composta generada'],['💧 40%','Agua ahorrada'],['🌱 50+','Jardines sustentables'],['🌍 ODS','11, 12 y 13']].map(([v,l]) => (
          <div key={l} style={{ textAlign:'center' }}>
            <div style={{ fontSize:26, fontWeight:800, color:C.deep, marginBottom:4 }}>{v}</div>
            <div style={{ fontSize:14, color:C.deep, opacity:.8 }}>{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── CTA BANNER ───────────────────────────────────────── */
function CTABanner({ navigate }) {
  return (
    <section style={{ background:C.bg, padding:'96px 0' }}>
      <div style={{ maxWidth:700, margin:'0 auto', padding:'0 32px', textAlign:'center' }}>
        <FadeIn>
          <h2 style={{ fontSize:50, fontWeight:800, color:C.cream, marginBottom:18, lineHeight:1.1, letterSpacing:'-0.02em' }}>¿Listo para transformar tu jardín?</h2>
          <p style={{ fontSize:18, color:C.beige, marginBottom:38, opacity:.85, lineHeight:1.7 }}>Regístrate hoy y recibe una asesoría inicial sin costo.</p>
          <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
            <button className="ab-btn-p" onClick={() => navigate('contacto')} style={{ background:C.accent, color:C.cream, border:'none', borderRadius:30, padding:'16px 38px', fontSize:16, fontWeight:700 }}>Registrarme gratis</button>
            <button className="ab-btn-o" onClick={() => navigate('asesoria')} style={{ background:'transparent', color:C.light, border:`1.5px solid ${C.accent}`, borderRadius:30, padding:'16px 38px', fontSize:16, fontWeight:600 }}>Solicitar asesoría</button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ── HOME PAGE ────────────────────────────────────────── */
export default function HomePage({ navigate }) {
  return (
    <div>
      <HeroSection navigate={navigate}/>
      <StripSection navigate={navigate}/>
      <StatsSection/>
      <ServicesPreview navigate={navigate}/>
      <BenefitsSection navigate={navigate}/>
      <CalcCTA navigate={navigate}/>
      <GalleryPreview navigate={navigate}/>
      <ImpactStrip/>
      <CTABanner navigate={navigate}/>
    </div>
  );
}
