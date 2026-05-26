{
const { useState: useCont } = React;
const CK = { bg:'#1c2b1c', deep:'#0f1a0f', mid:'#2d4a2d', accent:'#4a7c59', light:'#a8d5a2', cream:'#f0e6d3', beige:'#e8dbc8', gray:'#6a7a6a' };
const FK = 'Outfit, sans-serif';

const SERVICES_OPT = ['Diseño de Jardines','Huertos Domésticos','Composta Orgánica','Poda & Mantenimiento','Sistemas de Riego','Asesoría Online','No estoy seguro aún'];
const REF_OPT = ['Redes sociales','Recomendación de un amigo','Búsqueda en Google','WhatsApp','Otro'];

const inputStyle = {
  width:'100%', background:CK.deep, color:CK.cream, border:`1px solid rgba(74,124,89,.35)`,
  borderRadius:10, padding:'14px 16px', fontSize:15, outline:'none',
  fontFamily:FK, transition:'border-color .2s',
};

function Field({ label, name, value, error, onValueChange, type='text', placeholder='', required=false, inputProps={} }) {
  return (
    <div style={{ marginBottom:18 }}>
      <label style={{ display:'block', fontSize:14, fontWeight:600, color:CK.beige, marginBottom:7 }}>{label}{required && <span style={{ color:CK.accent }}> *</span>}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={e => onValueChange(name, e.target.value)}
        placeholder={placeholder}
        style={{ ...inputStyle, borderColor: error ? '#c05050' : 'rgba(74,124,89,.35)' }}
        {...inputProps}
      />
      {error && <div style={{ fontSize:12, color:'#e07070', marginTop:5 }}>{error}</div>}
    </div>
  );
}

function ContactoPage({ navigate }) {
  const [form, setForm] = useCont({ nombre:'', email:'', telefono:'', servicio:'', espacio:'', mensaje:'', referencia:'' });
  const [errors, setErrors] = useCont({});
  const [sent, setSent] = useCont(false);
  const [sending, setSending] = useCont(false);

  const set = (k, v) => {
    const next = k === 'telefono' ? v.replace(/\D/g, '').slice(0, 10) : v;
    setForm(f => ({ ...f, [k]:next }));
    setErrors(e => ({ ...e, [k]:'' }));
  };

  const validate = () => {
    const e = {};
    const email = form.email.trim();
    const telefono = form.telefono.trim();

    if (!form.nombre.trim()) e.nombre = 'El nombre es requerido';
    if (!email) e.email = 'El correo electrónico es requerido';
    else if (!/^[^\s@]+@[^\s@]+\.com$/i.test(email)) e.email = 'Usa un correo válido terminado en .com';
    if (!telefono) e.telefono = 'El teléfono es requerido';
    else if (!/^\d{10}$/.test(telefono)) e.telefono = 'El teléfono debe tener 10 dígitos numéricos';
    if (!form.servicio)       e.servicio = 'Selecciona un servicio';
    return e;
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1400);
  };

  if (sent) return (
    <div style={{ fontFamily:FK, background:CK.bg, minHeight:'80vh', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div style={{ textAlign:'center', maxWidth:520, padding:'0 32px' }}>
        <div style={{ width:80, height:80, borderRadius:'50%', background:'rgba(74,124,89,.2)', border:`2px solid ${CK.accent}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:36, margin:'0 auto 24px' }}>✓</div>
        <h2 style={{ fontSize:36, fontWeight:800, color:CK.cream, marginBottom:14 }}>¡Registro exitoso!</h2>
        <p style={{ fontSize:17, color:CK.beige, lineHeight:1.75, marginBottom:32 }}>
          Gracias, <strong style={{ color:CK.light }}>{form.nombre.split(' ')[0]}</strong>. Te contactaremos en menos de 24 horas para agendar tu visita de evaluación gratuita.
        </p>
        <div style={{ background:CK.mid, borderRadius:16, padding:'20px 24px', marginBottom:28, border:`1px solid rgba(74,124,89,.3)` }}>
          <div style={{ fontSize:13, color:CK.gray, marginBottom:4 }}>Lo que sigue</div>
          {['Revisamos tu solicitud','Te llamamos para confirmar detalles','Agendamos la visita gratuita','¡Comenzamos a transformar tu jardín!'].map((s,i) => (
            <div key={i} style={{ display:'flex', gap:10, alignItems:'center', marginTop:10 }}>
              <div style={{ width:22, height:22, borderRadius:'50%', background:CK.accent, display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700, color:CK.cream, flexShrink:0 }}>{i+1}</div>
              <span style={{ fontSize:14, color:CK.beige }}>{s}</span>
            </div>
          ))}
        </div>
        <button className="ab-btn-p" onClick={() => navigate('home')} style={{ background:CK.accent, color:CK.cream, border:'none', borderRadius:28, padding:'14px 32px', fontSize:16, fontWeight:700 }}>Volver al inicio</button>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily:FK }}>

      {/* Hero */}
      <section style={{ background:CK.deep, padding:'80px 0 56px' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px' }}>
          <div style={{ fontSize:12, fontWeight:700, color:CK.accent, letterSpacing:'.1em', textTransform:'uppercase', marginBottom:16 }}>Contacto</div>
          <h1 style={{ fontSize:54, fontWeight:800, color:CK.cream, marginBottom:16, lineHeight:1.08, letterSpacing:'-0.02em' }}>Comienza tu jardín<br/><span style={{ color:CK.light }}>sustentable.</span></h1>
          <p style={{ fontSize:17, color:CK.beige, opacity:.85, maxWidth:480 }}>Regístrate y recibe una evaluación inicial de tu espacio completamente sin costo.</p>
        </div>
      </section>

      {/* Content */}
      <section style={{ background:CK.bg, padding:'64px 0 80px' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 32px', display:'flex', gap:32, flexWrap:'wrap', alignItems:'flex-start' }}>

          {/* Form */}
          <div style={{ flex:1, minWidth:300, background:CK.mid, borderRadius:20, border:`1px solid rgba(74,124,89,.25)`, padding:'36px 32px' }}>
            <h2 style={{ fontSize:24, fontWeight:700, color:CK.cream, marginBottom:28 }}>Tus datos</h2>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0 16px' }} className="ab-two-col">
              <Field label="Nombre completo" name="nombre" value={form.nombre} error={errors.nombre} onValueChange={set} placeholder="Tu nombre" required/>
              <Field label="Correo electrónico" name="email" value={form.email} error={errors.email} onValueChange={set} type="email" placeholder="correo@ejemplo.com" required inputProps={{ autoComplete:'email' }}/>
            </div>
            <Field
              label="Teléfono / WhatsApp"
              name="telefono"
              value={form.telefono}
              error={errors.telefono}
              onValueChange={set}
              placeholder="7221234567"
              required
              inputProps={{ inputMode:'numeric', pattern:'[0-9]*', maxLength:10, autoComplete:'tel' }}
            />

            <div style={{ marginBottom:18 }}>
              <label style={{ display:'block', fontSize:14, fontWeight:600, color:CK.beige, marginBottom:7 }}>Servicio de interés <span style={{ color:CK.accent }}>*</span></label>
              <select value={form.servicio} onChange={e => set('servicio', e.target.value)}
                style={{ ...inputStyle, borderColor: errors.servicio ? '#c05050' : 'rgba(74,124,89,.35)', cursor:'pointer', appearance:'none' }}>
                <option value="">Selecciona un servicio...</option>
                {SERVICES_OPT.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.servicio && <div style={{ fontSize:12, color:'#e07070', marginTop:5 }}>{errors.servicio}</div>}
            </div>

            <Field label="Tamaño del espacio (aproximado)" name="espacio" value={form.espacio} error={errors.espacio} onValueChange={set} placeholder="Ej: 50 m² — jardín trasero"/>

            <div style={{ marginBottom:18 }}>
              <label style={{ display:'block', fontSize:14, fontWeight:600, color:CK.beige, marginBottom:7 }}>Cuéntanos sobre tu espacio</label>
              <textarea value={form.mensaje} onChange={e => set('mensaje', e.target.value)} placeholder="Describe tu jardín, necesidades y expectativas..." rows={4}
                style={{ ...inputStyle, resize:'vertical', minHeight:110 }}/>
            </div>

            <div style={{ marginBottom:30 }}>
              <label style={{ display:'block', fontSize:14, fontWeight:600, color:CK.beige, marginBottom:7 }}>¿Cómo nos encontraste?</label>
              <select value={form.referencia} onChange={e => set('referencia', e.target.value)} style={{ ...inputStyle, cursor:'pointer', appearance:'none' }}>
                <option value="">Seleccionar...</option>
                {REF_OPT.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <button className="ab-btn-p" onClick={submit} disabled={sending} style={{
              display:'block', width:'100%', background:CK.accent, color:CK.cream,
              border:'none', borderRadius:28, padding:'16px', fontSize:16, fontWeight:700,
              opacity: sending ? .7 : 1, cursor: sending ? 'wait' : 'pointer',
            }}>
              {sending ? 'Enviando...' : 'Enviar y solicitar asesoría gratuita →'}
            </button>
            <p style={{ fontSize:12, color:CK.gray, textAlign:'center', marginTop:12 }}>Sin compromiso. Te respondemos en menos de 24 horas.</p>
          </div>

          {/* Sidebar */}
          <div style={{ flex:'0 0 320px', display:'flex', flexDirection:'column', gap:20 }}>
            <div style={{ background:CK.mid, borderRadius:20, border:`1px solid rgba(74,124,89,.25)`, padding:'30px 26px' }}>
              <h3 style={{ fontSize:18, fontWeight:700, color:CK.cream, marginBottom:20 }}>También puedes contactarnos</h3>
              {[['📍','Metepec & Toluca, Edo. México'],['📱','722 XXX XXXX (WhatsApp)'],['✉','info@aurabotanica.mx'],['⏰','Lun–Sáb  8:00 – 18:00']].map(([ic,txt]) => (
                <div key={txt} style={{ display:'flex', gap:12, alignItems:'flex-start', marginBottom:16 }}>
                  <span style={{ fontSize:18, flexShrink:0 }}>{ic}</span>
                  <span style={{ fontSize:14, color:CK.beige, lineHeight:1.5 }}>{txt}</span>
                </div>
              ))}
            </div>

            <div style={{ background:CK.accent, borderRadius:20, padding:'30px 26px' }}>
              <h3 style={{ fontSize:18, fontWeight:700, color:CK.deep, marginBottom:18 }}>¿Por qué registrarte?</h3>
              {['✓ Evaluación inicial sin costo','✓ Cotización en 24 hrs','✓ Sin compromiso de contratación','✓ Asesoría incluida en la visita','✓ Descuentos por contrato mensual'].map(item => (
                <div key={item} style={{ fontSize:14, color:CK.deep, fontWeight:600, marginBottom:10 }}>{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

window.ContactoPage = ContactoPage;
}
