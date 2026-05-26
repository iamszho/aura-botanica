import { useState as useGal } from 'react';
import { FadeIn } from './Home';
const CG = { bg:'#1c2b1c', deep:'#0f1a0f', mid:'#2d4a2d', accent:'#4a7c59', light:'#a8d5a2', cream:'#f0e6d3', beige:'#e8dbc8', gray:'#6a7a6a' };
const FG = 'Outfit, sans-serif';

const PROJECTS = [
  { id:1, cat:'jardines', title:'Jardín residencial Metepec', desc:'Rediseño completo con plantas nativas y sistema de riego eficiente.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEctnxsY7Ago_u7j5Hr9T90GFX8Mzq98-YMg&s', tag:'Diseño' },
  { id:2, cat:'huertos',  title:'Huerto urbano familiar',     desc:'Huerto de 30m² con 12 variedades de vegetales y hierbas aromáticas.', img:'https://ecotierradediatomeas.es/wp-content/uploads/2021/04/Como-hacer-huerto-urbano-palets.jpg', tag:'Huerto' },
  { id:3, cat:'jardines', title:'Jardín corporativo Toluca',  desc:'Mantenimiento mensual de áreas verdes en complejo de oficinas.', img:'https://blog.homedepot.com.mx/wp-content/uploads/2023/06/Huerto-en-casa-03_preview.jpg', tag:'Diseño' },
  { id:4, cat:'composta', title:'Sistema de compostaje',      desc:'Instalación y capacitación en compostar para familia de 5 personas.', img:'https://blog.oxfamintermon.org/wp-content/uploads/2019/06/compostera-casera-3.jpg', tag:'Composta' },
  { id:5, cat:'poda',     title:'Poda artística de setos',   desc:'Diseño y mantenimiento quincenal de jardín con setos ornamentales.', img:'https://agraliajardin.com/wp-content/uploads/2022/11/imagen-cabecera-cicatrizante.jpg', tag:'Mantenimiento' },
  { id:6, cat:'riego',    title:'Riego automatizado',        desc:'Sistema de goteo para jardín de 200m² en Metepec, ahorro del 38%.', img:'https://blog.homedepot.com.mx/wp-content/uploads/2019/09/riego1280x720.jpg', tag:'Riego' },
  { id:7, cat:'jardines', title:'Jardín zen minimalista',    desc:'Diseño japonés con piedras, musgo y bambú, cero mantenimiento.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_IAhoVpAvEmQHQf3XuJdKNfTSDYEDIVtpcg&s', tag:'Diseño' },
  { id:8, cat:'huertos',  title:'Huerto en terraza',         desc:'Maximizamos 15m² de terraza con técnicas de cultivo vertical.', img:'https://www.hola.com/horizon/original_aspect_ratio/c7780964adf9-claves-montar-huerto-urbano-terraza-balcon-hola-decoracion-02-a.jpg', tag:'Huerto' },
  { id:9, cat:'poda',     title:'Restauración de jardín',    desc:'Recuperamos un jardín descuidado en 3 semanas sin productos químicos.', img:'https://i.ytimg.com/vi/Bd_GuWbNfdY/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBY7FFzvTBAjdu_0SNBaBVxrSPH-A', tag:'Mantenimiento' },
];

const FILTERS = [
  { id:'all',      label:'Todos' },
  { id:'jardines', label:'Jardines' },
  { id:'huertos',  label:'Huertos' },
  { id:'composta', label:'Composta' },
  { id:'poda',     label:'Mantenimiento' },
  { id:'riego',    label:'Riego' },
];

export default function GaleriaPage({ navigate }) {
  const [filter, setFilter] = useGal('all');
  const shown = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.cat === filter);

  return (
    <div style={{ fontFamily:FG }}>

      {/* Hero */}
      <section style={{ background:CG.deep, padding:'80px 0 64px' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px' }}>
          <div style={{ fontSize:12, fontWeight:700, color:CG.accent, letterSpacing:'.1em', textTransform:'uppercase', marginBottom:16 }}>Galería</div>
          <h1 style={{ fontSize:56, fontWeight:800, color:CG.cream, marginBottom:16, lineHeight:1.08, letterSpacing:'-0.02em' }}>Proyectos que<br/><span style={{ color:CG.light }}>hablan por nosotros.</span></h1>
          <p style={{ fontSize:17, color:CG.beige, opacity:.85, maxWidth:500 }}>Cada jardín es una historia. Aquí compartimos algunos de los espacios que hemos transformado.</p>
        </div>
      </section>

      {/* Filter tabs */}
      <div style={{ background:CG.mid, borderBottom:`1px solid rgba(74,124,89,.3)`, position:'sticky', top:70, zIndex:50 }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px', display:'flex', gap:8, height:58, alignItems:'center', overflowX:'auto' }}>
          {FILTERS.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              background: filter===f.id ? CG.accent : 'transparent',
              color: filter===f.id ? CG.cream : CG.beige,
              border: `1px solid ${filter===f.id ? CG.accent : 'rgba(74,124,89,.35)'}`,
              borderRadius:20, padding:'7px 20px', fontSize:14, fontWeight:filter===f.id?600:400,
              cursor:'pointer', whiteSpace:'nowrap', transition:'all .2s',
            }}>{f.label}</button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section style={{ background:CG.bg, padding:'56px 0 80px' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px' }}>
          {shown.length === 0 ? (
            <div style={{ textAlign:'center', padding:'60px 0', color:CG.gray }}>Sin proyectos en esta categoría aún.</div>
          ) : (
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))', gap:22 }}>
              {shown.map((p,i) => (
                <FadeIn key={p.id} delay={i*60}>
                  <div className="ab-card" style={{ background:CG.mid, borderRadius:18, overflow:'hidden', border:`1px solid rgba(74,124,89,.25)` }}>
                    <div className="ab-img-wrap" style={{ height:220, overflow:'hidden', position:'relative', background:CG.bg }}>
                      <img src={p.img} alt={p.title} style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e=>e.target.style.display='none'}/>
                      <div style={{ position:'absolute', top:14, left:14, background:'rgba(15,26,15,.85)', borderRadius:20, padding:'5px 14px', fontSize:12, fontWeight:600, color:CG.light, backdropFilter:'blur(6px)' }}>{p.tag}</div>
                    </div>
                    <div style={{ padding:'20px 22px 24px' }}>
                      <div style={{ fontSize:17, fontWeight:700, color:CG.cream, marginBottom:8 }}>{p.title}</div>
                      <p style={{ fontSize:14, color:CG.gray, lineHeight:1.6 }}>{p.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background:CG.mid, padding:'56px 0', borderTop:`1px solid rgba(74,124,89,.3)` }}>
        <div style={{ maxWidth:900, margin:'0 auto', padding:'0 32px', textAlign:'center' }}>
          <h2 style={{ fontSize:34, fontWeight:700, color:CG.cream, marginBottom:14 }}>¿Tu jardín podría ser el siguiente?</h2>
          <p style={{ fontSize:16, color:CG.gray, marginBottom:28 }}>Agenda una visita gratuita y comencemos a transformar tu espacio.</p>
          <button className="ab-btn-p" onClick={() => navigate('contacto')} style={{ background:CG.accent, color:CG.cream, border:'none', borderRadius:28, padding:'15px 36px', fontSize:16, fontWeight:700 }}>Agendar visita →</button>
        </div>
      </section>
    </div>
  );
}
