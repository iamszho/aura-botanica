const CN = { bg:'#1c2b1c', deep:'#0f1a0f', mid:'#2d4a2d', accent:'#4a7c59', light:'#a8d5a2', cream:'#f0e6d3', beige:'#e8dbc8', gray:'#6a7a6a' };
const FN = 'Outfit, sans-serif';

{
function NosotrosPage({ navigate }) {
  const FadeIn = window.FadeIn;
  const values = [
    { icon:'🌱', title:'Sustentabilidad', desc:'Cada decisión que tomamos considera el impacto ambiental a largo plazo. Usamos solo técnicas y materiales ecológicos.' },
    { icon:'♻️', title:'Economía circular', desc:'Transformamos residuos en recursos. La composta de tu cocina nutre tu jardín, cerrando el ciclo natural.' },
    { icon:'💧', title:'Eficiencia hídrica', desc:'Diseñamos sistemas que ahorran hasta 40% de agua sin sacrificar la salud de tus plantas.' },
    { icon:'🤝', title:'Compromiso local', desc:'Trabajamos en Metepec y Toluca, apoyando a nuestra comunidad y reduciendo la huella de carbono.' },
  ];
  const process = [
    { n:'01', title:'Contacto inicial', desc:'Nos escribes o llenan el formulario. En menos de 24 horas te respondemos.' },
    { n:'02', title:'Visita de evaluación', desc:'Visitamos tu espacio de forma gratuita para conocer el terreno y tus necesidades.' },
    { n:'03', title:'Propuesta personalizada', desc:'Elaboramos un plan detallado con diseño, materiales y presupuesto.' },
    { n:'04', title:'Ejecución del servicio', desc:'Nuestro equipo trabaja con precisión, respeto y sin productos químicos dañinos.' },
    { n:'05', title:'Seguimiento continuo', desc:'Te acompañamos con recomendaciones y visitas periódicas para mantener tu jardín en óptimas condiciones.' },
  ];
  return (
    <div style={{ fontFamily:FN }}>

      {/* Hero */}
      <section style={{ background:CN.deep, padding:'80px 0 64px' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px', display:'flex', gap:60, alignItems:'center', flexWrap:'wrap' }}>
          <div style={{ flex:1, minWidth:280 }}>
            <div style={{ fontSize:12, fontWeight:700, color:CN.accent, letterSpacing:'.1em', textTransform:'uppercase', marginBottom:16 }}>Nosotros</div>
            <h1 style={{ fontSize:56, fontWeight:800, color:CN.cream, lineHeight:1.08, marginBottom:20, letterSpacing:'-0.02em' }}>Más que un<br/><span style={{ color:CN.light }}>servicio de jardines.</span></h1>
            <p style={{ fontSize:17, color:CN.beige, lineHeight:1.8, maxWidth:520, opacity:.88 }}>Somos un equipo apasionado por la naturaleza y la sustentabilidad, comprometido con transformar espacios verdes de Metepec y Toluca en ecosistemas saludables y bellos.</p>
          </div>
          <div style={{ flex:'0 0 380px' }}>
            <div className="ab-img-wrap" style={{ borderRadius:20, overflow:'hidden', height:340, background:CN.mid }}>
              <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&h=500&auto=format&fit=crop" alt="Equipo" style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e=>e.target.style.display='none'}/>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section style={{ background:CN.bg, padding:'80px 0' }}>
        <div style={{ maxWidth:900, margin:'0 auto', padding:'0 32px', textAlign:'center' }}>
          <FadeIn>
            <div style={{ fontSize:12, fontWeight:700, color:CN.accent, letterSpacing:'.1em', textTransform:'uppercase', marginBottom:16 }}>Nuestra historia</div>
            <h2 style={{ fontSize:38, fontWeight:700, color:CN.cream, marginBottom:24, lineHeight:1.2 }}>Nació de una necesidad real</h2>
            <p style={{ fontSize:17, color:CN.beige, lineHeight:1.85, marginBottom:20, opacity:.88 }}>
              Identificamos que muchas personas en zonas urbanas como Metepec y Toluca querían mantener sus áreas verdes en buen estado, pero no tenían el tiempo, conocimiento o acceso a servicios que no usaran químicos dañinos.
            </p>
            <p style={{ fontSize:17, color:CN.beige, lineHeight:1.85, opacity:.88 }}>
              Al mismo tiempo, vimos cómo se desperdiciaban toneladas de residuos orgánicos que podrían convertirse en composta de alta calidad. Así nació Aura Botanica: un servicio que conecta ambas problemáticas con una solución práctica, accesible y respetuosa con el medio ambiente.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section style={{ background:CN.deep, padding:'80px 0' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px' }}>
          <FadeIn><h2 style={{ fontSize:38, fontWeight:700, color:CN.cream, textAlign:'center', marginBottom:52 }}>Nuestros valores</h2></FadeIn>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:20 }}>
            {values.map((v,i) => (
              <FadeIn key={v.title} delay={i*80}>
                <div className="ab-card" style={{ background:CN.mid, borderRadius:18, padding:'32px 26px', border:`1px solid rgba(74,124,89,.3)` }}>
                  <div style={{ fontSize:36, marginBottom:16 }}>{v.icon}</div>
                  <div style={{ fontSize:20, fontWeight:700, color:CN.cream, marginBottom:10 }}>{v.title}</div>
                  <p style={{ fontSize:14, color:CN.gray, lineHeight:1.7 }}>{v.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section style={{ background:CN.bg, padding:'80px 0' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px' }}>
          <FadeIn><div style={{ textAlign:'center', marginBottom:52 }}>
            <h2 style={{ fontSize:38, fontWeight:700, color:CN.cream, marginBottom:12 }}>Cómo trabajamos</h2>
            <p style={{ fontSize:16, color:CN.gray }}>Un proceso claro y transparente de principio a fin</p>
          </div></FadeIn>
          <div className="ab-steps-grid" style={{ display:'flex', gap:0, position:'relative' }}>
            {process.map((p,i) => (
              <FadeIn key={p.n} delay={i*90} style={{ flex:1, minWidth:160 }}>
                <div style={{ padding:'0 20px', borderLeft: i>0 ? `1px solid rgba(74,124,89,.3)` : 'none', marginLeft: i>0 ? 0 : 0, position:'relative' }}>
                  <div style={{ fontSize:13, fontWeight:700, color:CN.accent, marginBottom:10, letterSpacing:'.06em' }}>{p.n}</div>
                  <div style={{ fontSize:17, fontWeight:700, color:CN.cream, marginBottom:10 }}>{p.title}</div>
                  <p style={{ fontSize:14, color:CN.gray, lineHeight:1.65 }}>{p.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background:CN.accent, padding:'64px 0' }}>
        <div style={{ maxWidth:900, margin:'0 auto', padding:'0 32px', textAlign:'center' }}>
          <h2 style={{ fontSize:40, fontWeight:800, color:CN.deep, marginBottom:16 }}>¿Listos para comenzar?</h2>
          <p style={{ fontSize:17, color:CN.deep, opacity:.85, marginBottom:32 }}>Contáctanos y recibe una evaluación gratuita de tu espacio verde.</p>
          <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
            <button className="ab-btn-p" onClick={() => navigate('contacto')} style={{ background:CN.deep, color:CN.cream, border:'none', borderRadius:28, padding:'15px 36px', fontSize:16, fontWeight:700 }}>Agendar visita gratuita</button>
            <button onClick={() => navigate('cotizador')} style={{ background:'transparent', color:CN.deep, border:`2px solid ${CN.deep}`, borderRadius:28, padding:'15px 32px', fontSize:15, fontWeight:600, cursor:'pointer' }}>Calcular precio →</button>
          </div>
        </div>
      </section>
    </div>
  );
}

window.NosotrosPage = NosotrosPage;
}
