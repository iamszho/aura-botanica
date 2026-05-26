{
const { useState: useAse } = React;
const CA = { bg:'#1c2b1c', deep:'#0f1a0f', mid:'#2d4a2d', accent:'#4a7c59', light:'#a8d5a2', cream:'#f0e6d3', beige:'#e8dbc8', gray:'#6a7a6a' };
const FA = 'Outfit, sans-serif';

const INCLUDES = [
  { icon:'🎥', title:'Sesión de 60 minutos', desc:'Videollamada personalizada con un experto en jardinería sustentable.' },
  { icon:'🔍', title:'Diagnóstico de plantas', desc:'Evaluamos el estado de tus plantas y diagnosticamos problemas.' },
  { icon:'📋', title:'Plan de acción', desc:'Recibes un plan detallado adaptado a tu espacio y necesidades.' },
  { icon:'📱', title:'Seguimiento 30 días', desc:'Atención por WhatsApp durante un mes para resolver tus dudas.' },
];

const HOW = [
  { n:'01', title:'Agenda tu sesión', desc:'Llena el formulario y selecciona el horario que mejor te convenga.' },
  { n:'02', title:'Preparamos tu consulta', desc:'Revisamos tu información y preparamos las recomendaciones más útiles.' },
  { n:'03', title:'Sesión de asesoría', desc:'Nos conectamos por videollamada y resolvemos todas tus dudas.' },
];

function AsesoriaPage({ navigate }) {
  const FadeIn = window.FadeIn;
  const [form, setForm] = useAse({ nombre:'', email:'', telefono:'', fecha:'', plantas:'', dudas:'' });
  const [sent, setSent] = useAse(false);
  const [sending, setSending] = useAse(false);

  const set = (k,v) => setForm(f => ({ ...f, [k]:v }));

  const submit = () => {
    if (!form.nombre.trim() || !form.email.trim()) return;
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1400);
  };

  const inputSt = { width:'100%', background:CA.deep, color:CA.cream, border:`1px solid rgba(74,124,89,.35)`, borderRadius:10, padding:'13px 16px', fontSize:15, fontFamily:FA, outline:'none' };

  return (
    <div style={{ fontFamily:FA }}>

      {/* Hero */}
      <section style={{ background:CA.deep, padding:'80px 0 64px' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px', display:'flex', gap:60, alignItems:'center', flexWrap:'wrap' }}>
          <div style={{ flex:1, minWidth:280 }}>
            <div style={{ fontSize:12, fontWeight:700, color:CA.accent, letterSpacing:'.1em', textTransform:'uppercase', marginBottom:16 }}>Asesoría personalizada</div>
            <h1 style={{ fontSize:54, fontWeight:800, color:CA.cream, marginBottom:20, lineHeight:1.08, letterSpacing:'-0.02em' }}>Expertos a un<br/><span style={{ color:CA.light }}>clic de distancia.</span></h1>
            <p style={{ fontSize:17, color:CA.beige, lineHeight:1.8, maxWidth:480, opacity:.88 }}>
              Nuestros especialistas en jardinería sustentable te guían en el cuidado de tus plantas, diseño de espacios y técnicas ecológicas — todo desde la comodidad de tu hogar.
            </p>
            <div style={{ marginTop:28, display:'flex', gap:20, flexWrap:'wrap' }}>
              <div style={{ textAlign:'center' }}>
                <div style={{ fontSize:32, fontWeight:800, color:CA.light }}>$350</div>
                <div style={{ fontSize:13, color:CA.gray }}>por sesión</div>
              </div>
              <div style={{ width:1, background:'rgba(74,124,89,.3)' }}/>
              <div style={{ textAlign:'center' }}>
                <div style={{ fontSize:32, fontWeight:800, color:CA.light }}>60 min</div>
                <div style={{ fontSize:13, color:CA.gray }}>de videollamada</div>
              </div>
              <div style={{ width:1, background:'rgba(74,124,89,.3)' }}/>
              <div style={{ textAlign:'center' }}>
                <div style={{ fontSize:32, fontWeight:800, color:CA.light }}>30 días</div>
                <div style={{ fontSize:13, color:CA.gray }}>de seguimiento</div>
              </div>
            </div>
          </div>
          <div style={{ flex:'0 0 360px' }}>
            <div className="ab-img-wrap" style={{ borderRadius:20, overflow:'hidden', height:340, background:CA.mid }}>
              <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700&h=500&auto=format&fit=crop" alt="Asesoría" style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e=>e.target.style.display='none'}/>
            </div>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section style={{ background:CA.bg, padding:'80px 0' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px' }}>
          <FadeIn><h2 style={{ fontSize:38, fontWeight:700, color:CA.cream, textAlign:'center', marginBottom:48 }}>¿Qué incluye la asesoría?</h2></FadeIn>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:20 }}>
            {INCLUDES.map((item,i) => (
              <FadeIn key={item.title} delay={i*80}>
                <div className="ab-card" style={{ background:CA.mid, borderRadius:18, padding:'30px 24px', border:`1px solid rgba(74,124,89,.25)` }}>
                  <div style={{ fontSize:34, marginBottom:14 }}>{item.icon}</div>
                  <div style={{ fontSize:18, fontWeight:700, color:CA.cream, marginBottom:10 }}>{item.title}</div>
                  <p style={{ fontSize:14, color:CA.gray, lineHeight:1.65 }}>{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ background:CA.deep, padding:'80px 0' }}>
        <div style={{ maxWidth:900, margin:'0 auto', padding:'0 32px' }}>
          <FadeIn><h2 style={{ fontSize:38, fontWeight:700, color:CA.cream, textAlign:'center', marginBottom:52 }}>¿Cómo funciona?</h2></FadeIn>
          <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
            {HOW.map((h,i) => (
              <FadeIn key={h.n} delay={i*100}>
                <div style={{ display:'flex', gap:24, alignItems:'flex-start', marginBottom: i<HOW.length-1 ? 36 : 0 }}>
                  <div style={{ flex:'0 0 56px', height:56, borderRadius:'50%', background:'rgba(74,124,89,.2)', border:`2px solid ${CA.accent}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:15, fontWeight:700, color:CA.light }}>
                    {h.n}
                  </div>
                  <div style={{ flex:1, paddingTop:12 }}>
                    <div style={{ fontSize:20, fontWeight:700, color:CA.cream, marginBottom:8 }}>{h.title}</div>
                    <p style={{ fontSize:15, color:CA.gray, lineHeight:1.65 }}>{h.desc}</p>
                  </div>
                </div>
                {i < HOW.length-1 && <div style={{ width:2, height:28, background:'rgba(74,124,89,.3)', marginLeft:27, marginBottom:8 }}/>}
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Booking form */}
      <section style={{ background:CA.bg, padding:'80px 0' }}>
        <div style={{ maxWidth:700, margin:'0 auto', padding:'0 32px' }}>
          <FadeIn><h2 style={{ fontSize:36, fontWeight:700, color:CA.cream, textAlign:'center', marginBottom:10 }}>Agenda tu sesión</h2>
          <p style={{ fontSize:16, color:CA.gray, textAlign:'center', marginBottom:36 }}>Cupos limitados — reserva el tuyo hoy.</p></FadeIn>

          {sent ? (
            <div style={{ background:CA.mid, borderRadius:20, padding:'40px 32px', textAlign:'center', border:`1px solid rgba(74,124,89,.3)` }}>
              <div style={{ fontSize:48, marginBottom:16 }}>✅</div>
              <h3 style={{ fontSize:26, fontWeight:700, color:CA.cream, marginBottom:12 }}>¡Sesión agendada!</h3>
              <p style={{ fontSize:16, color:CA.beige, lineHeight:1.7 }}>Te confirmaremos el horario por correo en las próximas horas. ¡Nos vemos pronto, {form.nombre.split(' ')[0]}!</p>
            </div>
          ) : (
            <div style={{ background:CA.mid, borderRadius:20, border:`1px solid rgba(74,124,89,.25)`, padding:'36px 32px' }}>
              {[['Nombre completo','nombre','text','Tu nombre'],['Correo electrónico','email','email','correo@ejemplo.com'],['Teléfono','telefono','tel','722 XXX XXXX'],['Fecha preferida','fecha','date','']].map(([lbl,k,tp,ph]) => (
                <div key={k} style={{ marginBottom:16 }}>
                  <label style={{ display:'block', fontSize:14, fontWeight:600, color:CA.beige, marginBottom:6 }}>{lbl}</label>
                  <input type={tp} value={form[k]} onChange={e=>set(k,e.target.value)} placeholder={ph} style={inputSt}/>
                </div>
              ))}
              <div style={{ marginBottom:16 }}>
                <label style={{ display:'block', fontSize:14, fontWeight:600, color:CA.beige, marginBottom:6 }}>¿Qué plantas o espacio tienes?</label>
                <input value={form.plantas} onChange={e=>set('plantas',e.target.value)} placeholder="Ej: jardín de 30m², cactus, suculentas..." style={inputSt}/>
              </div>
              <div style={{ marginBottom:28 }}>
                <label style={{ display:'block', fontSize:14, fontWeight:600, color:CA.beige, marginBottom:6 }}>¿Cuáles son tus principales dudas?</label>
                <textarea value={form.dudas} onChange={e=>set('dudas',e.target.value)} placeholder="Cuéntanos qué te gustaría aprender o resolver..." rows={4} style={{ ...inputSt, resize:'vertical' }}/>
              </div>
              <button className="ab-btn-p" onClick={submit} disabled={sending} style={{ display:'block', width:'100%', background:CA.accent, color:CA.cream, border:'none', borderRadius:28, padding:'16px', fontSize:16, fontWeight:700, opacity:sending?.7:1, cursor:sending?'wait':'pointer' }}>
                {sending ? 'Agendando...' : 'Agendar asesoría — $350 →'}
              </button>
              <p style={{ fontSize:12, color:CA.gray, textAlign:'center', marginTop:12 }}>Pago en la sesión. Cancelación gratuita con 24h de anticipación.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

window.AsesoriaPage = AsesoriaPage;
}
