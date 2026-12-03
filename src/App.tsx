import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

type View =
  | 'home'
  | 'chat'
  | 'case'
  | 'help'
  | 'breathe'
  | 'contacts'
  | 'privacy'
  | 'emergency'

type IconName =
  | 'home'
  | 'chat'
  | 'file'
  | 'pin'
  | 'wind'
  | 'users'
  | 'shield'
  | 'logout'
  | 'alert'
  | 'arrow'
  | 'send'
  | 'phone'
  | 'clock'
  | 'upload'
  | 'image'
  | 'text'
  | 'search'
  | 'navigation'
  | 'plus'
  | 'edit'
  | 'trash'
  | 'lock'
  | 'bell'
  | 'eye'
  | 'history'
  | 'check'
  | 'pause'
  | 'play'
  | 'x'
  | 'more'

const paths: Record<IconName, ReactNode> = {
  home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></>,
  chat: <><path d="M20 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4Z"/><path d="M8 9h8M8 13h5"/></>,
  file: <><path d="M6 2h8l4 4v16H6z"/><path d="M14 2v5h5M9 12h6M9 16h6"/></>,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  wind: <><path d="M3 8h11c3 0 3-4 0-4-1.5 0-2.2.8-2.5 1.5M3 12h16c3 0 3 4 0 4-1.5 0-2.2-.8-2.5-1.5M3 16h7"/></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
  logout: <><path d="M10 17l5-5-5-5M15 12H3M21 19V5a2 2 0 0 0-2-2h-5"/></>,
  alert: <><path d="M12 3 2 21h20L12 3Z"/><path d="M12 9v5M12 18h.01"/></>,
  arrow: <><path d="m9 18 6-6-6-6"/></>,
  send: <><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></>,
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.69A2 2 0 0 1 22 16.92Z"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  upload: <><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/></>,
  image: <><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></>,
  text: <><path d="M5 4h14M12 4v16M8 20h8"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  navigation: <path d="m3 11 19-9-9 19-2-8Z"/>,
  plus: <><path d="M12 5v14M5 12h14"/></>,
  edit: <><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></>,
  trash: <><path d="M3 6h18M8 6V3h8v3M6 6l1 15h10l1-15M10 10v7M14 10v7"/></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
  history: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  pause: <><path d="M9 5v14M15 5v14"/></>,
  play: <path d="m8 5 11 7-11 7Z"/>,
  x: <><path d="m6 6 12 12M18 6 6 18"/></>,
  more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
}

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const navItems: { id: View; label: string; icon: IconName }[] = [
  { id: 'home', label: 'Inicio', icon: 'home' },
  { id: 'chat', label: 'Hablar con Ampara', icon: 'chat' },
  { id: 'case', label: 'Mi expediente', icon: 'file' },
  { id: 'help', label: 'Encuentra ayuda', icon: 'pin' },
  { id: 'breathe', label: 'Respira', icon: 'wind' },
  { id: 'contacts', label: 'Contactos de confianza', icon: 'users' },
  { id: 'privacy', label: 'Seguridad y privacidad', icon: 'shield' },
]

function Logo({ compact = false }: { compact?: boolean }) {
  return <div className="logo" aria-label="Ampara AI"><span className="logo-mark"><Icon name="shield" size={23}/></span>{!compact && <strong>Ampara <i>AI</i></strong>}</div>
}

function Button({ children, variant = 'primary', icon, onClick, disabled, type = 'button', className = '' }: {
  children: ReactNode; variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; icon?: IconName; onClick?: () => void; disabled?: boolean; type?: 'button' | 'submit'; className?: string
}) {
  return <button type={type} className={`button ${variant} ${className}`} onClick={onClick} disabled={disabled}>{icon && <Icon name={icon} size={18}/>}<span>{children}</span></button>
}

function PageHeader({ title, eyebrow, children }: { title: string; eyebrow?: string; children?: ReactNode }) {
  return <header className="page-header"><div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1></div>{children}</header>
}

function Home({ navigate }: { navigate: (view: View) => void }) {
  return <div className="page home-page">
    <div className="home-topline"><span>Inicio</span><div className="privacy-pill"><Icon name="lock" size={14}/> Sesión privada</div></div>
    <section className="dashboard-panel">
      <div className="dashboard-welcome">
        <p className="eyebrow">Tu espacio seguro</p>
        <h1>Hola, estás en un<br/><em>espacio seguro</em></h1>
        <p>¿Cómo podemos acompañarte hoy?</p>
      </div>
      <img className="calm-illustration" src="/assets/ampara-calm.png" alt="Mujer respirando con calma, con una mano sobre el corazón"/>
      <button className="ampara-hero" onClick={() => navigate('chat')}>
        <span className="ampara-orb"><Icon name="chat" size={26}/></span>
        <span className="hero-copy"><strong>Hablar con Ampara</strong><span>Cuéntanos, te escuchamos.</span></span>
        <span className="round-arrow"><Icon name="arrow" size={17}/></span>
      </button>
    </section>
    <section className="home-lower">
      <div className="home-tools">
        <div className="quick-grid">
          <QuickCard icon="file" tone="lilac" title="Mi expediente" text="Analiza tus evidencias" onClick={() => navigate('case')}/>
          <QuickCard icon="pin" tone="blue" title="Encuentra ayuda" text="Cerca de ti" onClick={() => navigate('help')}/>
          <QuickCard icon="wind" tone="green" title="Respira" text="Calma tu mente" onClick={() => navigate('breathe')}/>
        </div>
        <button className="home-emergency" onClick={() => navigate('emergency')}><span><Icon name="alert" size={27}/></span><div><strong>Necesito ayuda ahora</strong><small>Activa una alerta de emergencia</small></div><Icon name="arrow" size={18}/></button>
      </div>
      <aside className="home-hotlines">
        <div className="help-title"><span><Icon name="phone"/></span><div><small>APOYO INMEDIATO</small><strong>Líneas de ayuda</strong></div></div>
        <a href="tel:105"><Icon name="phone" size={19}/><span>Policía Nacional<strong>105</strong></span><Icon name="arrow" size={15}/></a>
        <a href="tel:100"><Icon name="users" size={19}/><span>Línea 100<strong>MIMP</strong></span><Icon name="arrow" size={15}/></a>
        <p>Disponibles las 24 horas</p>
      </aside>
    </section>
  </div>
}

function QuickCard({ icon, tone, title, text, onClick }: { icon: IconName; tone: string; title: string; text: string; onClick: () => void }) {
  return <button className="quick-card" onClick={onClick}><span className={`card-icon ${tone}`}><Icon name={icon}/></span><span><strong>{title}</strong><small>{text}</small></span><Icon name="arrow" size={18}/></button>
}

type Message = { from: 'ampara' | 'user'; text: string }
function Chat() {
  const [messages, setMessages] = useState<Message[]>([{ from: 'ampara', text: 'Hola. Estoy aquí para escucharte, sin juzgarte.\n\nNo tienes que contarme todo de inmediato. Podemos ir paso a paso.\n\n¿Qué necesitas en este momento?' }])
  const [input, setInput] = useState('')
  const endRef = useRef<HTMLDivElement>(null)
  const replies: Record<string, string> = {
    'Creo que me siguen.': 'Gracias por contármelo. Si puedes, entra a un lugar concurrido y evita ir directamente a casa. ¿Estás en un lugar seguro ahora?',
    'Estoy segura ahora.': 'Me alegra saber que estás a salvo en este momento. Podemos pensar juntas en un siguiente paso, sin apresurarnos.',
    'Necesito ayuda.': 'Estoy contigo. Si hay peligro inmediato, puedes llamar al 105. También puedo ayudarte a encontrar un servicio cercano.',
    'Quiero saber si estoy viviendo violencia.': 'Podemos revisar algunas señales con calma. Cuéntame solo lo que te resulte seguro compartir; no necesitas justificar nada.',
  }
  const send = (text = input) => {
    const clean = text.trim()
    if (!clean) return
    setMessages(m => [...m, { from: 'user', text: clean }])
    setInput('')
    window.setTimeout(() => setMessages(m => [...m, { from: 'ampara', text: replies[clean] || 'Gracias por confiarme esto. Lo que sientes importa. ¿Quieres que pensemos en una acción concreta para este momento?' }]), 450)
  }
  useEffect(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages])
  return <div className="page chat-page">
    <div className="chat-shell">
      <header className="chat-header"><div className="assistant-avatar"><Logo compact/></div><div><h1>Ampara</h1><span><i/> Disponible para escucharte</span></div><div className="encrypted"><Icon name="lock" size={14}/> Conversación privada</div></header>
      <div className="messages" aria-live="polite">
        <div className="day-label">Hoy</div>
        {messages.map((m, i) => <div className={`message-row ${m.from}`} key={i}>{m.from === 'ampara' && <div className="mini-avatar"><Logo compact/></div>}<div className="bubble">{m.text.split('\n').map((line, j) => <span key={j}>{line || <br/>}</span>)}<small>{i === 0 ? 'Ahora' : 'Hace un momento'}</small></div></div>)}
        <div ref={endRef}/>
      </div>
      <div className="chat-actions"><p>Puedes responder con una opción:</p><div>{Object.keys(replies).map(text => <button key={text} onClick={() => send(text)}>{text}</button>)}</div></div>
      <form className="composer" onSubmit={e => {e.preventDefault(); send()}}><textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Escribe lo que necesites compartir..." aria-label="Mensaje para Ampara"/><button type="submit" aria-label="Enviar mensaje"><Icon name="send"/></button><small>Comparte solo lo que te haga sentir segura.</small></form>
    </div>
  </div>
}

function CaseFile() {
  const [files, setFiles] = useState<string[]>([])
  const [result, setResult] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const addFiles = (list: FileList | null) => {
    if (list) setFiles(prev => [...prev, ...Array.from(list).map(f => f.name)].slice(0, 4))
  }
  if (result) return <CaseResults onBack={() => setResult(false)}/>
  return <div className="page">
    <PageHeader eyebrow="Espacio privado" title="Mi expediente"><div className="secure-note"><Icon name="lock" size={16}/> Solo tú puedes ver este espacio</div></PageHeader>
    <p className="lead">Analiza tus evidencias y detecta posibles señales de riesgo.</p>
    <div className="case-layout">
      <section className="upload-card">
        <div className="upload-icon"><Icon name="upload" size={30}/></div><h2>Agrega tus evidencias</h2><p>Arrastra tus archivos aquí o selecciónalos desde tu dispositivo.</p>
        <input ref={inputRef} type="file" multiple accept=".jpg,.jpeg,.png,.txt" hidden onChange={e => addFiles(e.target.files)}/>
        <Button variant="secondary" onClick={() => inputRef.current?.click()}>Seleccionar archivos</Button><small>JPG, PNG o TXT · Máximo 10 MB por archivo</small>
      </section>
      <aside className="info-panel"><Icon name="shield"/><div><h3>Antes de continuar</h3><p>El análisis es automatizado y orientativo. No reemplaza una evaluación profesional ni constituye una determinación legal.</p></div></aside>
    </div>
    <div className="file-types"><div><span className="card-icon lilac"><Icon name="image"/></span><p><strong>Imágenes</strong><small>Capturas, fotografías</small></p></div><div><span className="card-icon blue"><Icon name="text"/></span><p><strong>Texto</strong><small>Conversaciones, notas</small></p></div></div>
    {files.length > 0 && <section className="selected-files"><div className="section-label"><h2>Archivos seleccionados</h2><span>{files.length} de 4</span></div>{files.map((file, i) => <div className="file-row" key={`${file}-${i}`}><Icon name={file.endsWith('.txt') ? 'text' : 'image'}/><span>{file}<small>Listo para analizar</small></span><button onClick={() => setFiles(f => f.filter((_, index) => index !== i))} aria-label={`Quitar ${file}`}><Icon name="x" size={17}/></button></div>)}</section>}
    <div className="page-actions"><Button icon="shield" disabled={!files.length} onClick={() => setResult(true)}>Analizar evidencias</Button></div>
  </div>
}

function CaseResults({ onBack }: { onBack: () => void }) {
  return <div className="page results-page">
    <PageHeader eyebrow="Análisis orientativo" title="Resultados del análisis"><Button variant="ghost" onClick={onBack}>Volver al expediente</Button></PageHeader>
    <div className="result-banner"><div className="attention-ring"><span>2</span><small>de 3</small></div><div><span className="badge warning">Atención recomendada</span><h2>Se identificaron señales que conviene revisar</h2><p>Este resultado fue generado por IA. Son hallazgos orientativos, no hechos verificados ni una conclusión legal.</p></div></div>
    <div className="results-grid">
      <section className="result-card"><div className="result-title"><span className="card-icon lilac"><Icon name="search"/></span><h3>Hallazgos identificados</h3></div><ul className="finding-list"><li><i/>Lenguaje de control reiterado <span>3 coincidencias</span></li><li><i/>Insistencia sobre la ubicación <span>2 coincidencias</span></li><li><i/>Expresiones descalificadoras <span>1 coincidencia</span></li></ul></section>
      <section className="result-card"><div className="result-title"><span className="card-icon blue"><Icon name="text"/></span><h3>Fragmentos relevantes</h3></div><blockquote>“Necesito saber dónde estás todo el tiempo...”<small>Conversación.txt · línea 24</small></blockquote><blockquote>“Si no respondes, iré a buscarte...”<small>Conversación.txt · línea 41</small></blockquote></section>
      <section className="result-card timeline"><div className="result-title"><span className="card-icon green"><Icon name="clock"/></span><h3>Línea de tiempo</h3></div><div><span>12 MAY</span><p><strong>Primer mensaje insistente</strong><small>Frecuencia: ocasional</small></p></div><div><span>18 MAY</span><p><strong>Aumento de mensajes</strong><small>Frecuencia: diaria</small></p></div><div><span>22 MAY</span><p><strong>Referencia a ubicación</strong><small>Señal para revisar</small></p></div></section>
      <section className="result-card"><div className="result-title"><span className="card-icon rose"><Icon name="alert"/></span><h3>Posible patrón</h3></div><p className="pattern">Los mensajes podrían mostrar una progresión en conductas de control. Considera guardar esta evidencia y conversar con una persona de confianza.</p><div className="recommendation"><Icon name="shield"/><span><strong>Próximo paso sugerido</strong>Conserva una copia segura y revisa tus opciones de apoyo.</span></div></section>
    </div>
    <div className="page-actions"><Button variant="secondary" icon="pin">Encontrar ayuda</Button><Button icon="file">Guardar evidencia</Button></div>
  </div>
}

const places = [
  { type: 'CEM', name: 'CEM Comisaría Miraflores', address: 'Av. Arequipa 4997, Miraflores', distance: '1.2 km', time: 'Abierto 24 horas', x: 57, y: 35 },
  { type: 'Comisaría', name: 'Comisaría de Mujeres', address: 'C. General Vidal 230, Miraflores', distance: '2.1 km', time: 'Abierto 24 horas', x: 34, y: 58 },
  { type: 'Salud', name: 'Centro de Salud Santa Cruz', address: 'Av. del Ejército 1395', distance: '2.8 km', time: 'Abierto hasta 20:00', x: 72, y: 64 },
]
function HelpMap() {
  const [filter, setFilter] = useState('Todos')
  const [location, setLocation] = useState(false)
  const visible = filter === 'Todos' ? places : places.filter(p => p.type === filter)
  return <div className="page map-page">
    <PageHeader eyebrow="Servicios verificados" title="Encuentra ayuda cerca"><Button variant="secondary" icon="navigation" onClick={() => setLocation(true)}>{location ? 'Ubicación activada' : 'Usar mi ubicación'}</Button></PageHeader>
    <p className="lead">Tu ubicación solo se usará cuando tú lo decidas.</p>
    <div className="search-row"><label><Icon name="search"/><input placeholder="Busca por distrito o dirección" aria-label="Buscar ubicación"/></label><div className="filters">{['Todos','CEM','Comisaría','Salud'].map(f => <button className={filter === f ? 'active' : ''} onClick={() => setFilter(f)} key={f}>{f}</button>)}</div></div>
    <div className="map-layout">
      <section className="place-list"><div className="list-heading"><strong>{visible.length} servicios encontrados</strong><span>Más cercanos primero</span></div>{visible.map((p, i) => <PlaceCard place={p} key={p.name} selected={i === 0}/>)}</section>
      <div className="map-canvas" aria-label="Mapa ilustrativo de servicios cercanos">
        <div className="road r1"/><div className="road r2"/><div className="road r3"/><div className="road r4"/><span className="district d1">MIRAFLORES</span><span className="district d2">SAN ISIDRO</span><div className="park">Parque<br/>Kennedy</div>
        {visible.map((p, i) => <button className={`map-pin pin-${p.type.toLowerCase()}`} style={{left: `${p.x}%`, top: `${p.y}%`}} key={p.name} aria-label={p.name}><Icon name="pin" size={22}/><span>{i + 1}</span></button>)}
        {location && <div className="my-location" title="Tu ubicación aproximada"><span/></div>}
        <div className="map-legend"><span><i className="cem"/>CEM</span><span><i className="police"/>Comisaría</span><span><i className="health"/>Salud</span></div>
      </div>
    </div>
  </div>
}

function PlaceCard({ place, selected }: { place: typeof places[0]; selected?: boolean }) {
  return <article className={`place-card ${selected ? 'selected' : ''}`}><div className={`place-type ${place.type.toLowerCase()}`}><Icon name={place.type === 'Salud' ? 'plus' : place.type === 'CEM' ? 'users' : 'shield'}/></div><div className="place-info"><span className="badge">{place.type}</span><h3>{place.name}</h3><p>{place.address}</p><div><span><Icon name="navigation" size={14}/>{place.distance}</span><span><Icon name="clock" size={14}/>{place.time}</span></div><footer><Button variant="secondary" icon="navigation">Cómo llegar</Button><a className="icon-button" href="tel:100" aria-label={`Llamar a ${place.name}`}><Icon name="phone" size={18}/></a></footer></div></article>
}

function Breathe() {
  const [active, setActive] = useState(false)
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    if (!active) return
    const timer = window.setInterval(() => setSeconds(s => s + 1), 1000)
    return () => window.clearInterval(timer)
  }, [active])
  const phase = Math.floor(seconds / 4) % 2 === 0 ? 'Inhala' : 'Exhala'
  const left = 4 - (seconds % 4)
  const reset = () => { setActive(false); setSeconds(0) }
  return <div className="page breathe-page">
    <div className="breathe-top"><p className="eyebrow">Un momento para ti</p><h1>Respira profundamente</h1><p>Haz una pausa. Aquí no tienes que resolver nada.</p></div>
    <div className={`breathing-orb ${active ? 'active' : ''} ${phase.toLowerCase()}`}><div><span>{active ? phase : 'Lista'}</span><strong>{active ? left : '4'}</strong><small>{active ? 'segundos' : 'segundos por fase'}</small></div></div>
    <div className="breath-progress"><div style={{width: `${Math.min((seconds / 60) * 100, 100)}%`}}/><span>{String(Math.floor(seconds / 60)).padStart(2,'0')}:{String(seconds % 60).padStart(2,'0')}</span><small>Sesión sugerida · 01:00</small></div>
    <div className="breath-actions">{seconds > 0 && <Button variant="ghost" onClick={reset}>Finalizar</Button>}<Button icon={active ? 'pause' : 'play'} onClick={() => setActive(a => !a)}>{active ? 'Pausar' : seconds ? 'Continuar' : 'Iniciar ejercicio'}</Button></div>
    <p className="breath-note"><Icon name="wind" size={16}/> Si sientes incomodidad, respira con normalidad y detén el ejercicio.</p>
  </div>
}

type Contact = { name: string; phone: string; relation: string; notify: boolean }
function Contacts() {
  const [contacts, setContacts] = useState<Contact[]>([
    { name: 'Mariana R.', phone: '+51 987 654 321', relation: 'Hermana', notify: true },
    { name: 'Lucía P.', phone: '+51 912 345 678', relation: 'Amiga', notify: true },
  ])
  const [editing, setEditing] = useState<number | null>(null)
  const [modal, setModal] = useState(false)
  const open = (index: number | null = null) => { setEditing(index); setModal(true) }
  const save = (contact: Contact) => {
    setContacts(c => editing === null ? [...c, contact] : c.map((old, i) => i === editing ? contact : old))
    setModal(false)
  }
  return <div className="page">
    <PageHeader eyebrow="Tu círculo de apoyo" title="Contactos de confianza"><Button icon="plus" onClick={() => open()}>Agregar contacto</Button></PageHeader>
    <p className="lead">Personas que pueden acompañarte cuando lo necesites.</p>
    <div className="trust-banner"><span><Icon name="shield"/></span><div><strong>Tú tienes el control</strong><p>Solo notificaremos a estas personas cuando actives una acción y confirmes el envío.</p></div></div>
    <section className="contacts-list">
      <div className="list-heading"><strong>{contacts.length} contactos</strong><span>Puedes agregar hasta 5</span></div>
      {contacts.map((contact, i) => <article className="contact-row" key={contact.phone}><div className="contact-avatar">{contact.name.split(' ').map(x => x[0]).join('')}</div><div><h3>{contact.name}</h3><p>{contact.relation} · {contact.phone}</p></div><span className={`notify-state ${contact.notify ? '' : 'off'}`}><i/>{contact.notify ? 'Notificaciones activas' : 'Notificaciones pausadas'}</span><button onClick={() => open(i)} aria-label={`Editar a ${contact.name}`}><Icon name="edit" size={18}/></button><button onClick={() => setContacts(c => c.filter((_, n) => n !== i))} aria-label={`Eliminar a ${contact.name}`}><Icon name="trash" size={18}/></button></article>)}
    </section>
    {modal && <ContactModal initial={editing === null ? undefined : contacts[editing]} onClose={() => setModal(false)} onSave={save}/>}
  </div>
}

function ContactModal({ initial, onClose, onSave }: { initial?: Contact; onClose: () => void; onSave: (c: Contact) => void }) {
  const [name, setName] = useState(initial?.name || '')
  const [phone, setPhone] = useState(initial?.phone || '')
  const [relation, setRelation] = useState(initial?.relation || '')
  const [notify, setNotify] = useState(initial?.notify ?? true)
  return <div className="modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && onClose()}><form className="modal" onSubmit={e => {e.preventDefault(); onSave({name, phone, relation, notify})}} role="dialog" aria-modal="true" aria-labelledby="contact-title"><button type="button" className="modal-close" onClick={onClose} aria-label="Cerrar"><Icon name="x"/></button><p className="eyebrow">Círculo de apoyo</p><h2 id="contact-title">{initial ? 'Editar contacto' : 'Agregar contacto'}</h2><p>Esta persona podrá ser notificada solo cuando tú lo confirmes.</p><label>Nombre completo<input required value={name} onChange={e => setName(e.target.value)} placeholder="Ej. Andrea Pérez"/></label><label>Número de teléfono<input required value={phone} onChange={e => setPhone(e.target.value)} placeholder="+51 999 999 999"/></label><label>Relación <small>(opcional)</small><input value={relation} onChange={e => setRelation(e.target.value)} placeholder="Ej. Hermana, amiga"/></label><label className="toggle-line"><span><strong>Permitir notificaciones</strong><small>Podrás cambiarlo en cualquier momento</small></span><Toggle checked={notify} setChecked={setNotify}/></label><footer><Button variant="ghost" onClick={onClose}>Cancelar</Button><Button type="submit">{initial ? 'Guardar cambios' : 'Agregar contacto'}</Button></footer></form></div>
}

function Toggle({ checked, setChecked }: { checked: boolean; setChecked: (v: boolean) => void }) {
  return <button type="button" role="switch" aria-checked={checked} className={`toggle ${checked ? 'on' : ''}`} onClick={() => setChecked(!checked)}><span/></button>
}

function Privacy() {
  const [settings, setSettings] = useState({ discreet: false, notifications: true, autolock: true, biometric: false })
  const update = (key: keyof typeof settings) => (value: boolean) => setSettings(s => ({...s, [key]: value}))
  return <div className="page">
    <PageHeader eyebrow="Tu información, tus decisiones" title="Seguridad y privacidad"/>
    <div className="security-hero"><span><Icon name="shield" size={34}/></span><div><small>ESTADO DE PROTECCIÓN</small><h2>Configuración recomendada activa</h2><p>Revisa cada opción y elige lo que te resulte más seguro.</p></div><div className="status-ok"><Icon name="check" size={17}/> Protegida</div></div>
    <div className="settings-layout">
      <section className="settings-card"><h2>Privacidad de la aplicación</h2><Setting icon="eye" title="Modo discreto" text="Oculta el nombre y la vista previa en tu dispositivo." checked={settings.discreet} setChecked={update('discreet')}/><Setting icon="bell" title="Notificaciones privadas" text="Evita mostrar el contenido del mensaje en pantalla." checked={settings.notifications} setChecked={update('notifications')}/><Setting icon="clock" title="Cierre automático" text="Cierra tu sesión después de 5 minutos sin actividad." checked={settings.autolock} setChecked={update('autolock')}/><Setting icon="lock" title="Acceso biométrico" text="Usa la seguridad disponible en tu dispositivo." checked={settings.biometric} setChecked={update('biometric')}/></section>
      <section className="settings-card"><h2>Datos y permisos</h2><ActionSetting icon="pin" title="Permiso de ubicación" text="Se solicitará únicamente al buscar ayuda." action="Administrar"/><ActionSetting icon="file" title="Gestión de evidencias" text="Revisa los archivos guardados en tu expediente." action="Ver evidencias"/><ActionSetting icon="history" title="Historial de conversaciones" text="Administra las conversaciones almacenadas." action="Administrar"/><ActionSetting icon="trash" title="Eliminar historial" text="Solicita borrar el historial guardado en este dispositivo." action="Revisar" danger/></section>
    </div>
    <section className="data-note"><Icon name="shield"/><div><h3>Sobre el tratamiento de tus datos</h3><p>Usamos tu información solo para las funciones que eliges. Algunas copias o registros técnicos pueden conservarse según obligaciones aplicables. Te informaremos antes de cada acción.</p><button>Leer política de privacidad <Icon name="arrow" size={14}/></button></div></section>
  </div>
}

function Setting({ icon, title, text, checked, setChecked }: { icon: IconName; title: string; text: string; checked: boolean; setChecked: (v: boolean) => void }) {
  return <div className="setting-row"><span><Icon name={icon}/></span><div><strong>{title}</strong><p>{text}</p></div><Toggle checked={checked} setChecked={setChecked}/></div>
}
function ActionSetting({ icon, title, text, action, danger }: { icon: IconName; title: string; text: string; action: string; danger?: boolean }) {
  return <div className="setting-row"><span><Icon name={icon}/></span><div><strong>{title}</strong><p>{text}</p></div><button className={danger ? 'danger-text' : ''}>{action}<Icon name="arrow" size={14}/></button></div>
}

type EmergencyState = 'idle' | 'activating' | 'complete' | 'error'
function Emergency({ onClose }: { onClose: () => void }) {
  const [state, setState] = useState<EmergencyState>('idle')
  const activate = () => {
    setState('activating')
    window.setTimeout(() => setState('complete'), 1900)
  }
  return <div className="page emergency-page">
    <button className="emergency-close" onClick={onClose}><Icon name="x"/> Salir de emergencia</button>
    <div className="emergency-symbol"><Icon name={state === 'complete' ? 'check' : 'alert'} size={38}/></div>
    <p className="eyebrow">Asistencia inmediata</p>
    <h1>{state === 'complete' ? 'Acciones preparadas' : '¿Necesitas ayuda ahora?'}</h1>
    <p className="emergency-lead">{state === 'complete' ? 'La demostración terminó. En una versión conectada, aquí verías la confirmación real de cada servicio.' : 'Puedes preparar una alerta para tus contactos y acceder rápidamente a líneas de emergencia.'}</p>
    <div className="emergency-status">
      <StatusRow icon="pin" title="Ubicación" text={state === 'idle' ? 'Se solicitará tu permiso' : state === 'activating' ? 'Solicitando permiso...' : 'Ubicación de demostración obtenida'} done={state === 'complete'} loading={state === 'activating'}/>
      <StatusRow icon="users" title="Círculo de confianza" text={state === 'idle' ? '2 contactos disponibles' : state === 'activating' ? 'Preparando notificación...' : 'Notificación de demostración preparada'} done={state === 'complete'} loading={state === 'activating'}/>
    </div>
    {state === 'idle' && <><button className="activate-button" onClick={activate}><Icon name="alert" size={26}/><span>Activar alerta<small>Revisar acciones y solicitar permisos</small></span></button><p className="demo-disclaimer">Prototipo: esta acción no realiza llamadas ni envía alertas reales.</p></>}
    {state === 'activating' && <div className="activating"><span className="spinner"/><strong>Preparando alerta...</strong><small>No cierres esta pantalla</small></div>}
    {state === 'complete' && <div className="complete-actions"><div className="prototype-note"><Icon name="check"/><span><strong>Simulación completada</strong>No se enviaron mensajes ni se compartió tu ubicación.</span></div><Button variant="secondary" onClick={() => setState('idle')}>Volver al inicio de la alerta</Button></div>}
    <div className="emergency-lines"><a href="tel:105"><span><Icon name="shield"/></span><div>Policía Nacional<strong>105</strong></div><Icon name="phone"/></a><a href="tel:100"><span><Icon name="phone"/></span><div>Línea 100 · MIMP<strong>100</strong></div><Icon name="phone"/></a></div>
    <button className="simulate-error" onClick={() => setState('error')}>Simular error de conexión</button>
    {state === 'error' && <div className="error-toast"><Icon name="alert"/><span><strong>No pudimos conectar</strong>Usa los accesos de llamada directa o vuelve a intentarlo.</span><button onClick={() => setState('idle')}><Icon name="x" size={16}/></button></div>}
  </div>
}

function StatusRow({ icon, title, text, done, loading }: { icon: IconName; title: string; text: string; done: boolean; loading: boolean }) {
  return <div className={`status-row ${done ? 'done' : ''}`}><span><Icon name={icon}/></span><div><strong>{title}</strong><small>{text}</small></div>{done ? <Icon name="check"/> : loading ? <i className="mini-spinner"/> : <span className="pending">Pendiente</span>}</div>
}

function App() {
  const [view, setView] = useState<View>('home')
  const [moreOpen, setMoreOpen] = useState(false)
  const page = useMemo(() => {
    switch (view) {
      case 'chat': return <Chat/>
      case 'case': return <CaseFile/>
      case 'help': return <HelpMap/>
      case 'breathe': return <Breathe/>
      case 'contacts': return <Contacts/>
      case 'privacy': return <Privacy/>
      case 'emergency': return <Emergency onClose={() => setView('home')}/>
      default: return <Home navigate={setView}/>
    }
  }, [view])
  const navigate = (next: View) => { setView(next); setMoreOpen(false); window.scrollTo({top: 0, behavior: 'smooth'}) }
  return <div className={`app-shell ${view === 'emergency' ? 'emergency-mode' : ''}`}>
    {view !== 'emergency' && <aside className="sidebar"><Logo/><nav>{navItems.map(item => <button className={view === item.id ? 'active' : ''} onClick={() => navigate(item.id)} key={item.id}><Icon name={item.icon}/><span>{item.label}</span></button>)}</nav><button className="side-emergency" onClick={() => navigate('emergency')}><Icon name="alert"/><span><strong>¿Necesitas ayuda?</strong>Activar emergencia</span></button><button className="logout"><Icon name="logout"/><span>Cerrar sesión</span></button><div className="sidebar-footer"><Icon name="lock" size={14}/> Sesión protegida</div></aside>}
    <main>{page}</main>
    {view !== 'emergency' && <><button className="mobile-emergency" onClick={() => navigate('emergency')}><Icon name="alert" size={18}/> Ayuda ahora</button><nav className="bottom-nav">{[
      {id: 'home' as View, label:'Inicio', icon:'home' as IconName},
      {id: 'chat' as View, label:'Ampara', icon:'chat' as IconName},
      {id: 'help' as View, label:'Ayuda', icon:'pin' as IconName},
    ].map(item => <button className={view === item.id ? 'active' : ''} onClick={() => navigate(item.id)} key={item.id}><Icon name={item.icon}/><span>{item.label}</span></button>)}<button className={['case','breathe','contacts','privacy'].includes(view) ? 'active' : ''} onClick={() => setMoreOpen(o => !o)}><Icon name="more"/><span>Más</span></button></nav></>}
    {moreOpen && <div className="more-menu"><div className="more-sheet"><header><strong>Más opciones</strong><button onClick={() => setMoreOpen(false)}><Icon name="x"/></button></header>{navItems.slice(2).filter(x => x.id !== 'help').map(item => <button onClick={() => navigate(item.id)} key={item.id}><span><Icon name={item.icon}/></span>{item.label}<Icon name="arrow" size={16}/></button>)}</div></div>}
  </div>
}

export default App
