{
const { useState: useCot, useMemo: useCotMemo } = React;
const CC = { bg:'#1c2b1c', deep:'#0f1a0f', mid:'#2d4a2d', accent:'#4a7c59', light:'#a8d5a2', cream:'#f0e6d3', beige:'#e8dbc8', gray:'#6a7a6a' };
const FC = 'Outfit, sans-serif';

const SVCS_COT = [
  { id:'jardines', icon:'🌿', name:'Diseño de Jardines',    base:1800, m2:25,  desc:'Diseño y planificación de espacios verdes' },
  { id:'huertos',  icon:'🥦', name:'Huertos Domésticos',    base:1200, m2:20,  desc:'Implementación de huertos ecológicos' },
  { id:'composta', icon:'♻️', name:'Composta Orgánica',     base:800,  m2:0,   desc:'Compostaje de residuos de cocina' },
  { id:'poda',     icon:'✂️', name:'Poda & Mantenimiento',  base:600,  m2:8,   desc:'Cuidado periódico del jardín' },
  { id:'riego',    icon:'💧', name:'Sistemas de Riego',     base:1500, m2:30,  desc:'Instalación de riego eficiente' },
  { id:'asesoria', icon:'💬', name:'Asesoría Online',       base:350,  m2:0,   desc:'Consulta personalizada por video' },
];

const FREQS = [
  { id:'once',      label:'Una sola vez',  mult:1,    badge:'' },
  { id:'monthly',   label:'Mensual',       mult:.9,   badge:'−10%' },
  { id:'biweekly',  label:'Quincenal',     mult:.85,  badge:'−15%' },
  { id:'weekly',    label:'Semanal',       mult:.8,   badge:'−20%' },
];

const EXTRAS_COT = [
  { id:'plan',       name:'Plan de diseño digital',    price:500 },
  { id:'kit',        name:'Kit de composta inicial',   price:400 },
  { id:'seguimiento',name:'Seguimiento online 3 meses',price:200 },
];

const STEPS = ['Servicio','Espacio & Frecuencia','Extras','Tu cotización'];

function calcPrice(svcId, m2, freqId, extIds) {
  const svc  = SVCS_COT.find(s => s.id === svcId)  || SVCS_COT[0];
  const freq = FREQS.find(f => f.id === freqId)     || FREQS[0];
  const extr = extIds.reduce((s,id) => { const e = EXTRAS_COT.find(x=>x.id===id); return s+(e?e.price:0); }, 0);
  const total = (svc.base + svc.m2 * m2) * freq.mult + extr;
  return { min: Math.round(total*.9), max: Math.round(total*1.1), base: Math.round(total) };
}

function fmt(n) { return '$' + n.toLocaleString('es-MX'); }

function CotizadorPage({ navigate }) {
  const [step,   setStep]   = useCot(1);
  const [svc,    setSvc]    = useCot('jardines');
  const [m2,     setM2]     = useCot(50);
  const [freq,   setFreq]   = useCot('once');
  const [extras, setExtras] = useCot([]);
  const [sent,   setSent]   = useCot(false);

  const price = useCotMemo(() => calcPrice(svc, m2, freq, extras), [svc, m2, freq, extras]);
  const selSvc = SVCS_COT.find(s => s.id === svc);

  const toggleExtra = id => setExtras(ex => ex.includes(id) ? ex.filter(e=>e!==id) : [...ex, id]);

  const SummaryPanel = () => (
    <div style={{ flex:'0 0 300px', background:CC.deep, borderRadius:18, border:`1px solid rgba(74,124,89,.35)`, padding:'28px 24px', alignSelf:'flex-start', position:'sticky', top:100 }}>
      <div style={{ fontSize:13, fontWeight:700, color:CC.accent, letterSpacing:'.08em', textTransform:'uppercase', marginBottom:18 }}>Resumen</div>
      <div style={{ fontSize:15, color:CC.gray, marginBottom:6 }}>Servicio</div>
      <div style={{ fontSize:17, fontWeight:600, color:CC.cream, marginBottom:16 }}>{selSvc?.icon} {selSvc?.name}</div>
      <div style={{ fontSize:15, color:CC.gray, marginBottom:4 }}>Espacio</div>
      <div style={{ fontSize:15, color:CC.beige, marginBottom:14 }}>{m2} m²</div>
      <div style={{ fontSize:15, color:CC.gray, marginBottom:4 }}>Frecuencia</div>
      <div style={{ fontSize:15, color:CC.beige, marginBottom:22 }}>{FREQS.find(f=>f.id===freq)?.label}</div>
      {extras.length > 0 && <>
        <div style={{ fontSize:15, color:CC.gray, marginBottom:8 }}>Extras</div>
        {extras.map(id => { const e=EXTRAS_COT.find(x=>x.id===id); return <div key={id} style={{ fontSize:13, color:CC.beige, marginBottom:4 }}>+ {e?.name}</div>; })}
        <div style={{ height:1, background:'rgba(74,124,89,.3)', margin:'16px 0' }}/>
      </>}
      <div style={{ fontSize:14, color:CC.gray, marginBottom:6 }}>Estimado aproximado</div>
      <div style={{ fontSize:34, fontWeight:800, color:CC.light, marginBottom:4 }}>{fmt(price.min)}</div>
      <div style={{ fontSize:15, color:CC.gray, marginBottom:22 }}>— {fmt(price.max)} MXN</div>
      <button className="ab-btn-p" onClick={() => navigate('contacto')} style={{ display:'block', width:'100%', background:CC.accent, color:CC.cream, border:'none', borderRadius:24, padding:'13px', fontSize:15, fontWeight:600 }}>
        Solicitar visita gratuita
      </button>
      <div style={{ fontSize:12, color:CC.gray, textAlign:'center', marginTop:10 }}>Sin compromiso de contratación</div>
    </div>
  );

  const Step1 = () => (
    <div>
      <h3 style={{ fontSize:22, fontWeight:700, color:CC.cream, marginBottom:22 }}>¿Qué servicio necesitas?</h3>
      <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
        {SVCS_COT.map(s => (
          <div key={s.id} onClick={() => setSvc(s.id)} style={{
            display:'flex', alignItems:'center', justifyContent:'space-between',
            background: svc===s.id ? 'rgba(74,124,89,.2)' : CC.deep,
            border: `1.5px solid ${svc===s.id ? CC.accent : 'rgba(74,124,89,.25)'}`,
            borderRadius:12, padding:'16px 20px', cursor:'pointer',
            transition:'border-color .2s, background .2s',
          }}>
            <div>
              <span style={{ fontSize:18, fontWeight:700, color:CC.cream }}>{s.icon}  {s.name}</span>
              <div style={{ fontSize:13, color:CC.gray, marginTop:3 }}>{s.desc}</div>
            </div>
            {svc===s.id && <span style={{ color:CC.accent, fontSize:22, fontWeight:700 }}>✓</span>}
          </div>
        ))}
      </div>
    </div>
  );

  const Step2 = () => (
    <div>
      <h3 style={{ fontSize:22, fontWeight:700, color:CC.cream, marginBottom:28 }}>Tamaño y frecuencia</h3>
      <div style={{ marginBottom:36 }}>
        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:12 }}>
          <label style={{ fontSize:15, fontWeight:600, color:CC.beige }}>Tamaño del espacio</label>
          <span style={{ fontSize:20, fontWeight:700, color:CC.light }}>{m2} m²</span>
        </div>
        <input type="range" min={10} max={500} step={5} value={m2} onChange={e=>setM2(+e.target.value)}
          style={{ width:'100%', accentColor:CC.accent, height:6, cursor:'pointer' }}/>
        <div style={{ display:'flex', justifyContent:'space-between', marginTop:8 }}>
          <span style={{ fontSize:12, color:CC.gray }}>10 m²</span>
          <span style={{ fontSize:12, color:CC.gray }}>500 m²</span>
        </div>
      </div>
      <div>
        <label style={{ fontSize:15, fontWeight:600, color:CC.beige, display:'block', marginBottom:14 }}>Frecuencia del servicio</label>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
          {FREQS.map(f => (
            <div key={f.id} onClick={() => setFreq(f.id)} style={{
              background: freq===f.id ? 'rgba(74,124,89,.2)' : CC.deep,
              border:`1.5px solid ${freq===f.id ? CC.accent : 'rgba(74,124,89,.25)'}`,
              borderRadius:12, padding:'16px 18px', cursor:'pointer', transition:'all .2s',
            }}>
              <div style={{ fontSize:15, fontWeight:600, color:CC.cream }}>{f.label}</div>
              {f.badge && <div style={{ fontSize:12, color:CC.accent, fontWeight:700, marginTop:4 }}>{f.badge}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const Step3 = () => (
    <div>
      <h3 style={{ fontSize:22, fontWeight:700, color:CC.cream, marginBottom:8 }}>Servicios adicionales</h3>
      <p style={{ fontSize:14, color:CC.gray, marginBottom:24 }}>Opcional — agrega lo que necesites a tu cotización</p>
      <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
        {EXTRAS_COT.map(ex => (
          <div key={ex.id} onClick={() => toggleExtra(ex.id)} style={{
            display:'flex', alignItems:'center', justifyContent:'space-between',
            background: extras.includes(ex.id) ? 'rgba(74,124,89,.2)' : CC.deep,
            border:`1.5px solid ${extras.includes(ex.id) ? CC.accent : 'rgba(74,124,89,.25)'}`,
            borderRadius:12, padding:'18px 22px', cursor:'pointer', transition:'all .2s',
          }}>
            <div>
              <div style={{ fontSize:16, fontWeight:600, color:CC.cream }}>{ex.name}</div>
              <div style={{ fontSize:13, color:CC.accent, fontWeight:700, marginTop:3 }}>+ {fmt(ex.price)}</div>
            </div>
            <div style={{ width:22, height:22, borderRadius:6, border:`2px solid ${extras.includes(ex.id)?CC.accent:'rgba(74,124,89,.4)'}`, background:extras.includes(ex.id)?CC.accent:'transparent', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:13, fontWeight:700 }}>
              {extras.includes(ex.id) ? '✓' : ''}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const Step4 = () => (
    <div style={{ textAlign:'center' }}>
      <div style={{ fontSize:48, marginBottom:16 }}>🌿</div>
      <h3 style={{ fontSize:28, fontWeight:800, color:CC.cream, marginBottom:8 }}>Tu cotización estimada</h3>
      <p style={{ fontSize:15, color:CC.gray, marginBottom:28 }}>Servicio: {selSvc?.icon} {selSvc?.name} · {m2}m² · {FREQS.find(f=>f.id===freq)?.label}</p>
      <div style={{ background:CC.deep, borderRadius:18, border:`1px solid rgba(74,124,89,.4)`, padding:'36px 40px', marginBottom:28, display:'inline-block', minWidth:340 }}>
        <div style={{ fontSize:14, color:CC.gray, marginBottom:8 }}>Precio estimado</div>
        <div style={{ fontSize:52, fontWeight:800, color:CC.light, letterSpacing:'-0.02em' }}>{fmt(price.min)}</div>
        <div style={{ fontSize:18, color:CC.gray }}>— {fmt(price.max)} MXN</div>
        {extras.length>0 && <div style={{ fontSize:13, color:CC.accent, marginTop:12 }}>Incluye {extras.length} extra{extras.length>1?'s':''}</div>}
      </div>
      <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
        <button className="ab-btn-p" onClick={() => navigate('contacto')} style={{ background:CC.accent, color:CC.cream, border:'none', borderRadius:28, padding:'15px 36px', fontSize:16, fontWeight:700 }}>Solicitar visita gratuita</button>
        <button className="ab-btn-o" onClick={() => { setStep(1); setSvc('jardines'); setM2(50); setFreq('once'); setExtras([]); }} style={{ background:'transparent', color:CC.light, border:`1.5px solid ${CC.accent}`, borderRadius:28, padding:'15px 28px', fontSize:15, fontWeight:600 }}>Nueva cotización</button>
      </div>
    </div>
  );

  const steps = [null, <Step1/>, <Step2/>, <Step3/>, <Step4/>];

  return (
    <div style={{ fontFamily:FC, background:CC.bg, minHeight:'100vh' }}>
      {/* Hero */}
      <section style={{ background:CC.deep, padding:'64px 0 48px' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px' }}>
          <div style={{ fontSize:12, fontWeight:700, color:CC.accent, letterSpacing:'.1em', textTransform:'uppercase', marginBottom:14 }}>Cotizador</div>
          <h1 style={{ fontSize:52, fontWeight:800, color:CC.cream, marginBottom:14, letterSpacing:'-0.02em' }}>Calcula tu <span style={{ color:CC.light }}>cotización</span></h1>
          <p style={{ fontSize:16, color:CC.beige, opacity:.85 }}>Obtén un estimado personalizado en menos de 2 minutos.</p>
        </div>
      </section>

      {/* Step nav */}
      <div style={{ background:CC.mid, borderBottom:`1px solid rgba(74,124,89,.3)` }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px', display:'flex', height:64, alignItems:'center', gap:0 }}>
          {STEPS.map((s,i) => {
            const n=i+1, active=step===n, done=step>n;
            return (
              <div key={s} style={{ display:'flex', alignItems:'center', flex: i<STEPS.length-1 ? 1 : 'auto' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, cursor:done?'pointer':'default' }} onClick={() => done && setStep(n)}>
                  <div style={{ width:28, height:28, borderRadius:'50%', background:active?CC.accent:done?'rgba(74,124,89,.5)':'rgba(74,124,89,.2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, fontWeight:700, color:CC.cream, flexShrink:0 }}>
                    {done ? '✓' : n}
                  </div>
                  <span style={{ fontSize:14, fontWeight:active?600:400, color:active?CC.cream:CC.gray, whiteSpace:'nowrap' }} className="ab-hide-mob">{s}</span>
                </div>
                {i < STEPS.length-1 && <div style={{ flex:1, height:1, background:'rgba(74,124,89,.3)', margin:'0 16px' }}/>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'48px 32px 80px', display:'flex', gap:32, flexWrap:'wrap' }}>
        <div style={{ flex:1, minWidth:280, background:CC.mid, borderRadius:20, border:`1px solid rgba(74,124,89,.25)`, padding:'36px 32px' }}>
          {steps[step]}
          {step < 4 && (
            <div style={{ display:'flex', gap:12, marginTop:36, justifyContent:'space-between' }}>
              {step > 1 && <button className="ab-btn-o" onClick={() => setStep(s=>s-1)} style={{ background:'transparent', color:CC.light, border:`1.5px solid ${CC.accent}`, borderRadius:24, padding:'12px 28px', fontSize:15, fontWeight:600 }}>← Anterior</button>}
              <button className="ab-btn-p" onClick={() => setStep(s=>s+1)} style={{ background:CC.accent, color:CC.cream, border:'none', borderRadius:24, padding:'12px 32px', fontSize:15, fontWeight:700, marginLeft:'auto' }}>
                {step===3 ? 'Ver cotización →' : 'Siguiente →'}
              </button>
            </div>
          )}
        </div>
        <SummaryPanel/>
      </div>
    </div>
  );
}

window.CotizadorPage = CotizadorPage;
}
