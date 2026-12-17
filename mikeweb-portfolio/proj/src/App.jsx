import {useState,useEffect} from 'react'
import {CONFIG,PROJECTS,SERVICES,STEPS} from './data'
import {go} from './utils'
import Arrow from './components/Arrow'
import Booking from './components/Booking'
import Chat from './components/Chat'
import portrait from './assets/portrait.jpg'

export default function App(){
 const [theme,setTheme]=useState(()=>{try{return localStorage.getItem("theme")||"light"}catch(e){return"light"}});
 useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem("theme",theme)}catch(e){}},[theme]);
 const brown=theme==="brown",[menu,setMenu]=useState(false),close=()=>setMenu(false),jump=(e,id)=>{e.preventDefault();close();setTimeout(()=>go(id),60)};
 useEffect(()=>{if(!menu)return;const k=e=>e.key==="Escape"&&close();document.body.style.overflow="hidden";window.addEventListener("keydown",k);return()=>{document.body.style.overflow="";window.removeEventListener("keydown",k)}},[menu]);
 return (<div>
 <header><div className="wrap nav"><a className="brand" href="#top">Mikeweb</a>
  <nav className="links" aria-label="Main"><a href="#top">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="#book">Contact</a></nav>
  <div className="right"><button className="sw" role="switch" aria-checked={brown} onClick={()=>setTheme(brown?"light":"brown")}><span className="lbl">{brown?"Brown and gold":"Light"}</span><span className="track"></span></button>
   <a className="btn" href="#book">Book a call</a>
   <button className="burger" aria-label="Open menu" aria-expanded={menu} onClick={()=>setMenu(true)}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div></div></header>
 {menu&&(<div><div className="scrim" onClick={close}></div><aside className="drawer" role="dialog" aria-label="Menu"><div className="dh"><span className="brand">Mikeweb</span><button className="burger" style={{display:"flex"}} aria-label="Close menu" onClick={close}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
  <nav aria-label="Mobile">{[["Home","top"],["About","about"],["Services","services"],["Contact","book"]].map(l=>(<a key={l[1]} href={"#"+l[1]} onClick={e=>jump(e,l[1])}>{l[0]}</a>))}</nav>
  <a className="btn" href="#book" onClick={e=>jump(e,"book")}>Book a call</a></aside></div>)}
 <main id="top">
 <div className="hero"><div className="wrap">
  <div className="in"><h1>
  AI & Web Developer
  <em> Building Smarter Digital Experiences.</em>
</h1>
   <p className="lead">I’m {CONFIG.name}, the developer behind Mikeweb. I combine web development and AI to build modern websites, useful web applications and intelligent digital solutions that help businesses solve problems and work smarter.</p>
   <div className="cta"><a className="btn" href="#book">Book a call</a><a className="btn ghost" href="#work">View my work <Arrow/></a></div></div>
  <div className="mock in photo" style={{animationDelay:".2s"}}><img src={portrait} alt={"Portrait of "+CONFIG.name} width="900" height="1125" /><div className="bub q">Do you build custom booking systems?</div><div className="bub">Yes. Tell me what you need and I’ll outline the approach.</div></div>
 </div></div>
 <section id="about"><div className="wrap about">
  <div><h2>AI & Web Development for Businesses</h2>
   <p>I’m Adefioye Micheal Adeleke, an AI & Web Developer in Nigeria and the person behind Mikeweb. I build responsive business websites, landing pages and web applications that help brands establish a clear online presence and turn visitors into enquiries.</p>
   <p>My background in Business Education helps me think beyond appearance. I consider how a business communicates its offer, earns customer trust and guides people towards taking action. I bring that perspective together with practical web development, database management and technical problem-solving.</p>
   <p>My work includes business websites and interactive web platforms. I also founded MicHost, a blood donation platform connecting donors and hospitals, with the goal of making donation more accessible and better organised.</p>
   <p>When we work together, you speak directly with the developer building your solution. I focus on understanding the problem first, agreeing on a clear scope and delivering technology that serves a practical purpose.</p></div>
  <dl className="facts"><div><dt>Education</dt><dd>Ekiti State University, Business Education</dd></div><div><dt>Training</dt><dd>Internship at Circo Digital Academy; training at NIIT</dd></div><div><dt>Technical skills</dt><dd>Web development, database management, technical problem-solving</dd></div><div><dt>Founder</dt><dd>MicHost, a blood donation platform</dd></div><div><dt>Values</dt><dd>Teamwork, integrity, accountability, continuous improvement</dd></div></dl></div></section>
 <section id="services" className="alt"><div className="wrap"><div className="head"><h2>Web Development Services</h2><p>Three focused services, delivered by one person you can speak to directly.</p></div>
  <div className="grid3">{SERVICES.map(s=>(<div className="svc" key={s[0]}><h3>{s[0]}</h3><p>{s[1]}</p></div>))}</div></div></section>
 <section id="work"><div className="wrap"><div className="head"><h2>Website & Web Application Projects</h2><p>A few recent projects. Each opens the live site.</p></div>
  <div className="work">{PROJECTS.map(p=>(<a className="card" key={p.t} href={p.u} target="_blank" rel="noopener noreferrer">{p.img?(<div className="thumb shot"><img src={p.img} alt={"Screenshot of the "+p.t+" website"} loading="lazy" /></div>):(<div className="thumb" aria-hidden="true"><span></span><span></span><span style={{width:"80%"}}></span><span style={{width:"60%"}}></span></div>)}
   <div className="c"><small>{p.k}</small><h3>{p.t}</h3><p>{p.d}</p><b>View project <Arrow/></b></div></a>))}</div></div></section>
 <section id="process" className="alt"><div className="wrap"><div className="head"><h2>How we’ll work together</h2></div>
  <ol className="steps">{STEPS.map(s=>(<li key={s[0]}><h3>{s[0]}</h3><p>{s[1]}</p></li>))}</ol></div></section>
 <section id="book"><div className="wrap book">
  <div><h2>Let’s talk about your project</h2><p className="muted" style={{marginTop:16}}>Send a booking request and I’ll reply within one working day. You can also message me directly on WhatsApp.</p>
   <a className="btn" style={{marginTop:24}} href={"https://wa.me/"+CONFIG.wa} target="_blank" rel="noopener noreferrer">Message on WhatsApp <Arrow/></a>
   <ul className="soc">{CONFIG.socials.map(s=>(<li key={s.n}><a href={s.u} target="_blank" rel="noopener noreferrer">{s.n}<Arrow/></a></li>))}</ul></div>
  <Booking/></div></section>
 </main>
 <footer><div className="wrap"><span>© {new Date().getFullYear()} {CONFIG.name}</span><a href={"https://wa.me/"+CONFIG.wa} target="_blank" rel="noopener noreferrer">WhatsApp</a></div></footer>
 <Chat/></div>);
}
