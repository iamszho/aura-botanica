{
const { useState: useSvcs } = React;
const CS = { bg:'#1c2b1c', deep:'#0f1a0f', mid:'#2d4a2d', accent:'#4a7c59', light:'#a8d5a2', cream:'#f0e6d3', beige:'#e8dbc8', gray:'#6a7a6a' };
const FS = 'Outfit, sans-serif';

const SVCS_DATA = [
  { id:'jardines', icon:'🌿', name:'Diseño de Jardines', desc:'Diseñamos y planificamos espacios verdes personalizados. Incluye evaluación del terreno, propuesta, selección de plantas e instalación.', features:['Evaluación inicial del espacio','Propuesta de diseño personalizada','Selección de plantas sustentables','Instalación completa','Garantía de 3 meses'], price:'desde $1,800', unit:'+ $25/m²', img:'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=700&h=440&auto=format&fit=crop' },
  { id:'huertos', icon:'🥦', name:'Huertos Domésticos', desc:'Creamos pequeños huertos en tu jardín o terraza para cultivar tus propios alimentos. Sin pesticidas, con orientación continua.', features:['Diseño y planificación del huerto','Preparación del suelo','Siembra inicial incluida','Guía de mantenimiento','Seguimiento mensual opcional'], price:'desde $1,200', unit:'+ $20/m²', img:'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=700&h=440&auto=format&fit=crop' },
  { id:'composta', icon:'♻️', name:'Composta Orgánica', desc:'Transformamos tus residuos de cocina en abono natural de alta calidad. Incluye instalación del sistema de compostaje y capacitación.', features:['Instalación del compostor','Capacitación en compostaje','Primer abono incluido','Visita de seguimiento','Manual de uso'], price:'desde $800', unit:'servicio fijo', img:'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=700&h=440&auto=format&fit=crop' },
  { id:'poda', icon:'✂️', name:'Poda & Mantenimiento', desc:'Mantenemos tu jardín en perfectas condiciones con visitas periódicas. Corte de césped, poda, limpieza y cuidado sin productos dañinos.', features:['Corte y nivelación de césped','Poda de arbustos y árboles','Limpieza y retiro de residuos','Aplicación de abono natural','Reporte mensual del jardín'], price:'desde $600', unit:'+ $8/m²', img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&h=440&auto=format&fit=crop' },
  { id:'riego', icon:'💧', name:'Sistemas de Riego', desc:'Instalamos sistemas de riego eficientes que ahorran hasta 40% de agua. Incluye diseño, instalación y programación automática.', features:['Diseño del sistema de riego','Instalación de tuberías y goteros','Programación automática','Prueba y ajuste','Mantenimiento anual incluido'], price:'desde $1,500', unit:'+ $30/m²', img:'https://images.unsplash.com/photo-1563454969150-9cbcc2d2a3c3?w=700&h=440&auto=format&fit=crop' },
  { id:'asesoria', icon:'💬', name:'Asesoría Online', desc:'Consultas personalizadas por videollamada con expertos en jardinería sustentable. Recibe recomendaciones para tus plantas y espacio.', features:['Sesión de 60 minutos por video','Diagnóstico de plantas','Plan de acción personalizado','Material de apoyo digital','Seguimiento por WhatsApp 30 días'], price:'$350', unit:'por sesión', img:'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700&h=440&auto=format&fit=crop' },
];

const PKGS = [
  { name:'Básico', price:'$800/mes', highlight:false, features:['1 visita mensual','Corte de césped','Poda básica','Limpieza general','Informe mensual'] },
  { name:'Estándar', price:'$1,500/mes', highlight:true, features:['2 visitas mensuales','Todo lo del básico','Aplicación de composta','Mantenimiento de plantas','Riego optimizado','Atención prioritaria'] },
  { name:'Premium', price:'$2,800/mes', highlight:false, features:['Visitas semanales','Todo lo del estándar','Diseño y rediseño','Huerto incluido','Asesoría online mensual','Garantía extendida'] },
];

function ServiciosPage({ navigate }) {
  const FadeIn = window.FadeIn;
  return (
    <div style={{ fontFamily: FS }}>

      {/* Hero */}
      <section style={{ background:CS.deep, padding:'80px 0 64px' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px' }}>
          <div style={{ fontSize:12, fontWeight:700, color:CS.accent, letterSpacing:'.1em', textTransform:'uppercase', marginBottom:16 }}>Nuestros servicios</div>
          <h1 style={{ fontSize:58, fontWeight:800, color:CS.cream, marginBottom:16, lineHeight:1.08, letterSpacing:'-0.02em' }}>Lo que hacemos,<br/><span style={{ color:CS.light }}>lo hacemos bien.</span></h1>
          <p style={{ fontSize:18, color:CS.beige, maxWidth:540, lineHeight:1.7, opacity:.85 }}>Cada servicio está diseñado para ser ecológico, efectivo y adaptado a tus necesidades específicas.</p>
        </div>
      </section>

      {/* Services grid */}
      <section style={{ background:CS.bg, padding:'80px 0' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(340px,1fr))', gap:24 }}>
          {SVCS_DATA.map((s,i) => (
            <FadeIn key={s.id} delay={i*60}>
              <div className="ab-card" style={{ background:CS.mid, borderRadius:18, overflow:'hidden', border:`1px solid rgba(74,124,89,.25)`, height:'100%' }}>
                <div className="ab-img-wrap" style={{ height:210, overflow:'hidden', background:CS.bg }}>
                  <img src={s.img} alt={s.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e => e.target.style.display='none'}/>
                </div>
                <div style={{ padding:'26px 26px 30px' }}>
                  <div style={{ fontSize:21, fontWeight:700, color:CS.cream, marginBottom:10 }}>{s.icon} {s.name}</div>
                  <p style={{ fontSize:14, color:CS.gray, lineHeight:1.65, marginBottom:18 }}>{s.desc}</p>
                  <div style={{ marginBottom:22 }}>
                    {s.features.map(f => (
                      <div key={f} style={{ display:'flex', gap:9, alignItems:'center', marginBottom:7 }}>
                        <span style={{ color:CS.accent, fontSize:13, fontWeight:700 }}>✓</span>
                        <span style={{ fontSize:13, color:CS.beige }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <div>
                      <span style={{ fontSize:21, fontWeight:800, color:CS.light }}>{s.price}</span>
                      <span style={{ fontSize:13, color:CS.gray, marginLeft:8 }}>{s.unit}</span>
                    </div>
                    <button className="ab-btn-p" onClick={() => navigate('cotizador')} style={{ background:CS.accent, color:CS.cream, border:'none', borderRadius:20, padding:'9px 20px', fontSize:14, fontWeight:600 }}>Cotizar</button>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section style={{ background:CS.deep, padding:'80px 0' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px' }}>
          <FadeIn><div style={{ textAlign:'center', marginBottom:52 }}>
            <h2 style={{ fontSize:42, fontWeight:700, color:CS.cream, marginBottom:12 }}>Planes de mantenimiento</h2>
            <p style={{ fontSize:16, color:CS.gray }}>Elige el plan que mejor se adapte a tu jardín</p>
          </div></FadeIn>
          <div className="ab-pkg-grid" style={{ display:'flex', gap:20, justifyContent:'center', flexWrap:'wrap' }}>
            {PKGS.map(pkg => (
              <div key={pkg.name} className="ab-card" style={{ flex:'0 0 280px', background: pkg.highlight ? CS.accent : CS.mid, borderRadius:22, padding:'38px 30px', border:`1px solid ${pkg.highlight?'transparent':'rgba(74,124,89,.3)'}`, position:'relative' }}>
                {pkg.highlight && <div style={{ position:'absolute', top:-13, left:'50%', transform:'translateX(-50%)', background:CS.light, color:CS.deep, borderRadius:20, padding:'5px 18px', fontSize:11, fontWeight:700, whiteSpace:'nowrap' }}>⭐ MÁS POPULAR</div>}
                <div style={{ fontSize:22, fontWeight:700, color:pkg.highlight?CS.deep:CS.cream, marginBottom:8 }}>{pkg.name}</div>
                <div style={{ fontSize:36, fontWeight:800, color:pkg.highlight?CS.deep:CS.light, marginBottom:26 }}>{pkg.price}</div>
                {pkg.features.map(f => (
                  <div key={f} style={{ display:'flex', gap:10, alignItems:'center', marginBottom:11 }}>
                    <span style={{ color:pkg.highlight?CS.deep:CS.accent, fontWeight:700, fontSize:14 }}>✓</span>
                    <span style={{ fontSize:14, color:pkg.highlight?CS.deep:CS.beige }}>{f}</span>
                  </div>
                ))}
                <button className="ab-btn-p" onClick={() => navigate('contacto')} style={{ display:'block', width:'100%', marginTop:26, background:pkg.highlight?CS.deep:CS.accent, color:CS.cream, border:'none', borderRadius:24, padding:'13px', fontSize:15, fontWeight:600 }}>
                  Contratar plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

window.ServiciosPage = ServiciosPage;
}
