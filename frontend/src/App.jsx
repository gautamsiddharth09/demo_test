import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown, CirclePlay, Clock3, Command, Flame, GraduationCap, Menu, Search, Sparkles, Target, Trophy, X, Zap } from 'lucide-react';
import { setQuery, setTrack } from './store';

const exams = [
  { name: 'UPSC Civil Services', category: 'Government', code: '01', tag: 'CIVIL SERVICES', tone: 'blue' },
  { name: 'SSC CGL', category: 'Government', code: '02', tag: 'STAFF SELECTION', tone: 'orange' },
  { name: 'Banking Exams', category: 'Banking', code: '03', tag: 'BANKING', tone: 'violet' },
  { name: 'Railway Exams', category: 'Government', code: '04', tag: 'RAILWAYS', tone: 'lime' }
];
const tracks = ['All exams', 'Government', 'Banking', 'Teaching'];
const ease = [.22, 1, .36, 1];

function Reveal({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={{ opacity: 0, y: reduce ? 0 : 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .7, delay, ease }}>{children}</motion.div>;
}
function HeroProduct() {
  const reduce = useReducedMotion();
  return <div className="hero-art" aria-label="TEST KARO exam preparation dashboard preview">
    <motion.div className="art-sun" animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 55, repeat: Infinity, ease: 'linear' }} />
    <motion.div className="art-ring ring-a" animate={reduce ? {} : { rotate: -360 }} transition={{ duration: 65, repeat: Infinity, ease: 'linear' }} />
    <motion.div className="art-ring ring-b" animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 85, repeat: Infinity, ease: 'linear' }} />
    <motion.div className="hero-product-card" initial={{ opacity: 0, y: 35, rotate: 4 }} animate={{ opacity: 1, y: 0, rotate: -3 }} transition={{ duration: 1, delay: .35, ease }}>
      <div className="product-top"><span className="product-brand"><i>t.</i> TEST KARO</span><span className="product-live"><b/> YOUR STUDY SPACE</span></div>
      <div className="product-welcome"><div><small>MONDAY, YOUR DAY ONE</small><h3>Let's make<br/>it count<span>.</span></h3></div><div className="product-avatar">G</div></div>
      <div className="product-progress"><div className="progress-copy"><span>WEEKLY FOCUS</span><b>4.5 <small>/ 6 hrs</small></b></div><div className="progress-track"><i/></div><div className="progress-days"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div></div>
      <div className="product-next"><div className="next-icon"><Target size={17}/></div><div><small>UP NEXT · 12 MIN</small><b>Daily practice set</b></div><span className="next-arrow"><ArrowUpRight size={17}/></span></div>
    </motion.div>
    <motion.div className="art-float float-flame" animate={reduce ? {} : { y: [0, -10, 0], rotate: [-6, 2, -6] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}><Flame size={17}/><span><b>7 day streak</b><small>Keep the spark alive</small></span></motion.div>
    <motion.div className="art-float float-score" animate={reduce ? {} : { y: [0, 9, 0], rotate: [5, 0, 5] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}><span className="score-ring">86</span><span><b>You're improving</b><small>One step at a time</small></span></motion.div>
    <span className="art-index">FIG. 01 <i/> YOUR NEXT CHAPTER</span>
  </div>;
}
function App() {
  const dispatch = useDispatch();
  const { query, selectedTrack } = useSelector(s => s.discovery);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const filtered = useMemo(() => exams.filter(e => (selectedTrack === 'All exams' || e.category === selectedTrack) && e.name.toLowerCase().includes(query.toLowerCase())), [query, selectedTrack]);
  const goToExams = () => document.querySelector('#exams')?.scrollIntoView({ behavior: 'smooth' });
  return <div className="app-shell">
    <div className="top-note"><Sparkles size={13}/> A LITTLE MORE CLARITY. A LOT MORE CONFIDENCE. <span>SCROLL TO EXPLORE ↓</span></div>
    <header className="header-wrap"><a href="#" className="wordmark"><span>t<span>.</span></span><b>TEST KARO</b></a><nav className="main-nav"><a href="#exams">Discover exams</a><a href="#method">The method</a><a href="#edge">Why it works</a></nav><div className="header-right"><a href="#start">Log in</a><button onClick={goToExams}>Start exploring <ArrowUpRight size={15}/></button></div><button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>{menuOpen&&<motion.nav className="mobile-menu-panel" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}}><a href="#exams" onClick={()=>setMenuOpen(false)}>Discover exams</a><a href="#method" onClick={()=>setMenuOpen(false)}>The method</a><a href="#edge" onClick={()=>setMenuOpen(false)}>Why it works</a><a href="#start" onClick={()=>setMenuOpen(false)}>Get started ↗</a></motion.nav>}</header>
    <main>
      <section className="hero">
        <div className="hero-noise"/><div className="hero-copy">
          <motion.div className="hero-kicker" initial={{opacity:0,x:-16}} animate={{opacity:1,x:0}} transition={{duration:.7}}><span/> THE NEW WAY TO GET THERE</motion.div>
          <motion.h1 initial={{opacity:0,y:32}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.08,ease}}>Big goals.<br/><em>Clear game plan.</em></motion.h1>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.42,duration:.7}}>Less overwhelm. More momentum. Find your exam, build your rhythm, and make every practice session mean something.</motion.p>
          <motion.div className="hero-buttons" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.55}}><button className="button-bright" onClick={goToExams}>Find my exam <ArrowUpRight size={17}/></button><a href="#method" className="play-link"><span><CirclePlay size={17}/></span> See the approach</a></motion.div>
          <motion.div className="hero-footnote" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}}><span className="tiny-stars">✳ ✳ ✳</span><span>Made for the work behind<br/><b>your biggest goals.</b></span><span className="footnote-line"/></motion.div>
        </div>
        <HeroProduct/>
        <a className="hero-scroll" href="#exams"><span>SCROLL TO DISCOVER</span><ArrowDownRight size={17}/></a>
        <span className="hero-side-label">FOCUS / PRACTICE / PROGRESS</span>
      </section>

      <section className="ticker"><div className="ticker-track">{Array.from({length:2}).map((_,i)=><div className="ticker-line" key={i}><b>SHOW UP</b><i>✳</i><b>STAY CURIOUS</b><i>✳</i><b>GET A LITTLE BETTER</b><i>✳</i><b>REPEAT</b><i>✳</i><b>SHOW UP</b><i>✳</i><b>STAY CURIOUS</b><i>✳</i><b>GET A LITTLE BETTER</b><i>✳</i><b>REPEAT</b><i>✳</i></div>)}</div></section>

      <section id="exams" className="discover section-pad"><Reveal className="section-intro"><div><span className="eyebrow-dark">01 — PICK YOUR DIRECTION</span><h2>What's the<br/><em>big goal?</em></h2></div><p>Every journey starts somewhere. Choose the exam you're aiming for and we'll help you take the next step.</p></Reveal>
        <Reveal className="exam-tools" delay={.08}><div className="search-field"><Search size={18}/><input value={query} onChange={e=>dispatch(setQuery(e.target.value))} placeholder="Search exams, categories..." aria-label="Search exams"/><kbd><Command size={11}/> K</kbd></div><div className="filters">{tracks.map(t=><button key={t} onClick={()=>dispatch(setTrack(t))} className={selectedTrack===t?'selected':''}>{t}</button>)}</div></Reveal>
        <div className="exam-list">{filtered.map((exam,i)=><motion.a href="#start" key={exam.code} className={'exam-row '+exam.tone} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08,duration:.55,ease}} whileHover={{x:7}}><span className="exam-number">{exam.code}</span><span className="exam-main"><small>{exam.tag}</small><b>{exam.name}</b></span><span className="exam-arrow"><ArrowUpRight size={20}/></span><span className="exam-row-glow"/></motion.a>)}</div>
        {filtered.length===0&&<p className="no-results">No demo exams found. Try a different search.</p>}
        <div className="discover-bottom"><span>YOUR NEXT STEP IS CLOSER THAN YOU THINK.</span><span>04 STARTING POINTS <ArrowDownRight size={14}/></span></div>
      </section>

      <section id="method" className="method"><div className="method-inner"><Reveal className="method-heading"><span className="eyebrow-light">02 — THE METHOD</span><h2>Make progress<br/>your <em>new habit.</em></h2><p>Not another complicated study plan. Just a simple system that keeps you moving.</p></Reveal><div className="method-cards"><Reveal delay={.05}><article className="method-card card-one"><span className="method-num">01 / START</span><div className="method-icon"><BookOpen/></div><h3>Know your<br/>destination.</h3><p>Choose the exam that matters to you. Start with direction, not distraction.</p><ArrowUpRight className="method-arrow"/></article></Reveal><Reveal delay={.15}><article className="method-card card-two"><span className="method-num">02 / PRACTICE</span><div className="method-icon"><Zap/></div><h3>Build your<br/>momentum.</h3><p>Short, focused practice sessions turn intention into a repeatable rhythm.</p><ArrowUpRight className="method-arrow"/></article></Reveal><Reveal delay={.25}><article className="method-card card-three"><span className="method-num">03 / IMPROVE</span><div className="method-icon"><Trophy/></div><h3>See how far<br/>you've come.</h3><p>Reflect on your attempts, find your gaps, and make the next one count.</p><ArrowUpRight className="method-arrow"/></article></Reveal></div></div></section>

      <section id="edge" className="edge section-pad"><Reveal className="edge-heading"><span className="eyebrow-dark">03 — BUILT AROUND YOU</span><h2>Serious prep.<br/><em>Human pace.</em></h2><p>Big ambitions don't need a noisy interface. They need the right tools, right when you need them.</p></Reveal><Reveal className="edge-board" delay={.1}><div className="board-head"><span><i/> YOUR PRACTICE SPACE</span><span>DESIGN PREVIEW · NOT LIVE DATA</span></div><div className="board-content"><div className="board-message"><small>A GOOD DAY TO BEGIN</small><h3>Consistency<br/>looks good on you.</h3><p>Build a little momentum today. Your future self will thank you.</p><button onClick={goToExams}>Choose a practice path <ArrowRight size={16}/></button></div><div className="board-stats"><div className="stat-tile stat-dark"><span>FOCUS MODE</span><b>ON<span>↗</span></b><small>One thing at a time.</small></div><div className="stat-tile stat-peach"><span>DAILY INTENTION</span><b>15 <small>MIN</small></b><small>Start small. Stay steady.</small></div><div className="stat-tile stat-lilac"><span>YOUR TOOLKIT</span><div><i><Target size={16}/></i><i><Clock3 size={16}/></i><i><Check size={16}/></i></div><small>Everything in its place.</small></div></div></div></Reveal></section>

      <section className="quote-band"><span className="quote-mark">“</span><p>You don't have to see the whole staircase.<br/><em>Just take the next step.</em></p><span className="quote-credit">A REMINDER FOR THE JOURNEY</span></section>

      <section className="faq section-pad"><Reveal className="section-intro"><div><span className="eyebrow-dark">04 — THE LITTLE DETAILS</span><h2>Good to<br/><em>know.</em></h2></div><p>A few quick answers before you get started.</p></Reveal><div className="faq-list">{[{q:'Is this experience designed for mobile?',a:'Yes. The layout is designed mobile-first with comfortable tap targets, readable type, and motion that adapts to smaller devices.'},{q:'Are the exam listings live?',a:'This is a visual demo. The current exam list is sample content; it is not connected to your production TEST KARO catalogue yet.'},{q:'Are the progress cards real student data?',a:'No. Dashboard numbers and progress cards are illustrative design previews only.'}].map((f,i)=><div className="faq-item" key={f.q}><button onClick={()=>setActiveFaq(activeFaq===i?-1:i)}><span>{f.q}</span><ChevronDown className={activeFaq===i?'open':''}/></button>{activeFaq===i&&<motion.p initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}}>{f.a}</motion.p>}</div>)}</div></section>

      <section id="start" className="closing"><div className="closing-orbit"/><Reveal className="closing-content"><span className="eyebrow-light">THE FIRST STEP IS YOURS</span><h2>Ready when<br/><em>you are.</em></h2><p>Pick a goal. Find your rhythm. Keep going.</p><button onClick={goToExams}>Explore your exams <ArrowUpRight size={17}/></button></Reveal><span className="closing-side">MAKE THE NEXT MOVE / 2027</span></section>
    </main>
    <footer className="footer"><a href="#" className="wordmark"><span>t<span>.</span></span><b>TEST KARO</b></a><span>Made for the work behind your biggest goals.</span><span>© 2027 TEST KARO · CONCEPT DEMO</span></footer>
    <nav className="mobile-dock"><a href="#"><GraduationCap/><span>Home</span></a><a href="#exams"><Search/><span>Explore</span></a><a href="#method"><Zap/><span>Practice</span></a><a href="#edge"><Target/><span>Progress</span></a></nav>
  </div>;
}
export default App;