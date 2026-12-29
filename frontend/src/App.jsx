import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, Atom, BookOpen, Check, ChevronDown, CirclePlay, Flame, GraduationCap, Menu, Search, ShieldCheck, Sparkles, Target, Trophy, X, Zap } from 'lucide-react';
import { setQuery, setTrack } from './store';

const exams = [
  { name: 'UPSC Civil Services', category: 'Government', short: 'UPSC', color: 'from-lime-200 to-emerald-100', icon: '✳' },
  { name: 'SSC CGL', category: 'Government', short: 'SSC', color: 'from-sky-200 to-cyan-100', icon: '◈' },
  { name: 'Banking Exams', category: 'Banking', short: 'BANK', color: 'from-orange-200 to-amber-100', icon: '⌁' },
  { name: 'Railway Exams', category: 'Government', short: 'RRB', color: 'from-violet-200 to-fuchsia-100', icon: '↗' }
];
const tracks = ['All exams', 'Government', 'Banking', 'Teaching'];

function MagneticButton({ children, className = '', onClick }) {
  return <motion.button whileHover={{ y: -3, scale: 1.025 }} whileTap={{ scale: .97 }} onClick={onClick} className={className}>{children}</motion.button>;
}
function DashboardVisual() {
  const reduce = useReducedMotion();
  return <div className="visual-stage" aria-label="Preview of the TEST KARO learning dashboard">
    <div className="orbit orbit-one" /><div className="orbit orbit-two" />
    <motion.div className="orb orb-main" animate={reduce ? {} : { y: [0, -14, 0], rotate: [0, 5, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}><span>TK</span><i /></motion.div>
    <motion.div className="float-card card-streak" animate={reduce ? {} : { y: [0, -9, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
      <div className="mini-icon"><Flame size={16}/></div><div><b>7 day streak</b><small>You're on fire!</small></div><span className="spark">✦</span>
    </motion.div>
    <motion.div className="float-card card-score" animate={reduce ? {} : { y: [0, 10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: .5 }}>
      <div className="score-head"><span>YOUR ACCURACY</span><b>86%</b></div><div className="bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><small>↑ 12% this week</small>
    </motion.div>
    <motion.div className="float-card card-test" animate={reduce ? {} : { x: [0, 7, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
      <div className="test-mark"><Target size={18}/></div><div><b>Daily practice</b><small>15 questions · 12 min</small></div><ArrowUpRight size={17}/>
    </motion.div>
    <div className="visual-caption"><span className="pulse-dot"/> YOUR PREPARATION, IN MOTION</div>
  </div>;
}
function App() {
  const dispatch = useDispatch();
  const { query, selectedTrack } = useSelector(s => s.discovery);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const reduce = useReducedMotion();
  const filtered = useMemo(() => exams.filter(e => (selectedTrack === 'All exams' || e.category === selectedTrack) && e.name.toLowerCase().includes(query.toLowerCase())), [query, selectedTrack]);
  const reveal = { initial: { opacity: 0, y: reduce ? 0 : 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .18 }, transition: { duration: .65, ease: [.22, 1, .36, 1] } };

  return <div className="min-h-screen overflow-hidden bg-paper text-ink">
    <div className="announcement"><Sparkles size={13}/> A calmer, smarter way to prepare <span>— built around your next big win.</span></div>
    <header className="site-header">
      <a href="#" className="brand"><span className="brand-mark">t<span>.</span></span><span>TEST KARO<small>LEARN WITH INTENT</small></span></a>
      <nav className="desktop-nav"><a href="#exams">Explore exams</a><a href="#method">How it works</a><a href="#insights">Your edge</a></nav>
      <div className="header-actions"><a className="login-link" href="#start">Log in</a><MagneticButton className="nav-cta" onClick={() => document.querySelector('#exams')?.scrollIntoView({behavior:'smooth'})}>Find your exam <ArrowUpRight size={15}/></MagneticButton></div>
      <button className="mobile-menu" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      {menuOpen && <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} className="mobile-drawer"><a onClick={()=>setMenuOpen(false)} href="#exams">Explore exams</a><a onClick={()=>setMenuOpen(false)} href="#method">How it works</a><a onClick={()=>setMenuOpen(false)} href="#insights">Your edge</a><a onClick={()=>setMenuOpen(false)} href="#start">Get started ↗</a></motion.div>}
    </header>

    <main>
      <section className="hero-section">
        <div className="hero-glow"/><div className="hero-grid"/>
        <div className="hero-content">
          <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.65}} className="eyebrow"><span className="eyebrow-dot"/> THE NEXT CHAPTER STARTS HERE</motion.div>
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.85,delay:.1,ease:[.22,1,.36,1]}}>Don't just prepare.<br/><em>Prepare to win.</em></motion.h1>
          <motion.p className="hero-copy" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.4,duration:.8}}>A more focused way to study, practice and see your progress. Your next big result begins with one small step.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.55}}><MagneticButton className="primary-btn" onClick={()=>document.querySelector('#exams')?.scrollIntoView({behavior:'smooth'})}>Find your exam <ArrowUpRight size={17}/></MagneticButton><a href="#method" className="watch-link"><span><CirclePlay size={17}/></span> See how it works</a></motion.div>
          <div className="hero-proof"><div className="avatar-stack"><i>G</i><i>A</i><i>T</i><i>+</i></div><span>Made for focused minds.<br/><b>Built for meaningful progress.</b></span></div>
        </div>
        <DashboardVisual/>
        <a href="#exams" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
      </section>

      <section className="marquee-band" aria-label="Learning principles"><div className="marquee-track">{Array.from({length:2}).map((_,i)=><div className="marquee-row" key={i}><span>STAY CURIOUS</span><i>✳</i><span>PRACTICE WITH PURPOSE</span><i>✳</i><span>MAKE EVERY ATTEMPT COUNT</span><i>✳</i><span>YOUR NEXT WIN IS CLOSER</span><i>✳</i></div>)}</div></section>

      <section id="exams" className="section-wrap exams-section">
        <motion.div {...reveal} className="section-heading"><div><span className="section-kicker">01 / FIND YOUR DIRECTION</span><h2>One goal.<br/><em>Many ways forward.</em></h2></div><p>Start with the exam you're working towards. We'll help you find a clear path to practice.</p></motion.div>
        <motion.div {...reveal} className="search-panel"><Search size={19}/><input value={query} onChange={e=>dispatch(setQuery(e.target.value))} placeholder="Search your exam — UPSC, SSC, Banking..." aria-label="Search exams"/><kbd>⌘ K</kbd></motion.div>
        <div className="filter-row">{tracks.map(t=><button key={t} onClick={()=>dispatch(setTrack(t))} className={selectedTrack===t?'filter active':'filter'}>{t}</button>)}</div>
        <div className="exam-grid">{filtered.map((exam,i)=><motion.a href="#start" key={exam.short} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}} whileHover={{y:-8}} className="exam-card"><div className={'exam-art bg-gradient-to-br '+exam.color}><span>{exam.icon}</span><small>{exam.short}</small></div><div className="exam-card-copy"><span>{exam.category} EXAM</span><h3>{exam.name}</h3><ArrowUpRight size={18}/></div></motion.a>)}</div>
        {filtered.length===0 && <p className="empty-state">No demo exam matches that search. Try another keyword.</p>}
      </section>

      <section id="method" className="method-section"><div className="section-wrap"><motion.div {...reveal} className="section-heading light-heading"><div><span className="section-kicker">02 / A BETTER RHYTHM</span><h2>Small steps.<br/><em>Serious momentum.</em></h2></div><p>Good preparation isn't about doing everything. It's about doing the right things, consistently.</p></motion.div>
        <div className="steps-grid">{[{n:'01',icon:<BookOpen/>,title:'Choose your path',body:'Find the exam and practice track that matches your goal.'},{n:'02',icon:<Zap/>,title:'Build your rhythm',body:'Take focused tests and make every practice session count.'},{n:'03',icon:<Trophy/>,title:'See your progress',body:'Understand your strengths and know what to improve next.'}].map((s,i)=><motion.article {...reveal} transition={{duration:.6,delay:i*.12}} key={s.n} className="step-card"><div className="step-top"><span>{s.n}</span><div>{s.icon}</div></div><h3>{s.title}</h3><p>{s.body}</p><span className="step-line"/></motion.article>)}</div>
      </div></section>

      <section id="insights" className="insight-section section-wrap"><motion.div {...reveal} className="insight-copy"><span className="section-kicker">03 / YOUR UNFAIR ADVANTAGE</span><h2>Progress you can <em>feel.</em></h2><p>Turn every attempt into a useful signal. A thoughtful practice routine helps you spot patterns, build confidence and keep moving.</p><a href="#start" className="text-link">Make your next move <ArrowUpRight size={17}/></a></motion.div><motion.div {...reveal} className="insight-visual"><div className="insight-card"><div className="insight-top"><span>WEEKLY MOMENTUM</span><span className="live-tag"><i/> DEMO PREVIEW</span></div><div className="insight-number">Keep showing up<span>✳</span></div><div className="chart-bars">{[32,48,40,64,53,78,92].map((h,i)=><div key={i} style={{height:h+'%'}}><i/></div>)}</div><div className="chart-labels"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div><div className="insight-foot"><span><Check size={14}/> Consistency over intensity</span><span>YOUR PACE</span></div></div><div className="insight-orb"/></motion.div></section>

      <section className="faq-section section-wrap"><motion.div {...reveal} className="section-heading"><div><span className="section-kicker">04 / GOOD TO KNOW</span><h2>Clear answers.<br/><em>Clearer focus.</em></h2></div><p>A few things worth knowing before you begin.</p></motion.div><div className="faq-list">{[{q:'Is TEST KARO built for mobile?',a:'Absolutely. The experience is designed mobile-first, with touch-friendly controls, readable type and lightweight motion.'},{q:'Can I explore different exam categories?',a:'Yes. Use the exam discovery section to explore the demo categories and search for your preparation track.'},{q:'Does this demo show live performance data?',a:'No. The charts and progress visuals in this design demo are illustrative UI previews, not real student statistics.'}].map((f,i)=><div className="faq-item" key={f.q}><button onClick={()=>setActiveFaq(activeFaq===i?-1:i)}><span>{f.q}</span><ChevronDown className={activeFaq===i?'rotate-180':''}/></button>{activeFaq===i&&<motion.p initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}}>{f.a}</motion.p>}</div>)}</div></section>

      <section id="start" className="final-cta"><div className="cta-shape shape-a"/><div className="cta-shape shape-b"/><motion.div {...reveal} className="cta-inner"><span className="section-kicker">YOUR NEXT CHAPTER</span><h2>Make your next<br/><em>attempt count.</em></h2><p>Start with a goal. Build a rhythm. Keep getting better.</p><MagneticButton className="cta-button" onClick={()=>document.querySelector('#exams')?.scrollIntoView({behavior:'smooth'})}>Explore your exams <ArrowUpRight size={17}/></MagneticButton></motion.div></section>
    </main>
    <footer className="footer"><a href="#" className="brand footer-brand"><span className="brand-mark">t<span>.</span></span><span>TEST KARO<small>LEARN WITH INTENT</small></span></a><span>Thoughtful practice. Meaningful progress.</span><span>© 2026 TEST KARO · DESIGN DEMO</span></footer>
    <nav className="mobile-bottom"><a href="#"><GraduationCap/><span>Home</span></a><a href="#exams"><Search/><span>Explore</span></a><a href="#method"><Atom/><span>Practice</span></a><a href="#insights"><ShieldCheck/><span>Progress</span></a></nav>
  </div>;
}
export default App;