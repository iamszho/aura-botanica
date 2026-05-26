const C_FT = { deep:'#0f1a0f', mid:'#2d4a2d', accent:'#4a7c59', light:'#a8d5a2', cream:'#f0e6d3', beige:'#e8dbc8', gray:'#6a7a6a' };
const F_FT = 'Outfit, sans-serif';

{
function Footer({ go }) {
  const cols = [
    { title:'Servicios', items:[
      ['servicios','Diseño de Jardines'],['servicios','Huertos Domésticos'],
      ['servicios','Composta Orgánica'],['servicios','Poda & Mantenimiento'],
      ['servicios','Sistemas de Riego'],['asesoria','Asesoría Online'],
    ]},
    { title:'Empresa', items:[
      ['nosotros','Nosotros'],['galeria','Galería de proyectos'],
      ['asesoria','Asesoría personalizada'],['contacto','Contacto'],
    ]},
    { title:'Contacto', items:[
      [null,'📍 Metepec & Toluca, Edomex'],
      [null,'📱 722 XXX XXXX'],
      [null,'✉ info@aurabotanica.mx'],
      [null,'⏰ Lun–Sáb  8:00 – 18:00'],
    ]},
  ];

  return (
    <footer style={{ background:C_FT.deep, borderTop:`1px solid rgba(45,74,45,0.4)`, fontFamily:F_FT }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'64px 32px 36px' }}>
        <div className="ab-two-col" style={{ display:'flex', gap:48, flexWrap:'wrap', marginBottom:52 }}>

          {/* Brand */}
          <div style={{ flex:'0 0 240px' }}>
            <div style={{ fontSize:17, fontWeight:700, color:C_FT.light, marginBottom:16, letterSpacing:'0.1em' }}>🌿 AURA BOTANICA</div>
            <p style={{ fontSize:14, color:C_FT.gray, lineHeight:1.75, marginBottom:22, maxWidth:220 }}>
              Jardinería sustentable en Metepec y Toluca. Composta orgánica, cero químicos, espacios verdes saludables.
            </p>
            <div style={{ marginBottom:20 }}>
              {[['♻️','ODS 12'],['💧','ODS 11'],['🌱','ODS 13']].map(([ic,lb]) => (
                <span key={lb} style={{ display:'inline-block', background:'rgba(74,124,89,0.15)', border:'1px solid rgba(74,124,89,0.3)', borderRadius:20, padding:'4px 12px', fontSize:12, color:C_FT.light, marginRight:6, marginBottom:6 }}>{ic} {lb}</span>
              ))}
            </div>
            <div style={{ display:'flex', gap:10 }}>
              {['FB','IG','WA'].map(s => (
                <div key={s} style={{ width:34, height:34, borderRadius:'50%', border:`1px solid rgba(45,74,45,0.6)`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:700, color:C_FT.beige, cursor:'pointer' }}>{s}</div>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {cols.map(col => (
            <div key={col.title} style={{ flex:'1 1 140px' }}>
              <div style={{ fontSize:11, fontWeight:700, color:C_FT.light, marginBottom:16, letterSpacing:'0.14em', textTransform:'uppercase' }}>{col.title}</div>
              {col.items.map(([page,label]) => (
                <div key={label} onClick={page ? () => go(page) : undefined}
                  className={page ? 'ab-link' : ''}
                  style={{ fontSize:14, color:C_FT.gray, marginBottom:11, cursor:page?'pointer':'default', lineHeight:1.4 }}>
                  {label}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop:`1px solid rgba(45,74,45,0.3)`, paddingTop:22, display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:12, alignItems:'center' }}>
          <span style={{ fontSize:13, color:C_FT.gray }}>© 2026 Aura Botanica. Todos los derechos reservados.</span>
          <div style={{ display:'flex', gap:8, alignItems:'center' }}>
            <div style={{ width:6, height:6, borderRadius:'50%', background:C_FT.accent }}/>
            <span style={{ fontSize:13, color:C_FT.accent, fontWeight:500 }}>100% Orgánico &amp; Sustentable</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

window.Footer = Footer;
}
