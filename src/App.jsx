import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Instagram, Facebook, Leaf, Droplets, Sun, CheckCircle2, Send } from 'lucide-react'

const photo = {
  hero: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=1200&q=85',
  coconut: 'https://images.unsplash.com/photo-1550828484-7c5e5e3c6f7e?auto=format&fit=crop&w=1000&q=85',
  smoothie: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=900&q=85',
  coffee: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85',
  bowl: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=900&q=85',
  dessert: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85',
  palms: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1400&q=85',
}
const reveal = { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: .7, ease: [.22,1,.36,1] } } }

function Bottle({ small=false }) {
  return <div className={`bottle ${small ? 'bottle-small' : ''}`} aria-label="Coconut Milk bottle illustration">
    <div className="bottle-cap" />
    <div className="bottle-neck" />
    <div className="bottle-body">
      <span className="bottle-brand">coco<span>nut</span></span>
      <span className="bottle-milk">MILK</span>
      <span className="bottle-leaf">✳</span>
      <span className="bottle-note">pure & natural</span>
      <span className="bottle-volume">1 L</span>
    </div>
  </div>
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const links = [['Home','#home'],['Our story','#story'],['Products','#products'],['Recipes','#recipes'],['Contact','#contact']]
  return <header className="nav-wrap">
    <nav className="nav container">
      <a href="#home" className="logo"><span className="logo-mark">c</span><span>coconut<span className="logo-light">milk</span></span></a>
      <div className={`nav-links ${open ? 'nav-open' : ''}`}>
        {links.map(([label,href])=><a key={label} href={href} onClick={()=>setOpen(false)}>{label}</a>)}
        <a className="nav-shop" href="#products" onClick={()=>setOpen(false)}>Explore products <ArrowUpRight size={15}/></a>
      </div>
      <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    </nav>
  </header>
}

function Hero() {
  const reduce = useReducedMotion()
  return <section id="home" className="hero">
    <div className="hero-sun" />
    <div className="hero-cloud cloud-one" /><div className="hero-cloud cloud-two" />
    <div className="container hero-grid">
      <motion.div className="hero-copy" initial="hidden" animate="show" variants={reveal}>
        <p className="eyebrow"><span /> A little taste of paradise</p>
        <h1>Pure goodness.<br/><em>Naturally</em> coconut.</h1>
        <p className="hero-intro">A creamy little moment of sunshine, made for your everyday rituals.</p>
        <div className="hero-actions"><a href="#products" className="button button-dark">Discover our milk <ArrowRight size={17}/></a><a href="#story" className="text-link">Our story <ArrowUpRight size={16}/></a></div>
      </motion.div>
      <div className="hero-art">
        <motion.div className="hero-orbit" animate={reduce ? {} : { rotate: 360 }} transition={{duration: 60, repeat: Infinity, ease:'linear'}} />
        <motion.div className="hero-coconut coconut-left" animate={reduce ? {} : { y:[0,-13,0], rotate:[-8,-2,-8] }} transition={{duration:5,repeat:Infinity,ease:'easeInOut'}}><img src={photo.coconut} alt="Fresh coconut" onError={e => { e.currentTarget.style.display = 'none' }} /></motion.div>
        <motion.div className="hero-bottle" animate={reduce ? {} : { y:[0,-15,0], rotate:[1,-1,1] }} transition={{duration:4.5,repeat:Infinity,ease:'easeInOut'}}><Bottle/></motion.div>
        <motion.div className="hero-coconut coconut-right" animate={reduce ? {} : { y:[0,12,0], rotate:[8,15,8] }} transition={{duration:5.8,repeat:Infinity,ease:'easeInOut'}}><img src={photo.coconut} alt="Fresh coconut" onError={e => { e.currentTarget.style.display = 'none' }} /></motion.div>
        <div className="milk-splash splash-a" /><div className="milk-splash splash-b" />
        <span className="art-caption">100% feel-good<br/>coconut vibes</span>
      </div>
    </div>
    <a className="scroll-cue" href="#good"><span>Scroll to explore</span><ArrowDown size={16}/></a>
    <div className="hero-bottom-wave" />
  </section>
}

function NaturallyGood() {
  return <section id="good" className="section good-section">
    <div className="container good-grid">
      <motion.div className="good-visual" initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}>
        <div className="good-image"><img src={photo.coconut} alt="Fresh coconut halves" onError={e => { e.currentTarget.style.display = 'none' }} /></div>
        <div className="good-sticker">good<br/>by nature <span>✳</span></div>
        <div className="mini-note">A simple ingredient.<br/>A whole lot of joy.</div>
      </motion.div>
      <motion.div className="good-copy" initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}>
        <p className="eyebrow">The naturally lovely choice</p>
        <h2>Naturally<br/><em>good.</em></h2>
        <p className="body-large">Meet your new everyday favourite. Smooth, creamy coconut goodness that brings a little sunshine to whatever you're making.</p>
        <div className="benefits">
          <div><span className="benefit-icon"><Leaf/></span><span><b>Simple goodness</b><small>Made with ingredients you can feel good about.</small></span></div>
          <div><span className="benefit-icon"><Droplets/></span><span><b>Wonderfully creamy</b><small>A silky texture for sips, splashes and recipes.</small></span></div>
          <div><span className="benefit-icon"><Sun/></span><span><b>A brighter everyday</b><small>A deliciously easy way to switch up your routine.</small></span></div>
        </div>
        <a className="under-link" href="#story">A little more about us <ArrowUpRight size={16}/></a>
      </motion.div>
    </div>
  </section>
}

const recipes = [
  {name:'Coconut cloud coffee',tag:'A new morning ritual',img:photo.coffee,num:'01'},
  {name:'Tropical glow smoothie',tag:'Blend up some sunshine',img:photo.smoothie,num:'02'},
  {name:'The feel-good bowl',tag:'A fresh start, any time',img:photo.bowl,num:'03'},
  {name:'Creamy coconut treats',tag:'Save room for something sweet',img:photo.dessert,num:'04'},
]
function Recipes() {
  return <section id="recipes" className="section recipes-section">
    <div className="container">
      <motion.div className="section-heading centered" initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}>
        <p className="eyebrow">A little inspiration</p><h2>Made for <em>every day.</em></h2>
        <p>From your first sip to your last bite, there's always a delicious way to bring coconut into the moment.</p>
      </motion.div>
      <div className="recipe-grid">{recipes.map((r,i)=><motion.a href="#contact" className={`recipe-card recipe-${i+1}`} key={r.num} initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal} transition={{delay:i*.08}}>
        <div className="recipe-photo"><img src={r.img} alt={r.name} onError={e => { e.currentTarget.style.display = 'none' }}/><span className="recipe-number">{r.num}</span><span className="recipe-arrow"><ArrowUpRight/></span></div>
        <p className="recipe-tag">{r.tag}</p><h3>{r.name}</h3>
      </motion.a>)}</div>
    </div>
  </section>
}

function Journey() {
  const steps = [['01','Grown under the sun','It all starts with beautiful coconuts.'],['02','Picked with care','Each coconut is selected for its quality.'],['03','Made with goodness','Our simple process brings out that creamy taste.'],['04','Ready for your day','A little tropical joy, wherever life takes you.']]
  return <section className="journey-section">
    <div className="container journey-wrap">
      <motion.div className="journey-title" initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}>
        <p className="eyebrow eyebrow-light">A journey worth sipping</p><h2>From palm<br/>to <em>pour.</em></h2>
        <p>Good things take a little care. Here's the journey behind every delicious drop.</p>
        <a className="button button-light" href="#story">Get to know us <ArrowRight size={17}/></a>
      </motion.div>
      <div className="journey-art"><img src={photo.palms} alt="Tropical palm trees" onError={e => { e.currentTarget.style.display = 'none' }}/><div className="journey-sun">✳</div><div className="journey-person">☀</div></div>
      <div className="journey-steps">{steps.map(([n,t,d])=><motion.div className="journey-step" key={n} initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight size={18}/></motion.div>)}</div>
    </div>
  </section>
}

const products = [
  {name:'Original Coconut Milk',desc:'The smooth, creamy classic.',tone:'blue',label:'The original'},
  {name:'Coconut Barista Blend',desc:"Your coffee's new best friend.",tone:'cream',label:'Made for coffee'},
  {name:'Coconut Cacao',desc:'A little chocolatey happiness.',tone:'pink',label:'A sweet moment'},
]
function Products() {
  return <section id="products" className="section products-section">
    <div className="container">
      <div className="section-heading product-heading"><div><p className="eyebrow">Meet your new favourite</p><h2>Good things<br/><em>come in bottles.</em></h2></div><p>Find your kind of coconut. Each one brings its own little moment of delicious.</p></div>
      <div className="product-grid">{products.map((p,i)=><motion.article className={`product-card ${p.tone}`} key={p.name} initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal} transition={{delay:i*.1}}>
        <span className="product-label">{p.label}</span><div className="product-visual"><Bottle small/><span className="product-coconut">🥥</span></div>
        <div className="product-info"><div><h3>{p.name}</h3><p>{p.desc}</p></div><a href="#contact" aria-label={`Ask about ${p.name}`}><ArrowUpRight/></a></div>
      </motion.article>)}</div>
    </div>
  </section>
}

function Story() {
  return <section id="story" className="story-section">
    <div className="container story-grid">
      <motion.div className="story-image" initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}><img src={photo.palms} alt="Palm trees in tropical sunshine" onError={e => { e.currentTarget.style.display = 'none' }}/><span className="story-seal">A little<br/>island<br/>feeling</span></motion.div>
      <motion.div className="story-copy" initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}>
        <p className="eyebrow">Hello from the sunny side</p><h2>Goodness begins<br/>with <em>nature.</em></h2>
        <p className="body-large">We believe the everyday can be a little more delicious. Coconut Milk is all about celebrating the simple joy of coconuts, good food and feel-good moments.</p>
        <p>Pour it over breakfast, swirl it into your coffee or make something wonderful. However you enjoy it, make it your moment.</p>
        <a className="under-link" href="#contact">Say hello <ArrowUpRight size={16}/></a>
      </motion.div>
    </div>
  </section>
}

function Contact() {
  const [sent,setSent] = useState(false)
  const [email,setEmail] = useState('')
  function submit(e){e.preventDefault(); if(email.trim()) setSent(true)}
  return <section id="contact" className="contact-section">
    <div className="container contact-grid">
      <div><p className="eyebrow eyebrow-light">Stay in the coconut loop</p><h2>A little sunshine<br/>in your <em>inbox.</em></h2><p>Fresh ideas, lovely recipes and a little more goodness. No backend needed for this demo — just a friendly frontend confirmation.</p></div>
      <form className="newsletter" onSubmit={submit}>
        <label htmlFor="email">Your email address</label><div className="email-row"><input id="email" type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} required/><button aria-label="Subscribe"><Send size={18}/></button></div>
        {sent ? <p className="form-success"><CheckCircle2 size={17}/> Thanks! This is a demo form — no details were sent or stored.</p> : <small>By subscribing, you agree to receive occasional Coconut Milk updates.</small>}
      </form>
    </div>
  </section>
}

function Footer() {
  return <footer className="footer"><div className="container footer-main">
    <a href="#home" className="logo footer-logo"><span className="logo-mark">c</span><span>coconut<span className="logo-light">milk</span></span></a>
    <p>Goodness, naturally.<br/>A little taste of paradise, every day.</p>
    <div className="footer-links"><a href="#story">Our story</a><a href="#products">Products</a><a href="#recipes">Recipes</a><a href="#contact">Contact</a></div>
    <div className="socials"><a href="#contact" aria-label="Instagram"><Instagram/></a><a href="#contact" aria-label="Facebook"><Facebook/></a></div>
  </div><div className="container footer-bottom"><span>© 2026 Coconut Milk. Made for sunny days.</span><a href="#home">Back to top ↑</a><span>Pure goodness, naturally coconut.</span></div></footer>
}

export default function App(){
  return <><Navbar/><main><Hero/><NaturallyGood/><Recipes/><Journey/><Products/><Story/><Contact/></main><Footer/></>
}